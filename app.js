(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const UI = {
    ru: {
      pageTitle: 'Примеры работ',
      copyTabLink: 'Ссылка на раздел',
      copyTabSuccess: 'Ссылка на раздел скопирована',
      copyCaseLink: 'Ссылка на кейс',
      copyCaseSuccess: 'Ссылка на кейс скопирована',
      viewDetails: 'Смотреть скриншоты и детали',
      pickClickToSelect: 'Нажмите, чтобы добавить в подборку',
      pickClickToRemove: 'В подборке · нажмите, чтобы убрать',
      outcomeLabel: 'Результат для бизнеса',
      challengeTitle: 'Какую задачу решала',
      solutionTitle: 'Что сделала и как это работает',
      stackLabel: 'Под капотом (технологии)',
      codeSummary: (n) => `Примеры кода из проекта (${n}) — для технических специалистов`,
      copyCode: 'Копировать код',
      copyCodeSuccess: 'Фрагмент кода скопирован',
      openCodeFile: 'Файл целиком',
      hasCodeBadge: 'есть нарезки кода',
      zoomLabel: 'Увеличить',
      videoWord: 'Видео',
      screenForms: ['скрин', 'скрина', 'скринов'],
      status: {
        nda: 'Коммерческий проект (NDA)',
        live: 'Запущен в работу',
        open: 'Открытый код',
      },
      links: {
        demo: 'Открыть демо',
        repo: 'Код на GitHub',
        caseDoc: 'Подробный разбор',
      },
      selectionBanner: (count) =>
        `Персональная подборка примеров для вашего проекта (${count})`,
      showAllCases: 'Показать все работы',
      emptyTitle: 'В этой вкладке пока нет опубликованных кейсов.',
      emptyReset: 'Показать все работы',
      pickerToggle: 'Собрать подборку для отклика',
      pickerToggleActive: 'Режим подборки включён',
      pickerCount: (n) => `Выбрано кейсов: ${n}`,
      pickerHint: 'Отметьте 2–3 подходящие работы и скопируйте готовую ссылку или текст.',
      pickerCopyLink: 'Скопировать ссылку',
      pickerCopyReply: 'Текст для отклика',
      pickerExit: 'Готово',
      pickerEmptyToast: 'Сначала отметьте хотя бы один кейс',
      pickerLinkCopied: 'Персональная ссылка на подборку скопирована',
      pickerReplyCopied: 'Готовый текст со ссылкой скопирован',
      pickCardAction: 'Выбрать',
      pickedCardAction: 'Выбрано',
      replyIntro: 'Примеры похожих работ (со скриншотами и результатами):',
      replyLinkLine: 'Посмотреть подборку со скриншотами:',
    },
    en: {
      pageTitle: 'Selected Work',
      copyTabLink: 'Copy tab link',
      copyTabSuccess: 'Tab link copied to clipboard',
      copyCaseLink: 'Copy case link',
      copyCaseSuccess: 'Case link copied to clipboard',
      viewDetails: 'View screenshots & details',
      pickClickToSelect: 'Click to add to your selection',
      pickClickToRemove: 'Selected · click to remove',
      outcomeLabel: 'Business outcome',
      challengeTitle: 'The challenge',
      solutionTitle: 'What was built & how it works',
      stackLabel: 'Under the hood (tech stack)',
      codeSummary: (n) => `Code excerpts from this project (${n}) — for technical reviewers`,
      copyCode: 'Copy code',
      copyCodeSuccess: 'Code snippet copied',
      openCodeFile: 'Raw file',
      hasCodeBadge: 'code excerpts',
      zoomLabel: 'Expand',
      videoWord: 'Video',
      screenForms: ['screen', 'screens', 'screens'],
      status: {
        nda: 'Commercial (NDA)',
        live: 'Live in production',
        open: 'Open source',
      },
      links: {
        demo: 'Live demo',
        repo: 'View on GitHub',
        caseDoc: 'Detailed write-up',
      },
      selectionBanner: (count) =>
        `Curated examples selected for your project (${count})`,
      showAllCases: 'View all work',
      emptyTitle: 'No published case studies in this category yet.',
      emptyReset: 'Show all work',
      pickerToggle: 'Build proposal link',
      pickerToggleActive: 'Proposal picker active',
      pickerCount: (n) => `Selected cases: ${n}`,
      pickerHint: 'Pick 2–3 relevant projects to copy a custom link or proposal snippet.',
      pickerCopyLink: 'Copy custom link',
      pickerCopyReply: 'Copy reply text',
      pickerExit: 'Done',
      pickerEmptyToast: 'Select at least one case first',
      pickerLinkCopied: 'Custom selection link copied',
      pickerReplyCopied: 'Proposal text with link copied',
      pickCardAction: 'Select',
      pickedCardAction: 'Selected',
      replyIntro: 'Relevant examples of my work (with screenshots and outcomes):',
      replyLinkLine: 'View the visual showcase:',
    },
  };

  const state = {
    lang: 'ru',
    category: 'all',
    curatedIds: null, // array of IDs when ?cases=a,b is present
    activeCaseId: null,
    activeSlideIndex: 0,
    activeSnippetIndex: 0,
    pickerMode: false,
    pickedIds: new Set(),
  };

  // DOM References
  const el = {
    brandName: document.getElementById('brandName'),
    brandRole: document.getElementById('brandRole'),
    headerContactBtn: document.getElementById('headerContactBtn'),
    langButtons: document.querySelectorAll('.lang-switch__btn'),
    heroTitle: document.getElementById('heroTitle'),
    heroSubtitle: document.getElementById('heroSubtitle'),
    heroHighlights: document.getElementById('heroHighlights'),
    selectionBanner: document.getElementById('selectionBanner'),
    selectionBannerText: document.getElementById('selectionBannerText'),
    showAllCasesBtn: document.getElementById('showAllCasesBtn'),
    filterBar: document.getElementById('filterBar'),
    categoryTabs: document.getElementById('categoryTabs'),
    copyTabLinkBtn: document.getElementById('copyTabLinkBtn'),
    copyTabLinkLabel: document.getElementById('copyTabLinkLabel'),
    casesGrid: document.getElementById('casesGrid'),
    emptyState: document.getElementById('emptyState'),
    emptyStateTitle: document.getElementById('emptyStateTitle'),
    emptyResetBtn: document.getElementById('emptyResetBtn'),
    footerCopy: document.getElementById('footerCopy'),
    footerSecondaryLink: document.getElementById('footerSecondaryLink'),
    togglePickerBtn: document.getElementById('togglePickerBtn'),
    togglePickerLabel: document.getElementById('togglePickerLabel'),
    pickerDock: document.getElementById('pickerDock'),
    pickerCountLabel: document.getElementById('pickerCountLabel'),
    pickerHintLabel: document.getElementById('pickerHintLabel'),
    copyPickLinkBtn: document.getElementById('copyPickLinkBtn'),
    copyPickReplyBtn: document.getElementById('copyPickReplyBtn'),
    exitPickerBtn: document.getElementById('exitPickerBtn'),
    modal: document.getElementById('caseModal'),
    modalDialog: document.querySelector('#caseModal .modal__dialog'),
    modalCategory: document.getElementById('modalCategory'),
    modalStatus: document.getElementById('modalStatus'),
    modalYear: document.getElementById('modalYear'),
    modalCopyLinkBtn: document.getElementById('modalCopyLinkBtn'),
    modalCopyLinkLabel: document.getElementById('modalCopyLinkLabel'),
    modalCloseBtn: document.getElementById('modalCloseBtn'),
    modalForWhom: document.getElementById('modalForWhom'),
    modalTitle: document.getElementById('modalTitle'),
    modalSubtitle: document.getElementById('modalSubtitle'),
    galleryMediaWrap: document.getElementById('galleryMediaWrap'),
    galleryPrevBtn: document.getElementById('galleryPrevBtn'),
    galleryNextBtn: document.getElementById('galleryNextBtn'),
    galleryZoomBtn: document.getElementById('galleryZoomBtn'),
    galleryZoomLabel: document.getElementById('galleryZoomLabel'),
    galleryCounter: document.getElementById('galleryCounter'),
    galleryCaption: document.getElementById('galleryCaption'),
    galleryThumbs: document.getElementById('galleryThumbs'),
    modalOutcomeLabel: document.getElementById('modalOutcomeLabel'),
    modalOutcomeValue: document.getElementById('modalOutcomeValue'),
    modalChallengeTitle: document.getElementById('modalChallengeTitle'),
    modalChallengeText: document.getElementById('modalChallengeText'),
    modalSolutionTitle: document.getElementById('modalSolutionTitle'),
    modalSolutionList: document.getElementById('modalSolutionList'),
    modalStackLabel: document.getElementById('modalStackLabel'),
    modalStackTags: document.getElementById('modalStackTags'),
    modalLinks: document.getElementById('modalLinks'),
    modalCodeShowcase: document.getElementById('modalCodeShowcase'),
    modalCodeSummaryTitle: document.getElementById('modalCodeSummaryTitle'),
    modalCodeTabs: document.getElementById('modalCodeTabs'),
    modalCodeLang: document.getElementById('modalCodeLang'),
    modalCodeDesc: document.getElementById('modalCodeDesc'),
    modalCopyCodeBtn: document.getElementById('modalCopyCodeBtn'),
    modalOpenCodeFileBtn: document.getElementById('modalOpenCodeFileBtn'),
    modalCodeContent: document.getElementById('modalCodeContent'),
    lightbox: document.getElementById('lightbox'),
    lightboxImg: document.getElementById('lightboxImg'),
    lightboxCaption: document.getElementById('lightboxCaption'),
    lightboxCloseBtn: document.getElementById('lightboxCloseBtn'),
    toast: document.getElementById('toast'),
  };

  let toastTimer = null;

  function t(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[state.lang] || obj.ru || obj.en || '';
  }

  function pluralizeScreens(count) {
    const forms = UI[state.lang].screenForms;
    if (state.lang === 'en') {
      return `${count} ${count === 1 ? forms[0] : forms[1]}`;
    }
    const mod10 = count % 10;
    const mod100 = count % 100;
    let word = forms[2];
    if (mod10 === 1 && mod100 !== 11) word = forms[0];
    else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) word = forms[1];
    return `${count} ${word}`;
  }

  function formatMediaBadge(mediaList) {
    const list = mediaList || [];
    const videos = list.filter((m) => m.type === 'video').length;
    const images = list.length - videos;
    const parts = [];
    if (videos > 0) parts.push(UI[state.lang].videoWord);
    if (images > 0) parts.push(pluralizeScreens(images));
    return parts.join(' + ');
  }

  function getCategoryObj(id) {
    return DATA.categories.find((c) => c.id === id) || DATA.categories[0];
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.add('hidden');
    }, 2400);
  }

  async function copyToClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      // Fallback below
    }
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      return true;
    } catch (_) {
      return false;
    } finally {
      document.body.removeChild(area);
    }
  }

  function buildUrl(paramsObj) {
    const url = new URL(window.location.href);
    url.search = '';
    Object.entries(paramsObj).forEach(([k, v]) => {
      if (v !== null && v !== undefined && v !== '') {
        url.searchParams.set(k, v);
      }
    });
    return url.toString();
  }

  function syncBrowserUrl() {
    const params = { lang: state.lang };
    if (state.curatedIds && state.curatedIds.length > 0) {
      params.cases = state.curatedIds.join(',');
    } else if (state.category !== 'all') {
      params.cat = state.category;
    }
    if (state.activeCaseId) {
      params.case = state.activeCaseId;
    }
    const nextUrl = buildUrl(params);
    try {
      window.history.replaceState(null, '', nextUrl);
    } catch (_) {
      // Ignore on restricted file:// environments
    }
  }

  function getVisibleCases() {
    if (state.curatedIds && state.curatedIds.length > 0) {
      const idSet = new Set(state.curatedIds);
      return DATA.cases.filter((c) => idSet.has(c.id));
    }
    if (state.category === 'all') {
      return DATA.cases;
    }
    return DATA.cases.filter((c) => c.category === state.category);
  }

  function renderProfileAndChrome() {
    const strings = UI[state.lang];
    document.documentElement.lang = state.lang;
    document.title = `${t(DATA.profile.name)} — ${strings.pageTitle}`;

    el.brandName.textContent = t(DATA.profile.name);
    el.brandRole.textContent = t(DATA.profile.role);

    el.headerContactBtn.textContent = t(DATA.profile.contact.label);
    el.headerContactBtn.href = DATA.profile.contact.url;

    el.langButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === state.lang));
    });

    el.heroTitle.textContent = t(DATA.profile.headline);
    el.heroSubtitle.textContent = t(DATA.profile.subheadline);

    el.heroHighlights.innerHTML = '';
    (DATA.profile.highlights[state.lang] || []).forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      el.heroHighlights.appendChild(li);
    });

    el.copyTabLinkLabel.textContent = strings.copyTabLink;
    el.emptyStateTitle.textContent = strings.emptyTitle;
    el.emptyResetBtn.textContent = strings.emptyReset;

    const year = new Date().getFullYear();
    el.footerCopy.textContent = `© ${year} ${t(DATA.profile.name)}`;
    el.footerSecondaryLink.textContent = t(DATA.profile.contact.secondaryLabel);
    el.footerSecondaryLink.href = DATA.profile.contact.secondaryUrl;

    el.togglePickerBtn.classList.toggle('is-active', state.pickerMode);
    el.togglePickerLabel.textContent = state.pickerMode
      ? strings.pickerToggleActive
      : strings.pickerToggle;

    el.pickerHintLabel.textContent = strings.pickerHint;
    el.copyPickLinkBtn.textContent = strings.pickerCopyLink;
    el.copyPickReplyBtn.textContent = strings.pickerCopyReply;
    el.exitPickerBtn.textContent = strings.pickerExit;
    el.pickerCountLabel.textContent = strings.pickerCount(state.pickedIds.size);
    el.pickerDock.classList.toggle('hidden', !state.pickerMode);
  }

  function renderSelectionBanner() {
    const strings = UI[state.lang];
    if (state.curatedIds && state.curatedIds.length > 0) {
      const visibleCount = getVisibleCases().length;
      el.selectionBannerText.textContent = strings.selectionBanner(visibleCount);
      el.showAllCasesBtn.textContent = strings.showAllCases;
      el.selectionBanner.classList.remove('hidden');
      el.filterBar.classList.add('hidden');
    } else {
      el.selectionBanner.classList.add('hidden');
      el.filterBar.classList.remove('hidden');
    }
  }

  function renderTabs() {
    el.categoryTabs.innerHTML = '';
    DATA.categories.forEach((cat) => {
      const count =
        cat.id === 'all'
          ? DATA.cases.length
          : DATA.cases.filter((c) => c.category === cat.id).length;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tab-btn';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(state.category === cat.id));
      btn.dataset.cat = cat.id;

      const labelSpan = document.createElement('span');
      labelSpan.textContent = t(cat.shortLabel || cat.label);

      const countSpan = document.createElement('span');
      countSpan.className = 'tab-btn__count';
      countSpan.textContent = String(count);

      btn.append(labelSpan, countSpan);
      btn.addEventListener('click', () => {
        state.curatedIds = null;
        state.category = cat.id;
        syncBrowserUrl();
        renderAll();
      });

      el.categoryTabs.appendChild(btn);
    });
  }

  function createCardElement(item) {
    const strings = UI[state.lang];
    const cat = getCategoryObj(item.category);
    const cover = (item.media && item.media[0]) || null;
    const isPicked = state.pickedIds.has(item.id);

    const card = document.createElement('article');
    card.className = `case-card${state.pickerMode && isPicked ? ' case-card--picked' : ''}`;
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', t(item.title));

    const mediaDiv = document.createElement('div');
    mediaDiv.className = 'case-card__media';

    if (cover) {
      const img = document.createElement('img');
      img.className = 'case-card__img';
      img.src = cover.type === 'video' ? cover.poster || '' : cover.src;
      img.alt = t(item.title);
      img.loading = 'lazy';
      mediaDiv.appendChild(img);
    }

    const badges = document.createElement('div');
    badges.className = 'case-card__badges';

    const catBadge = document.createElement('span');
    catBadge.className = 'badge-pill';
    catBadge.textContent = t(cat.shortLabel || cat.label);
    badges.appendChild(catBadge);

    const mediaLabel = formatMediaBadge(item.media);
    if (mediaLabel) {
      const mediaBadge = document.createElement('span');
      mediaBadge.className = 'badge-pill badge-pill--dark';
      mediaBadge.textContent = mediaLabel;
      badges.appendChild(mediaBadge);
    }

    mediaDiv.appendChild(badges);

    if (state.pickerMode) {
      const pickBadge = document.createElement('span');
      pickBadge.className = 'case-card__pick-check';
      pickBadge.textContent = isPicked
        ? `✓ ${strings.pickedCardAction}`
        : `+ ${strings.pickCardAction}`;
      mediaDiv.appendChild(pickBadge);
    }

    const body = document.createElement('div');
    body.className = 'case-card__body';

    const topMeta = document.createElement('div');
    topMeta.className = 'case-card__top-meta';
    topMeta.innerHTML = `<span>${escapeHtml(t(item.forWhom))}</span><span>${escapeHtml(item.year || '')}</span>`;

    const title = document.createElement('h2');
    title.className = 'case-card__title';
    title.textContent = t(item.title);

    const subtitle = document.createElement('p');
    subtitle.className = 'case-card__subtitle';
    subtitle.textContent = t(item.subtitle);

    const outcome = document.createElement('div');
    outcome.className = 'case-card__outcome';
    outcome.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
        <path d="M20 6L9 17l-5-5"/>
      </svg>
      <span>${escapeHtml(t(item.outcome))}</span>
    `;

    const footer = document.createElement('div');
    footer.className = 'case-card__footer';
    const ctaText = state.pickerMode
      ? (isPicked ? strings.pickClickToRemove : strings.pickClickToSelect)
      : strings.viewDetails;
    const statusParts = [];
    if (strings.status[item.status]) statusParts.push(strings.status[item.status]);
    if (item.codeSnippets && item.codeSnippets.length > 0) statusParts.push(strings.hasCodeBadge);
    footer.innerHTML = `
      <span class="case-card__cta">
        ${escapeHtml(ctaText)}
        ${state.pickerMode ? '' : `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
          <path d="M5 12h14M13 5l7 7-7 7"/>
        </svg>`}
      </span>
      <span class="case-card__status-tag">${escapeHtml(statusParts.join(' · '))}</span>
    `;

    body.append(topMeta, title, subtitle, outcome, footer);
    card.append(mediaDiv, body);

    const handleActivate = () => {
      if (state.pickerMode) {
        if (state.pickedIds.has(item.id)) {
          state.pickedIds.delete(item.id);
        } else {
          state.pickedIds.add(item.id);
        }
        renderProfileAndChrome();
        renderCards();
      } else {
        openCaseModal(item.id);
      }
    };

    card.addEventListener('click', handleActivate);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleActivate();
      }
    });

    return card;
  }

  function renderCards() {
    const list = getVisibleCases();
    el.casesGrid.innerHTML = '';

    if (list.length === 0) {
      el.emptyState.classList.remove('hidden');
      return;
    }

    el.emptyState.classList.add('hidden');
    list.forEach((item) => {
      el.casesGrid.appendChild(createCardElement(item));
    });
  }

  function renderAll() {
    renderProfileAndChrome();
    renderSelectionBanner();
    renderTabs();
    renderCards();
    if (state.activeCaseId) {
      renderModalContent();
    }
  }

  // Modal & Gallery ---------------------------------------------------------

  function openCaseModal(caseId) {
    const found = DATA.cases.find((c) => c.id === caseId);
    if (!found) return;
    state.activeCaseId = caseId;
    state.activeSlideIndex = 0;
    state.activeSnippetIndex = 0;
    el.modalCodeShowcase.open = false;
    syncBrowserUrl();
    renderModalContent();
    el.modal.classList.remove('hidden');
    document.body.classList.add('no-scroll');
    el.modalDialog.focus();
  }

  function closeCaseModal() {
    if (!state.activeCaseId) return;
    state.activeCaseId = null;
    el.modal.classList.add('hidden');
    document.body.classList.remove('no-scroll');
    syncBrowserUrl();
  }

  function renderGallerySlide(item) {
    const media = item.media || [];
    const total = media.length;
    const strings = UI[state.lang];

    if (total === 0) {
      el.galleryMediaWrap.innerHTML = '';
      el.galleryCounter.textContent = '';
      el.galleryCaption.textContent = '';
      el.galleryPrevBtn.classList.add('hidden');
      el.galleryNextBtn.classList.add('hidden');
      el.galleryZoomBtn.classList.add('hidden');
      el.galleryThumbs.classList.add('hidden');
      return;
    }

    const idx = Math.max(0, Math.min(state.activeSlideIndex, total - 1));
    state.activeSlideIndex = idx;
    const current = media[idx];

    el.galleryMediaWrap.innerHTML = '';
    if (current.type === 'video') {
      const video = document.createElement('video');
      video.src = current.src;
      if (current.poster) video.poster = current.poster;
      video.controls = true;
      video.playsInline = true;
      video.muted = true;
      video.loop = true;
      el.galleryMediaWrap.appendChild(video);
      el.galleryZoomBtn.classList.add('hidden');
    } else {
      const img = document.createElement('img');
      img.src = current.src;
      img.alt = t(current.caption) || t(item.title);
      img.addEventListener('click', () => openLightbox(current.src, t(current.caption)));
      el.galleryMediaWrap.appendChild(img);
      el.galleryZoomLabel.textContent = strings.zoomLabel;
      el.galleryZoomBtn.classList.remove('hidden');
      el.galleryZoomBtn.onclick = () => openLightbox(current.src, t(current.caption));
    }

    el.galleryCounter.textContent = `${idx + 1} / ${total}`;
    el.galleryCaption.textContent = t(current.caption);

    const hasMultiple = total > 1;
    el.galleryPrevBtn.classList.toggle('hidden', !hasMultiple);
    el.galleryNextBtn.classList.toggle('hidden', !hasMultiple);
    el.galleryThumbs.classList.toggle('hidden', !hasMultiple);

    if (hasMultiple) {
      el.galleryThumbs.innerHTML = '';
      media.forEach((m, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `gallery__thumb${i === idx ? ' is-active' : ''}`;
        btn.setAttribute('aria-label', `${i + 1}`);

        const thumbSrc = m.type === 'video' ? m.poster || '' : m.src;
        if (thumbSrc) {
          const img = document.createElement('img');
          img.src = thumbSrc;
          img.alt = '';
          btn.appendChild(img);
        }
        if (m.type === 'video') {
          const badge = document.createElement('span');
          badge.className = 'gallery__thumb-badge';
          badge.textContent = '▶';
          btn.appendChild(badge);
        }
        btn.addEventListener('click', () => {
          state.activeSlideIndex = i;
          renderGallerySlide(item);
        });
        el.galleryThumbs.appendChild(btn);
      });
    }
  }

  function renderModalContent() {
    const item = DATA.cases.find((c) => c.id === state.activeCaseId);
    if (!item) return;

    const strings = UI[state.lang];
    const cat = getCategoryObj(item.category);

    el.modalCategory.textContent = t(cat.label);
    el.modalStatus.textContent = strings.status[item.status] || '';
    el.modalYear.textContent = item.year || '';
    el.modalCopyLinkLabel.textContent = strings.copyCaseLink;

    el.modalForWhom.textContent = t(item.forWhom);
    el.modalTitle.textContent = t(item.title);
    el.modalSubtitle.textContent = t(item.subtitle);

    el.modalOutcomeLabel.textContent = strings.outcomeLabel;
    el.modalOutcomeValue.textContent = t(item.outcome);

    el.modalChallengeTitle.textContent = strings.challengeTitle;
    el.modalChallengeText.textContent = t(item.challenge);

    el.modalSolutionTitle.textContent = strings.solutionTitle;
    el.modalSolutionList.innerHTML = '';
    (item.solution[state.lang] || item.solution.ru || []).forEach((step) => {
      const li = document.createElement('li');
      li.textContent = step;
      el.modalSolutionList.appendChild(li);
    });

    el.modalStackLabel.textContent = strings.stackLabel;
    el.modalStackTags.innerHTML = '';
    (item.stack || []).forEach((tech) => {
      const span = document.createElement('span');
      span.className = 'tech-tag';
      span.textContent = tech;
      el.modalStackTags.appendChild(span);
    });

    el.modalLinks.innerHTML = '';
    const links = item.links || {};
    ['demo', 'repo', 'caseDoc'].forEach((key) => {
      if (!links[key]) return;
      const a = document.createElement('a');
      a.href = links[key];
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = key === 'demo' ? 'btn btn--primary btn--sm' : 'btn btn--secondary btn--sm';
      a.textContent = strings.links[key];
      el.modalLinks.appendChild(a);
    });

    renderGallerySlide(item);
    renderCodeSnippets(item);
  }

  function renderCodeSnippets(item) {
    const snippets = item.codeSnippets || [];
    const strings = UI[state.lang];
    if (snippets.length === 0) {
      el.modalCodeShowcase.classList.add('hidden');
      return;
    }

    el.modalCodeShowcase.classList.remove('hidden');
    el.modalCodeSummaryTitle.textContent = strings.codeSummary(snippets.length);

    const idx = Math.max(0, Math.min(state.activeSnippetIndex, snippets.length - 1));
    state.activeSnippetIndex = idx;
    const current = snippets[idx];

    el.modalCodeTabs.innerHTML = '';
    snippets.forEach((snip, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'code-tab-btn';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(i === idx));
      btn.textContent = snip.filename;
      btn.addEventListener('click', () => {
        state.activeSnippetIndex = i;
        renderCodeSnippets(item);
      });
      el.modalCodeTabs.appendChild(btn);
    });

    el.modalCodeLang.textContent = current.language || '';
    el.modalCodeDesc.textContent = t(current.summary);
    el.modalCopyCodeBtn.textContent = strings.copyCode;
    el.modalCopyCodeBtn.onclick = async () => {
      await copyToClipboard(current.code || '');
      showToast(strings.copyCodeSuccess);
    };

    if (current.repoPath) {
      el.modalOpenCodeFileBtn.href = current.repoPath;
      el.modalOpenCodeFileBtn.textContent = strings.openCodeFile;
      el.modalOpenCodeFileBtn.classList.remove('hidden');
    } else {
      el.modalOpenCodeFileBtn.classList.add('hidden');
    }

    el.modalCodeContent.textContent = current.code || '';
  }

  function openLightbox(src, caption) {
    el.lightboxImg.src = src;
    el.lightboxImg.alt = caption || '';
    el.lightboxCaption.textContent = caption || '';
    el.lightbox.classList.remove('hidden');
  }

  function closeLightbox() {
    el.lightbox.classList.add('hidden');
    el.lightboxImg.removeAttribute('src');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Event Wiring ------------------------------------------------------------

  function initEvents() {
    el.langButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.dataset.lang;
        if (nextLang === state.lang) return;
        state.lang = nextLang;
        try {
          localStorage.setItem('portfolio_lang', nextLang);
        } catch (_) {}
        syncBrowserUrl();
        renderAll();
      });
    });

    el.copyTabLinkBtn.addEventListener('click', async () => {
      const params = { lang: state.lang };
      if (state.category !== 'all') params.cat = state.category;
      const url = buildUrl(params);
      await copyToClipboard(url);
      showToast(UI[state.lang].copyTabSuccess);
    });

    el.showAllCasesBtn.addEventListener('click', () => {
      state.curatedIds = null;
      state.category = 'all';
      syncBrowserUrl();
      renderAll();
    });

    el.emptyResetBtn.addEventListener('click', () => {
      state.curatedIds = null;
      state.category = 'all';
      syncBrowserUrl();
      renderAll();
    });

    el.togglePickerBtn.addEventListener('click', () => {
      state.pickerMode = !state.pickerMode;
      if (state.pickerMode && state.curatedIds) {
        state.curatedIds.forEach((id) => state.pickedIds.add(id));
        state.curatedIds = null;
      }
      renderAll();
    });

    el.exitPickerBtn.addEventListener('click', () => {
      state.pickerMode = false;
      renderAll();
    });

    el.copyPickLinkBtn.addEventListener('click', async () => {
      const ids = Array.from(state.pickedIds);
      if (ids.length === 0) {
        showToast(UI[state.lang].pickerEmptyToast);
        return;
      }
      const url = buildUrl({ cases: ids.join(','), lang: state.lang });
      await copyToClipboard(url);
      showToast(UI[state.lang].pickerLinkCopied);
    });

    el.copyPickReplyBtn.addEventListener('click', async () => {
      const ids = Array.from(state.pickedIds);
      if (ids.length === 0) {
        showToast(UI[state.lang].pickerEmptyToast);
        return;
      }
      const strings = UI[state.lang];
      const selectedCases = DATA.cases.filter((c) => state.pickedIds.has(c.id));
      const url = buildUrl({ cases: ids.join(','), lang: state.lang });
      const lines = [
        strings.replyIntro,
        ...selectedCases.map((c) => `• ${t(c.title)} — ${t(c.outcome)}`),
        '',
        `${strings.replyLinkLine} ${url}`,
      ];
      await copyToClipboard(lines.join('\n'));
      showToast(strings.pickerReplyCopied);
    });

    el.modalCopyLinkBtn.addEventListener('click', async () => {
      if (!state.activeCaseId) return;
      const url = buildUrl({ case: state.activeCaseId, lang: state.lang });
      await copyToClipboard(url);
      showToast(UI[state.lang].copyCaseSuccess);
    });

    el.modalCloseBtn.addEventListener('click', closeCaseModal);
    el.modal.querySelectorAll('[data-close-modal]').forEach((node) => {
      node.addEventListener('click', closeCaseModal);
    });

    el.galleryPrevBtn.addEventListener('click', () => {
      const item = DATA.cases.find((c) => c.id === state.activeCaseId);
      if (!item || !item.media || item.media.length < 2) return;
      state.activeSlideIndex =
        (state.activeSlideIndex - 1 + item.media.length) % item.media.length;
      renderGallerySlide(item);
    });

    el.galleryNextBtn.addEventListener('click', () => {
      const item = DATA.cases.find((c) => c.id === state.activeCaseId);
      if (!item || !item.media || item.media.length < 2) return;
      state.activeSlideIndex = (state.activeSlideIndex + 1) % item.media.length;
      renderGallerySlide(item);
    });

    el.lightboxCloseBtn.addEventListener('click', closeLightbox);
    el.lightbox.querySelectorAll('[data-close-lightbox]').forEach((node) => {
      node.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', (e) => {
      if (!el.lightbox.classList.contains('hidden')) {
        if (e.key === 'Escape') closeLightbox();
        return;
      }
      if (state.activeCaseId) {
        if (e.key === 'Escape') {
          closeCaseModal();
        } else if (e.key === 'ArrowLeft') {
          el.galleryPrevBtn.click();
        } else if (e.key === 'ArrowRight') {
          el.galleryNextBtn.click();
        }
      }
    });
  }

  function hydrateFromUrl() {
    const params = new URLSearchParams(window.location.search);

    const urlLang = params.get('lang');
    let savedLang = null;
    try {
      savedLang = localStorage.getItem('portfolio_lang');
    } catch (_) {}

    if (urlLang === 'ru' || urlLang === 'en') {
      state.lang = urlLang;
    } else if (savedLang === 'ru' || savedLang === 'en') {
      state.lang = savedLang;
    }

    const catParam = params.get('cat');
    if (catParam && DATA.categories.some((c) => c.id === catParam)) {
      state.category = catParam;
    }

    const casesParam = params.get('cases');
    if (casesParam) {
      const validIds = new Set(DATA.cases.map((c) => c.id));
      const ids = casesParam
        .split(',')
        .map((s) => s.trim())
        .filter((id) => validIds.has(id));
      if (ids.length > 0) {
        state.curatedIds = ids;
      }
    }

    if (params.get('pick') === '1') {
      state.pickerMode = true;
    }

    const caseParam = params.get('case');
    if (caseParam && DATA.cases.some((c) => c.id === caseParam)) {
      state.activeCaseId = caseParam;
    }
  }

  function init() {
    hydrateFromUrl();
    initEvents();
    renderAll();
    if (state.activeCaseId) {
      openCaseModal(state.activeCaseId);
    }
  }

  init();
})();
