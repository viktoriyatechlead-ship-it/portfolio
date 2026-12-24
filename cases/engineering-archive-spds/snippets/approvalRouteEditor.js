/**
 * Иммутабельный конструктор маршрута согласования инженерной документации.
 *
 * Поддерживает произвольный порядок этапов, подстановку предыдущего маршрута
 * пользователя с проверкой актуальности прав подписантов и единые бизнес-правила
 * (например, этап «Утвердил» — не более одного и строго последним).
 */

export const APPROVER = 'approved';

export const DEFAULT_TYPES = [
  'checked',
  'tech_control',
  'head_kb',
  'standard_control',
  APPROVER,
];

export const PARTICIPANT_REASONS = Object.freeze({
  unmapped: 'не сопоставлен сотруднику архива',
  role: 'роль не допущена к подписям',
  inactive: 'сотрудник не активен',
  spds: 'нет полного доступа к разделу',
});

export function participantNote(participant) {
  if (!participant || participant.available) return '';
  return PARTICIPANT_REASONS[participant.reason] || PARTICIPANT_REASONS.unmapped;
}

function routeOf(stages) {
  return {
    stages: stages.map((stage, index) => ({
      key: index + 1,
      type: stage.type ?? null,
      userId: stage.userId ?? null,
      staleName: stage.staleName ?? null,
    })),
    nextKey: stages.length + 1,
  };
}

export function defaultRoute(types) {
  const known = new Set(types.map((type) => type.code));
  return routeOf(
    DEFAULT_TYPES.filter((code) => known.has(code)).map((type) => ({ type })),
  );
}

/**
 * Восстановление прошлого маршрута пользователя: если участник больше не имеет
 * права подписи, поле остаётся незаполненным с пометкой, кто был назначен ранее.
 */
export function routeFromLast(lastStages, types, participants) {
  const known = new Set(types.map((type) => type.code));
  return routeOf(
    lastStages.map((stage) => {
      const participant = participants.find((item) => item.id === stage.userId);
      const usable = participant !== undefined && participant.available;
      return {
        type: known.has(stage.type) ? stage.type : null,
        userId: usable ? participant.id : null,
        staleName: usable
          ? null
          : stage.name || (participant ? participant.name : null) || 'участник прошлого маршрута',
      };
    }),
  );
}

export function addStage(route) {
  return {
    stages: [...route.stages, { key: route.nextKey, type: null, userId: null, staleName: null }],
    nextKey: route.nextKey + 1,
  };
}
