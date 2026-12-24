/**
 * Клиентский сборщик ZIP-архивов (метод «stored», без внешних библиотек)
 * для пакетной выгрузки комплектов чертежей и PDF по структуре папок проекта.
 *
 * Имена файлов кодируются в UTF-8 (флаг 11) для корректного отображения кириллицы
 * в Windows Explorer, 7-Zip и macOS.
 */

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

/** Контрольная сумма CRC-32 содержимого файла по спецификации ZIP. */
export function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function dosTime(date) {
  return {
    time: (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2),
    date: ((Math.max(1980, date.getFullYear()) - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate(),
  };
}

/** Разрешение коллизий имён в папке (case-insensitive для Windows). */
export function uniqueName(path, used) {
  let candidate = path;
  let n = 1;
  const dot = path.lastIndexOf('.');
  const slash = path.lastIndexOf('/');
  const [base, ext] = dot > slash + 1 ? [path.slice(0, dot), path.slice(dot)] : [path, ''];

  while (used.has(candidate.toLowerCase())) {
    candidate = `${base} (${++n})${ext}`;
  }
  used.add(candidate.toLowerCase());
  return candidate;
}

/**
 * Собрать Blob формата application/zip из массива файлов { name, bytes }.
 */
export function buildZip(files, now = new Date()) {
  if (files.length > 65535) throw new Error('В архиве больше 65 535 файлов');
  const encoder = new TextEncoder();
  const { time, date } = dosTime(now);
  const parts = [];
  const central = [];
  let offset = 0;

  for (const file of files) {
    const name = encoder.encode(file.name);
    const size = file.bytes.length;
    const crc = crc32(file.bytes);
    if (offset + size > 0xffffffff) {
      throw new Error('Архив превышает 4 ГБ — выберите узел меньшего объёма');
    }

    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 0x0800, true); // UTF-8 filename flag
    local.setUint16(10, time, true);
    local.setUint16(12, date, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, size, true);
    local.setUint32(22, size, true);
    local.setUint16(26, name.length, true);
    parts.push(local.buffer, name, file.bytes);

    const entry = new DataView(new ArrayBuffer(46));
    entry.setUint32(0, 0x02014b50, true);
    entry.setUint16(4, 20, true);
    entry.setUint16(6, 20, true);
    entry.setUint16(8, 0x0800, true);
    entry.setUint16(10, time, true);
    entry.setUint16(12, date, true);
    entry.setUint32(14, crc, true);
    entry.setUint32(18, size, true);
    entry.setUint32(22, size, true);
    entry.setUint16(26, name.length, true);
    entry.setUint32(42, offset, true);
    central.push(entry.buffer, name);

    offset += 30 + name.length + size;
  }

  const centralSize = central.reduce((sum, part) => sum + (part.byteLength ?? part.length), 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);

  return new Blob([...parts, ...central, end.buffer], { type: 'application/zip' });
}
