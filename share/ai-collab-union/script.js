/* =============================================================
   AI时代下的人机协同 — 26页正文、3段内容。
   目录、分段进度与来源面板读取各页 data-ch / data-title / data-src。
   活动海报独立展示，不参与正文编号。
   ============================================================= */
(function () {
  'use strict';

  /* ---------- 公开来源清单 ---------- */
  const SOURCES = [
    { id: 'E01', name: 'Why language models hallucinate', org: 'OpenAI · 2025-09-05', note: '讨论语言模型产生看似可信、但并不真实的陈述的机制。', url: 'https://openai.com/index/why-language-models-hallucinate/' },
    { id: 'E02', name: 'Training language models to follow instructions with human feedback', org: 'Ouyang et al. · 2022', note: '示范与偏好反馈帮助模型遵循指令。', url: 'https://arxiv.org/abs/2203.02155' },
    { id: 'E03', name: 'HBS Working Paper 24-013', org: 'Harvard Business School · 2023', note: 'AI 辅助工作的收益随任务类型变化，不能一概而论。', url: 'https://www.hbs.edu/faculty/Pages/item.aspx?num=64700' },
    { id: 'E04', name: '郭毅可：人类正迈入人机共生的时代', org: '张一鸣 · 中国经济新闻网 · 2026-07-30', note: '机器承担事务性工作，人负责目标、价值判断与责任。', url: 'https://www.cet.com.cn/wzsy/zkgc/10472869.shtml' },
    { id: 'E06', name: 'WorkBuddy 官方简介', org: 'WorkBuddy 文档', note: '用自然语言提出任务，经授权执行并交付成果。', url: 'https://www.workbuddy.cn/docs/workbuddy/Overview' },
    { id: 'E07', name: '记忆', org: 'WorkBuddy 功能说明', note: '背景上下文可以更正、删除或关闭，也需要核对时效。', url: 'https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Memory' },
    { id: 'E08', name: '技能', org: 'WorkBuddy 功能说明', note: '使用技能前，确认来源、权限和数据流向。', url: 'https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Skills-Market' },
    { id: 'E09', name: '资料库', org: 'WorkBuddy 功能说明', note: '保存材料与成果；保存、共享和发布有不同的权限边界。', url: 'https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Library' },
    { id: 'E10', name: '更新日志', org: 'WorkBuddy 文档 · 2026-11-30 核对', note: '页面顶部为 5.12.1（11-27，灰度中）；5.12.0 介绍插件统一管理。功能开放范围以账号与客户端为准。', url: 'https://www.workbuddy.cn/docs/workbuddy/Changelog' },
    { id: 'E11', name: '创建任务', org: 'WorkBuddy 文档', note: '提供目标、输入、输出与约束，添加材料和工作目录。', url: 'https://www.workbuddy.cn/docs/workbuddy/Create-Task' },
    { id: 'E12', name: '左侧导航栏', org: 'WorkBuddy 功能说明', note: '入口名称可能随版本变化，以当前客户端为准。', url: 'https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Sidebar' },
    { id: 'E13', name: '新建任务栏', org: 'WorkBuddy 功能说明', note: '工作模式、材料输入、模型入口、工作空间与权限。', url: 'https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Task-Bar' },
    { id: 'E14', name: '结果查看', org: 'WorkBuddy 文档', note: '查看产物与变更记录；纯文字任务不一定生成文件。', url: 'https://www.workbuddy.cn/docs/workbuddy/Results' },
    { id: 'E15', name: '任务管理', org: 'WorkBuddy 文档', note: '组织、分组与回看任务。', url: 'https://www.workbuddy.cn/docs/workbuddy/Task-Management' },
    { id: 'E16', name: 'WorkBuddy 10 个上手技巧', org: 'WorkBuddy 官方文档', note: '任务描述、分步推进、多轮调整与成果复用。', url: 'https://www.codebuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Efficient-Tips' },
    { id: 'E17', name: '当人工智能开始涌现，人往何处——从大模型到 Agent', org: '杨光 · yeranyang.cn', note: 'AI 发展、语言模型与 Agent 感知—行动闭环。', url: 'https://yeranyang.cn/share/xauat-2026/' },
    { id: 'E18', name: 'WorkBuddy 简介', org: '杨光 · yeranyang.cn · 2026年9月', note: '产品与工作方式介绍；功能以当前客户端为准。', url: 'https://yeranyang.cn/share/workbuddy-intro/' },
    { id: 'E19', name: 'NVIDIA H100 Tensor Core GPU 规格', org: 'NVIDIA 官网', note: 'GPU 规格与算力指标。', url: 'https://www.nvidia.com/en-us/data-center/h100/' },
    { id: 'E20', name: 'GPT-4 Technical Report', org: 'OpenAI · 2023', note: 'GPT-4 的能力评估与局限。', url: 'https://arxiv.org/abs/2303.08774' },
    { id: 'E21', name: 'ImageNet Classification with Deep Convolutional Neural Networks', org: 'Krizhevsky, Sutskever, Hinton · NeurIPS 2012', note: '深度卷积神经网络与图像分类。', url: 'https://papers.nips.cc/paper/4824-imagenet-classification-with-deep-convolutional-neural-networks' },
    { id: 'E22', name: '模型配置说明', org: 'WorkBuddy 功能说明', note: '套餐模型、第三方模型与本地模型；费用和额度以账号页面为准。', url: 'https://www.codebuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Model' },
    { id: 'E23', name: 'SkillHub 技能市场', org: '腾讯 SkillHub 官网', note: '查找技能与了解使用说明。', url: 'https://skillhub.tencent.com/' },
    { id: 'E24', name: 'WorkBuddy 专家团官方发布', org: '腾讯云开发者社区 · 2026年3月', note: '专家与专家团的协作方式介绍。', url: 'https://cloud.tencent.com/developer/article/2640403' },
    { id: 'E25', name: 'WorkBuddy 企业版发布！连接超级个体，打造超级团队', org: '腾讯新闻 · 2026-06-12', note: '助理渠道与团队协作；开放范围以账号与版本为准。', url: 'https://new.qq.com/rain/a/20260612A00X7J00' },
    { id: 'E26', name: 'AI Opener: OpenAI’s Sutskever in Conversation With Jensen Huang', org: 'Rick Merritt · NVIDIA 官方博客 · 2023-03-22', note: '正文据此报道转述语言预测与世界信息的关系；报道不是原视频逐字稿。', url: 'https://blogs.nvidia.com/blog/sutskever-openai-gtc/' },
    { id: 'E27', name: 'Clarke’s Laws', org: 'The Encyclopedia of Science Fiction · 2016', note: '克拉克第三定律的原文与出处。', url: 'https://sf-encyclopedia.com/entry/clarkes_laws' }
  ];

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const pad2 = n => String(n).padStart(2, '0');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const expectedChapters = [
    { name: '认识 AI', ids: ['p01', 'p04', 'p05', 'p06', 'p07'] },
    { name: '使用 AI', ids: ['p02', 'p03', 'p10', 'p11', 'w13', 'p12', 'p13', 'p14', 'p15', 's04', 'p17', 'p18', 'w10', 'p19', 'p21'] },
    { name: '边界与协同', ids: ['p08', 'p16', 'p20', 'p22', 'p23', 'p24'] }
  ];
  const expectedIds = expectedChapters.flatMap(c => c.ids);
  const poster = $('#poster');
  const slides = $$('.slide').filter(el => el !== poster);
  const allSlides = poster ? [poster, ...slides] : slides;
  const total = slides.length;
  const data = slides.map((el, index) => ({
    el,
    index,
    id: el.id,
    ch: (el.dataset.ch || '').trim(),
    title: (el.dataset.title || '').trim(),
    src: (el.dataset.src || '').split(/[,\s]+/).filter(Boolean),
    num: pad2(index + 1)
  }));

  if (total !== 26 || data.some((d, i) => d.id !== expectedIds[i])) {
    throw new Error(`[deck] 正文须为26页且按约定顺序排列（海报不计入）。当前${total}页：${data.map(d => d.id).join(', ')}；预期：${expectedIds.join(', ')}`);
  }
  data.forEach(d => {
    const expected = expectedChapters.find(c => c.ids.includes(d.id));
    if (!d.title || d.ch !== expected.name) {
      throw new Error(`[deck] ${d.id} 须有 data-title，且 data-ch 应为「${expected.name}」，当前为「${d.ch}」。`);
    }
  });
  const chapters = [];
  data.forEach(d => {
    let chapter = chapters.find(c => c.name === d.ch);
    if (!chapter) { chapter = { name: d.ch, pages: [] }; chapters.push(chapter); }
    chapter.pages.push(d.index);
    $$('.e-num', d.el).forEach(el => { el.textContent = d.num; });
  });
  if (chapters.length !== 3) throw new Error('[deck] 正文须分为认识 AI、使用 AI、边界与协同3段。');

  const knownSources = new Set(SOURCES.map(s => s.id));
  const usedSources = new Set();
  data.forEach(d => d.src.forEach(id => {
    if (!knownSources.has(id)) throw new Error(`[deck] 页面 ${d.id} 引用了未定义的来源编号 ${id}。`);
    usedSources.add(id);
  }));

  $$('[data-r]').forEach(el => el.style.setProperty('--r', el.dataset.r || 0));
  $$('.draw path, path.draw').forEach(path => {
    try { path.style.setProperty('--len', Math.max(40, Math.ceil(path.getTotalLength()))); }
    catch (e) { path.style.setProperty('--len', 180); }
  });

  const deck = $('#deck');
  const bar = $('#bar');
  const barPage = $('#barPage');
  const btnPrev = $('#btnPrev');
  const btnNext = $('#btnNext');
  const btnIndex = $('#btnIndex');
  const btnSources = $('#btnSources');
  const btnHome = $('#btnHome');
  const btnPoster = $('#btnPoster');
  const timeline = $('#timeline');
  const indexList = $('#indexList');
  const sourceList = $('#sourceList');
  const indexPanel = $('#indexPanel');
  const sourcesPanel = $('#sourcesPanel');
  const backdrop = $('#drawerBackdrop');
  let current = 0;
  let openPanel = null;
  let returnFocus = null;
  let hero = null;

  /* ---------- 目录与分段进度：以正文页数为尺度 ---------- */
  indexList.replaceChildren();
  timeline.replaceChildren();
  chapters.forEach((chapter, chapterIndex) => {
    const group = document.createElement('div');
    group.className = 'index-group';
    const label = document.createElement('div');
    label.className = 'ig-label';
    const name = document.createElement('span');
    name.textContent = chapter.name;
    const count = document.createElement('span');
    count.textContent = `${chapter.pages.length}页`;
    label.append(name, count);
    group.appendChild(label);
    chapter.pages.forEach(index => {
      const d = data[index];
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'index-item';
      button.dataset.target = index;
      const number = document.createElement('span');
      number.className = 'index-item-num';
      number.textContent = d.num;
      const title = document.createElement('span');
      title.textContent = d.title;
      button.append(number, title);
      button.addEventListener('click', () => {
        closeDrawers(false);
        goTo(index);
        d.el.focus({ preventScroll: true });
      });
      group.appendChild(button);
    });
    indexList.appendChild(group);

    const segment = document.createElement('span');
    segment.className = 'btm-seg';
    segment.style.flex = String(chapter.pages.length);
    segment.dataset.chapter = chapterIndex;
    segment.dataset.label = `${chapter.name} · ${chapter.pages.length}页`;
    segment.title = `${chapter.name} · ${data[chapter.pages[0]].num}—${data[chapter.pages[chapter.pages.length - 1]].num} · ${chapter.pages.length}页`;
    timeline.appendChild(segment);
  });
  const segments = $$('.btm-seg', timeline);
  const indexButtons = $$('.index-item', indexList);

  /* ---------- 来源面板：只展示本次正文实际引用的条目 ---------- */
  sourceList.replaceChildren();
  SOURCES.filter(source => usedSources.has(source.id)).forEach(source => {
    const row = document.createElement('div');
    row.className = 'source-row';
    row.dataset.source = source.id;
    const content = document.createElement('div');
    const title = document.createElement('b');
    title.textContent = source.name;
    const org = document.createElement('span');
    org.textContent = source.org;
    const note = document.createElement('span');
    note.textContent = source.note;
    const link = document.createElement('a');
    link.href = source.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = source.url;
    content.append(title, org, note, link);
    row.appendChild(content);
    sourceList.appendChild(row);
  });

  /* ---------- 抽屉：保持焦点在当前对话框内 ---------- */
  const focusableSelector = 'button:not(:disabled), a[href], input:not(:disabled), textarea:not(:disabled), select:not(:disabled), summary, [tabindex]:not([tabindex="-1"])';
  [indexPanel, sourcesPanel].forEach(panel => {
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-hidden', 'true');
    panel.tabIndex = -1;
    panel.inert = true;
  });
  btnIndex.setAttribute('aria-controls', indexPanel.id);
  btnIndex.setAttribute('aria-expanded', 'false');
  if (btnSources) {
    btnSources.setAttribute('aria-controls', sourcesPanel.id);
    btnSources.setAttribute('aria-expanded', 'false');
  }

  function drawerFocusables(panel) {
    return $$(focusableSelector, panel).filter(el => !el.closest('[inert]') && el.getClientRects().length);
  }
  function openDrawer(panel) {
    if (openPanel === panel) return;
    if (!openPanel) returnFocus = document.activeElement;
    if (openPanel) {
      if (openPanel.contains(document.activeElement)) document.activeElement.blur();
      openPanel.classList.remove('open');
      openPanel.setAttribute('aria-hidden', 'true');
      openPanel.inert = true;
    }
    openPanel = panel;
    panel.inert = false;
    panel.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    backdrop.classList.add('open');
    btnIndex.setAttribute('aria-expanded', String(panel === indexPanel));
    if (btnSources) btnSources.setAttribute('aria-expanded', String(panel === sourcesPanel));
    const first = drawerFocusables(panel)[0] || panel;
    first.focus({ preventScroll: true });
    deck.inert = true;
    if (bar) bar.inert = true;
  }
  function closeDrawers(restoreFocus = true) {
    if (!openPanel) return;
    const panel = openPanel;
    openPanel = null;
    deck.inert = false;
    if (bar) bar.inert = false;
    if (panel.contains(document.activeElement)) document.activeElement.blur();
    panel.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    panel.inert = true;
    backdrop.classList.remove('open');
    btnIndex.setAttribute('aria-expanded', 'false');
    if (btnSources) btnSources.setAttribute('aria-expanded', 'false');
    if (restoreFocus) {
      const target = returnFocus && returnFocus.isConnected && !returnFocus.closest('[inert]') && returnFocus.getClientRects().length ? returnFocus : btnIndex;
      target.focus({ preventScroll: true });
    }
    returnFocus = null;
  }
  btnIndex.addEventListener('click', () => openDrawer(indexPanel));
  if (btnSources) btnSources.addEventListener('click', () => openDrawer(sourcesPanel));
  const sourcesFromIndex = $('#btnSourcesFromIndex');
  if (sourcesFromIndex) sourcesFromIndex.addEventListener('click', () => openDrawer(sourcesPanel));
  $('#btnIndexClose').addEventListener('click', () => closeDrawers());
  $('#btnSourcesClose').addEventListener('click', () => closeDrawers());
  backdrop.addEventListener('click', () => closeDrawers());

  /* ---------- 导航：海报使用独立状态 -1 ---------- */
  function updateUI() {
    const onPoster = current === -1;
    barPage.textContent = onPoster ? '活动海报' : `${data[current].num} / ${pad2(total)}`;
    btnPrev.disabled = current <= 0;
    btnNext.disabled = current === total - 1;
    document.body.classList.toggle('on-poster', onPoster);
    const chapterIndex = chapters.findIndex(chapter => chapter.pages.includes(current));
    segments.forEach((segment, index) => {
      segment.classList.toggle('visited', !onPoster && index < chapterIndex);
      segment.classList.toggle('active', index === chapterIndex);
      const pages = chapters[index].pages;
      const progress = onPoster ? 0 : pages.filter(page => page <= current).length / pages.length;
      segment.style.setProperty('--progress', `${progress * 100}%`);
    });
    indexButtons.forEach(button => {
      const active = Number(button.dataset.target) === current;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
  }
  function goTo(index) {
    if (!Number.isInteger(index) || index < -1 || index >= total || (index === -1 && !poster)) return;
    const target = index === -1 ? poster : slides[index];
    const focusedSlide = allSlides.find(slide => slide.contains(document.activeElement));
    if (focusedSlide && focusedSlide !== target) document.activeElement.blur();
    allSlides.forEach(slide => {
      slide.classList.remove('active');
      slide.inert = slide !== target;
      slide.setAttribute('aria-hidden', String(slide !== target));
    });
    current = index;
    if (!motionPreference.matches) void target.offsetWidth;
    target.classList.add('active');
    target.scrollTop = 0;
    updateUI();
    if (focusedSlide && focusedSlide !== target) target.focus({ preventScroll: true });
    if (location.hash !== '#' + target.id) {
      try { history.replaceState(null, '', '#' + target.id); }
      catch (e) { /* 本地文件环境可能不允许改写历史记录。 */ }
    }
    if (current === 0 && hero) hero.render();
  }
  function step(direction) {
    if (current === -1) { if (direction > 0) goTo(0); return; }
    const next = current + direction;
    if (next >= 0 && next < total) goTo(next);
  }
  const nativeSelector = 'button, a, summary, input, textarea, select, option, label, audio, video, iframe, [contenteditable]:not([contenteditable="false"]), [role="button"], [role="link"], [role="textbox"], [role="slider"], [role="tab"], [role="menuitem"], [tabindex]:not([tabindex="-1"])';
  function isNativeTarget(target) {
    return target instanceof Element && (target.isContentEditable || !!target.closest(nativeSelector));
  }
  if (poster) poster.addEventListener('click', event => {
    if (!openPanel && !isNativeTarget(event.target)) goTo(0);
  });
  if (btnPoster) {
    btnPoster.hidden = !poster;
    btnPoster.addEventListener('click', () => {
      closeDrawers(false);
      goTo(-1);
      if (poster) poster.focus({ preventScroll: true });
    });
  }
  btnPrev.addEventListener('click', () => step(-1));
  btnNext.addEventListener('click', () => step(1));
  btnHome.addEventListener('click', () => { closeDrawers(false); goTo(0); });

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.isComposing) return;
    if (event.key === 'Escape' && openPanel) {
      event.preventDefault();
      closeDrawers();
      return;
    }
    if (openPanel) {
      if (event.key === 'Tab') {
        const items = drawerFocusables(openPanel);
        const first = items[0] || openPanel;
        const last = items[items.length - 1] || openPanel;
        if (!items.length || !items.includes(document.activeElement) || (event.shiftKey && document.activeElement === first) || (!event.shiftKey && document.activeElement === last)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus({ preventScroll: true });
        }
      }
      return;
    }
    if (event.metaKey || event.ctrlKey || event.altKey || isNativeTarget(event.target)) return;
    const key = event.key;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(key)) {
      event.preventDefault();
      step(key === ' ' && event.shiftKey ? -1 : 1);
    } else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(key)) {
      event.preventDefault();
      step(-1);
    } else if (key === 'Home' || key === 'End') {
      event.preventDefault();
      goTo(key === 'Home' ? 0 : total - 1);
    } else if (key.toLowerCase() === 'i' || key.toLowerCase() === 's') {
      event.preventDefault();
      openDrawer(key.toLowerCase() === 'i' ? indexPanel : sourcesPanel);
    }
  });

  /* 只识别空白与正文区的单指横滑，不接管图片、图形和原生控件。 */
  const touchExclusions = 'img, picture, figure, svg, canvas, [data-no-swipe]';
  let touchStart = null;
  function ignoreTouch(target) {
    return isNativeTarget(target) || (target instanceof Element && !!target.closest(touchExclusions));
  }
  deck.addEventListener('touchstart', event => {
    touchStart = null;
    if (openPanel || event.touches.length !== 1 || ignoreTouch(event.target)) return;
    const touch = event.touches[0];
    touchStart = { id: touch.identifier, x: touch.clientX, y: touch.clientY };
  }, { passive: true });
  deck.addEventListener('touchend', event => {
    const start = touchStart;
    touchStart = null;
    if (!start || openPanel || event.touches.length || ignoreTouch(event.target)) return;
    const touch = Array.from(event.changedTouches).find(item => item.identifier === start.id);
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
  }, { passive: true });
  deck.addEventListener('touchcancel', () => { touchStart = null; }, { passive: true });

  const oldHashes = new Map(Object.entries({
    w02: 'p04', x06: 'p04', g05: 'p06', w03: 'p07', w05: 'p07', w06: 'p07',
    s01: 'p02', p09: 'p02', w17: 'p12', w18: 'p12', s03: 'p12', s02: 's04',
    w09: 'p10', w07: 'p10', w08: 'p18', w15: 'p18', w11: 'p18',
    s05: 'p20', w12: 'p20', s06: 'p21', w16: 'p21', w14: 'w10', w19: 'p24'
  }));
  function fromHash() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); }
    catch (e) { return 0; }
    id = oldHashes.get(id) || id;
    if (poster && (!id || id === poster.id)) return -1;
    const index = data.findIndex(d => d.id === id);
    return index < 0 ? 0 : index;
  }
  window.addEventListener('hashchange', () => {
    const hadDrawer = !!openPanel;
    closeDrawers(false);
    goTo(fromHash());
    if (hadDrawer) (current === -1 ? poster : slides[current]).focus({ preventScroll: true });
  });

  /* ---------- 复制：只在 API 或备用复制明确成功后提示成功 ---------- */
  const copyStates = new WeakMap();
  function fallbackCopy(text) {
    const focused = document.activeElement;
    const selection = window.getSelection();
    const ranges = selection ? Array.from({ length: selection.rangeCount }, (_, index) => selection.getRangeAt(index).cloneRange()) : [];
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.readOnly = true;
    textarea.tabIndex = -1;
    textarea.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;';
    document.body.appendChild(textarea);
    try {
      textarea.focus({ preventScroll: true });
      textarea.select();
      return document.execCommand('copy') === true;
    } catch (e) {
      return false;
    } finally {
      textarea.remove();
      if (focused && focused.isConnected && !focused.closest('[inert]')) focused.focus({ preventScroll: true });
      if (selection) {
        selection.removeAllRanges();
        ranges.forEach(range => selection.addRange(range));
      }
    }
  }
  async function copyText(text, button) {
    let state = copyStates.get(button);
    if (!state) { state = { label: button.textContent, pending: false, timer: null }; copyStates.set(button, state); }
    if (state.pending) return;
    state.pending = true;
    clearTimeout(state.timer);
    button.textContent = '正在复制';
    button.setAttribute('aria-busy', 'true');
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        try { await navigator.clipboard.writeText(text); copied = true; }
        catch (e) { copied = fallbackCopy(text); }
      } else copied = fallbackCopy(text);
    } finally {
      state.pending = false;
      button.removeAttribute('aria-busy');
      button.textContent = copied ? '已复制' : '复制失败，请手动选择复制';
      state.timer = setTimeout(() => { button.textContent = state.label; }, copied ? 1800 : 4000);
    }
  }
  $$('.copy-btn').forEach(button => {
    button.setAttribute('aria-live', 'polite');
    button.addEventListener('click', () => {
      const target = document.getElementById(button.dataset.copy);
      if (target) copyText(target.textContent.trim(), button);
      else {
        console.error('[deck] 未找到复制内容', button.dataset.copy);
        button.textContent = '未找到复制内容';
      }
    });
  });

  /* ---------- three.js：静态线框，仅在显示或布局改变时渲染 ---------- */
  function initHero() {
    const holder = $('#hero3d');
    if (!holder) return;
    holder.setAttribute('aria-hidden', 'true');
    if (typeof THREE === 'undefined') { holder.classList.add('is-fallback'); return; }
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch (e) { holder.classList.add('is-fallback'); return; }
    renderer.setClearColor(0x000000, 0);
    holder.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    const group = new THREE.Group();
    group.rotation.set(0.12, 0.28, -0.08);
    scene.add(group);
    const outer = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(2.45, 1)),
      new THREE.LineBasicMaterial({ color: 0x5e6ad2, transparent: true, opacity: 0.55 })
    );
    outer.rotation.set(0.12, 0.35, 0);
    group.add(outer);
    const inner = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.55, 0)),
      new THREE.LineBasicMaterial({ color: 0x1d1d1f, transparent: true, opacity: 0.2 })
    );
    inner.rotation.set(-0.14, -0.25, 0.18);
    group.add(inner);
    const points = [];
    for (let i = 0; i <= 160; i++) {
      const angle = (i / 160) * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(angle) * 3.35, Math.sin(angle) * 3.35, 0));
    }
    const ring = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({ color: 0x0066cc, transparent: true, opacity: 0.28 })
    );
    ring.rotation.set(Math.PI / 2.6, 0.25, 0.15);
    group.add(ring);
    const ring2 = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(points.map(point => point.clone().multiplyScalar(0.86))),
      new THREE.LineBasicMaterial({ color: 0x1d1d1f, transparent: true, opacity: 0.12 })
    );
    ring2.rotation.set(Math.PI / 2.1, -0.3, 0.5);
    group.add(ring2);

    let renderedWidth = 0, renderedHeight = 0, renderedRatio = 0;
    function render(force = false) {
      const width = holder.clientWidth;
      const height = holder.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (current !== 0 || !width || !height) return;
      if (force !== true && width === renderedWidth && height === renderedHeight && ratio === renderedRatio) return;
      renderedWidth = width;
      renderedHeight = height;
      renderedRatio = ratio;
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.set(0, 0, 11 / Math.min(camera.aspect, 1));
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    }
    hero = { render };
    window.addEventListener('resize', render, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(render).observe(holder);
    if (document.fonts) {
      document.fonts.ready.then(() => render(true));
      document.fonts.addEventListener('loadingdone', () => render(true));
    }
    render();
  }

  goTo(fromHash());
  initHero();
  console.info('[deck] 就绪：26正文 / 3段。');
})();
