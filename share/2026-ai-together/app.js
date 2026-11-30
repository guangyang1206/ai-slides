(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const byId = (id) => document.getElementById(id);
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  async function start() {
    const root = $('.reveal');
    const slides = $$('.reveal > .slides > section.slide');
    if (!root || !slides.length) return;

    const suppliedMeta = Array.isArray(window.DECK_META) ? window.DECK_META : [];
    const meta = slides.map((slide, index) => {
      const supplied = suppliedMeta.find((item) => item.id === slide.id) || suppliedMeta[index] || {};
      return {
        id: slide.id || `s${String(index + 1).padStart(2, '0')}`,
        chapter: slide.dataset.ch || supplied.chapter || '认识 AI',
        title: slide.dataset.title || supplied.title || $('h1,h2', slide)?.textContent?.trim() || `第 ${index + 1} 页`,
        notes: supplied.notes || $('aside.notes', slide)?.textContent?.trim() || '本页暂无讲者备注。',
      };
    });
    slides.forEach((slide, index) => { if (!slide.id) slide.id = meta[index].id; });

    const mobileQuery = window.matchMedia('(max-width: 760px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let deck = null;
    let deckReady = false;
    let reading = mobileQuery.matches || document.body.classList.contains('reading');
    let readingChosen = false;
    let reducedMotion = motionQuery.matches;
    let motionChosen = false;
    let current = indexFromHash() ?? 0;
    let toastTimer = null;
    let scrollFrame = null;
    const dialogOpeners = new WeakMap();

    function indexFromHash() {
      let hash;
      try { hash = decodeURIComponent(window.location.hash.replace(/^#\/?/, '')); }
      catch { return null; }
      if (!hash) return null;
      const index = meta.findIndex((item) => item.id === hash);
      if (index >= 0) return index;
      const numeric = hash.match(/^(\d+)(?:\/\d+)?$/);
      return numeric ? clamp(Number(numeric[1]), 0, slides.length - 1) : null;
    }

    function toast(message) {
      const node = byId('toast');
      if (!node) return;
      window.clearTimeout(toastTimer);
      node.textContent = message;
      node.classList.add('is-visible');
      toastTimer = window.setTimeout(() => node.classList.remove('is-visible'), 4000);
    }

    function syncHash() {
      const hash = `#/${encodeURIComponent(meta[current].id)}`;
      if (window.location.hash === hash) return;
      try { window.history.replaceState(window.history.state, '', hash); }
      catch { /* 某些本地文件预览器不允许改写历史记录，导航仍可使用。 */ }
    }

    function pauseSlide(index) {
      const slide = slides[index];
      if (!slide) return;
      $$('video,audio', slide).forEach((media) => media.pause());
      if (typeof slide.getAnimations === 'function') {
        slide.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
      }
    }

    function makeAllReadable() {
      slides.forEach((slide) => {
        slide.removeAttribute('aria-hidden');
        slide.removeAttribute('inert');
        slide.removeAttribute('hidden');
      });
    }

    function updateCurrent(index, replaceHash = false) {
      const next = clamp(Number(index) || 0, 0, slides.length - 1);
      if (current !== next) pauseSlide(current);
      current = next;
      if (byId('chapter-label')) byId('chapter-label').textContent = meta[current].chapter;
      if (byId('page-current')) byId('page-current').textContent = String(current + 1);
      if (byId('page-total')) byId('page-total').textContent = String(slides.length);
      if (byId('btn-prev')) byId('btn-prev').disabled = current === 0;
      if (byId('btn-next')) byId('btn-next').disabled = current === slides.length - 1;
      const progress = byId('progress-fill');
      if (progress) {
        progress.style.width = `${((current + 1) / slides.length) * 100}%`;
        progress.setAttribute('aria-valuenow', String(current + 1));
        progress.setAttribute('aria-valuemin', '1');
        progress.setAttribute('aria-valuemax', String(slides.length));
        progress.setAttribute('aria-label', `第 ${current + 1} 页，共 ${slides.length} 页`);
        progress.setAttribute('role', 'progressbar');
      }
      $$('.menu-item').forEach((button) => {
        if (Number(button.dataset.slideIndex) === current) button.setAttribute('aria-current', 'page');
        else button.removeAttribute('aria-current');
      });
      document.body.dataset.currentPage = meta[current].id;
      if (byId('notes-dialog')?.open) renderNotes();
      if (replaceHash) syncHash();
    }

    function jumpTo(index, smooth = true) {
      const next = clamp(Number(index) || 0, 0, slides.length - 1);
      updateCurrent(next, reading || !deckReady);
      if (reading) {
        slides[next].scrollIntoView({ behavior: smooth && !reducedMotion ? 'smooth' : 'instant', block: 'start' });
      } else if (deckReady) {
        deck.slide(next, 0);
      }
    }

    function followScroll() {
      scrollFrame = null;
      if (!reading) return;
      const topbar = $('.deck-top')?.getBoundingClientRect().height || 56;
      const threshold = topbar + Math.min(180, window.innerHeight * .24);
      let index = 0;
      for (let i = 0; i < slides.length; i += 1) {
        if (slides[i].getBoundingClientRect().top <= threshold) index = i;
        else break;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) index = slides.length - 1;
      if (index !== current) updateCurrent(index, true);
    }

    function onScroll() {
      if (reading && scrollFrame === null) scrollFrame = window.requestAnimationFrame(followScroll);
    }

    function setReading(value, reposition = true) {
      reading = Boolean(value);
      document.body.classList.toggle('reading', reading);
      const button = byId('btn-reading');
      if (button) {
        button.setAttribute('aria-pressed', String(reading));
        button.setAttribute('aria-label', reading ? '切换为演示模式' : '切换为阅读模式');
        button.title = reading ? '切换为演示模式' : '切换为阅读模式';
      }
      if (deckReady) {
        deck.configure({ keyboard: false, touch: false, disableLayout: reading });
        if (!reading) {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          slides.forEach((slide, index) => slide.setAttribute('aria-hidden', String(index !== current)));
          deck.slide(current, 0);
          deck.layout();
        }
      }
      if (reading) {
        makeAllReadable();
        if (reposition) window.requestAnimationFrame(() => jumpTo(current, false));
      }
    }

    function setMotion(value) {
      reducedMotion = Boolean(value);
      document.body.classList.toggle('reduce-motion', reducedMotion);
      document.body.classList.toggle('motion-enabled', !reducedMotion);
      const button = byId('btn-motion');
      if (button) {
        button.setAttribute('aria-pressed', String(reducedMotion));
        button.setAttribute('aria-label', reducedMotion ? '已减少动效，点击启用动效' : '点击减少动效');
        button.title = reducedMotion ? '启用动效' : '减少动效';
        const label = $('[data-motion-label]', button);
        if (label) label.textContent = reducedMotion ? '动效关闭' : '动效开启';
      }
      if (reducedMotion) slides.forEach((_, index) => pauseSlide(index));
      if (deckReady) deck.configure({ transition: reducedMotion ? 'none' : 'fade', backgroundTransition: 'none' });
    }

    function renderMenu() {
      const container = byId('menu-content');
      if (!container) return;
      container.replaceChildren();
      const chapters = [...new Set(meta.map((item) => item.chapter))];
      chapters.forEach((chapter, chapterIndex) => {
        const group = document.createElement('section');
        const heading = document.createElement('h3');
        heading.textContent = `${String(chapterIndex + 1).padStart(2, '0')} / ${chapter}`;
        const list = document.createElement('div');
        list.className = 'menu-list';
        meta.forEach((item, index) => {
          if (item.chapter !== chapter) return;
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'menu-item';
          button.dataset.slideIndex = String(index);
          const number = document.createElement('span');
          number.className = 'menu-number';
          number.textContent = String(index + 1).padStart(2, '0');
          const title = document.createElement('span');
          title.textContent = item.title;
          button.append(number, title);
          button.addEventListener('click', () => {
            closeDialog(byId('menu-dialog'));
            jumpTo(index);
          });
          list.append(button);
        });
        group.append(heading, list);
        container.append(group);
      });
    }

    function renderNotes() {
      const container = byId('notes-content');
      if (!container) return;
      const title = document.createElement('strong');
      title.className = 'notes-title';
      title.textContent = `${String(current + 1).padStart(2, '0')} · ${meta[current].title}`;
      const text = document.createElement('div');
      text.textContent = Array.isArray(meta[current].notes) ? meta[current].notes.join('\n\n') : String(meta[current].notes);
      container.replaceChildren(title, text);
    }

    function closeDialog(dialog) {
      if (dialog?.open) dialog.close();
    }

    function openDialog(dialog, opener) {
      if (!dialog) return;
      if (dialog.open) { closeDialog(dialog); return; }
      $$('dialog[open]').forEach(closeDialog);
      dialogOpeners.set(dialog, opener || document.activeElement);
      if (dialog.id === 'notes-dialog') renderNotes();
      if (typeof dialog.showModal !== 'function') {
        toast('当前浏览器不支持弹窗，请使用较新的浏览器。');
        return;
      }
      dialog.showModal();
      const focusTarget = $('[aria-current="page"]', dialog) || $('[data-close]', dialog) || $('button', dialog);
      focusTarget?.focus({ preventScroll: true });
    }

    async function toggleFullscreen() {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
        else toast('当前环境不支持全屏，可使用浏览器的全屏功能。');
      } catch {
        toast('全屏未能开启，可使用浏览器的全屏功能。');
      }
    }

    function restoreFocus(dialog) {
      const opener = dialogOpeners.get(dialog);
      if (opener?.isConnected && typeof opener.focus === 'function') opener.focus({ preventScroll: true });
    }

    function setupNavigation() {
      renderMenu();
      byId('btn-prev')?.addEventListener('click', () => jumpTo(current - 1));
      byId('btn-next')?.addEventListener('click', () => jumpTo(current + 1));
      byId('btn-menu')?.addEventListener('click', (event) => openDialog(byId('menu-dialog'), event.currentTarget));
      byId('btn-notes')?.addEventListener('click', (event) => openDialog(byId('notes-dialog'), event.currentTarget));
      byId('btn-reading')?.addEventListener('click', () => {
        readingChosen = true;
        setReading(!reading);
      });
      byId('btn-motion')?.addEventListener('click', () => {
        motionChosen = true;
        setMotion(!reducedMotion);
      });
      byId('btn-fullscreen')?.addEventListener('click', toggleFullscreen);
      byId('btn-print')?.addEventListener('click', () => window.print());
      $$('dialog').forEach((dialog) => {
        $$('[data-close]', dialog).forEach((button) => button.addEventListener('click', () => closeDialog(dialog)));
        dialog.addEventListener('close', () => restoreFocus(dialog));
        dialog.addEventListener('click', (event) => {
          if (event.target !== dialog) return;
          const box = dialog.getBoundingClientRect();
          if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeDialog(dialog);
        });
      });
      document.addEventListener('fullscreenchange', () => {
        const button = byId('btn-fullscreen');
        if (!button) return;
        button.setAttribute('aria-pressed', String(Boolean(document.fullscreenElement)));
        button.setAttribute('aria-label', document.fullscreenElement ? '退出全屏' : '进入全屏');
        if (deckReady && !reading) deck.layout();
      });
      document.addEventListener('keydown', (event) => {
        if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
        const open = $('dialog[open]');
        if (event.key === 'Escape' && open) {
          event.preventDefault();
          closeDialog(open);
          return;
        }
        if (open || event.target?.closest?.('input,select,textarea,button,dialog,a,[contenteditable]:not([contenteditable="false"]),[role="button"],[role="slider"],[role="textbox"],[role="region"][tabindex]')) return;
        const key = event.key.toLowerCase();
        if (key === 'i') { event.preventDefault(); openDialog(byId('menu-dialog'), document.activeElement); }
        else if (key === 'n') { event.preventDefault(); openDialog(byId('notes-dialog'), document.activeElement); }
        else if (key === 'f') { event.preventDefault(); toggleFullscreen(); }
        else if (!reading) {
          if (['arrowright', 'arrowdown', 'pagedown', ' '].includes(key)) {
            event.preventDefault();
            jumpTo(current + (event.shiftKey && key === ' ' ? -1 : 1));
          } else if (['arrowleft', 'arrowup', 'pageup'].includes(key)) {
            event.preventDefault();
            jumpTo(current - 1);
          } else if (key === 'home') { event.preventDefault(); jumpTo(0); }
          else if (key === 'end') { event.preventDefault(); jumpTo(slides.length - 1); }
        }
      });
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      window.addEventListener('hashchange', () => {
        if (!reading) return;
        const index = indexFromHash();
        if (index !== null) jumpTo(index, false);
      });
      const mediaListen = (query, handler) => {
        if (query.addEventListener) query.addEventListener('change', handler);
        else query.addListener(handler);
      };
      mediaListen(mobileQuery, (event) => { if (!readingChosen) setReading(event.matches); });
      mediaListen(motionQuery, (event) => { if (!motionChosen) setMotion(event.matches); });
      $$('a[href]').forEach((link) => {
        let url;
        try { url = new URL(link.getAttribute('href'), window.location.href); } catch { return; }
        if (!['http:', 'https:'].includes(url.protocol)) return;
        if (url.origin !== window.location.origin || link.target === '_blank') {
          link.target = '_blank';
          link.relList.add('noopener', 'noreferrer');
        }
      });
    }

    function setupTokens() {
      const output = byId('token-output');
      const next = byId('token-next');
      if (!output || !next) return;
      const contexts = {
        boundary: { prefix: '公开原文｜发布边界', pieces: ['自动化', '止于', '草稿箱，', '正式发布', '由人在后台', '人工确认。'] },
        method: { prefix: '公开原文｜方法沉淀', pieces: ['结构', '固定，', '时机', '固定。'] },
      };
      let position = 0;
      let context = contexts[byId('token-context')?.value] || contexts.boundary;
      output.setAttribute('aria-live', 'polite');
      output.setAttribute('aria-atomic', 'true');
      function updateCounter() {
        next.disabled = position >= context.pieces.length;
        if (byId('token-count')) byId('token-count').textContent = `${position} / ${context.pieces.length}`;
      }
      function reset() {
        position = 0;
        context = contexts[byId('token-context')?.value] || contexts.boundary;
        output.replaceChildren();
        if (byId('token-prefix')) byId('token-prefix').textContent = context.prefix;
        updateCounter();
      }
      next.addEventListener('click', () => {
        if (position >= context.pieces.length) return;
        $$('.is-new', output).forEach((node) => node.classList.remove('is-new'));
        const piece = document.createElement('span');
        piece.className = 'token-piece is-new';
        piece.textContent = context.pieces[position];
        output.append(piece);
        position += 1;
        updateCounter();
      });
      byId('token-reset')?.addEventListener('click', reset);
      byId('token-context')?.addEventListener('change', reset);
      reset();
    }

    function makeButtonLike(node, action) {
      if (node.tagName.toLowerCase() !== 'button') {
        node.setAttribute('role', 'button');
        node.setAttribute('tabindex', '0');
        node.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            event.stopPropagation();
            action();
          }
        });
      } else node.setAttribute('type', 'button');
      node.addEventListener('click', action);
    }

    function setupAgent() {
      const steps = $$('.agent-step[data-stage]');
      const explanation = byId('agent-explain');
      if (!steps.length || !explanation) return;
      const stages = {
        goal: '明确目标：先说清楚要完成什么、交付什么，以及不能越过的边界。',
        plan: '拆解任务：把目标分成可检查的小步骤，列出需要的材料、工具与确认点。',
        read: '读取材料：只读取已获授权的资料，并保留来源；材料缺失时先询问，不自行补造。',
        collect: '收集材料：只使用已授权的资料和工具，区分已知信息、待确认信息与建议。',
        retrieve: '查找依据：在已授权的材料中寻找证据，保留出处，找不到时明确说明。',
        tool: '调用工具：在限定权限内执行可追踪的步骤。发消息、提交或覆盖文件前，应先请人确认。',
        act: '执行步骤：在限定权限内调用工具，先预览结果；涉及外发、删除或提交时停下来等人确认。',
        execute: '执行步骤：按计划处理材料并形成草稿。演示中的点击不会调用外部工具或执行真实操作。',
        check: '核对结果：检查数量、预算、时间和责任分工；发现矛盾就回到材料复核，而不是继续猜测。',
        review: '人工核验：核对原始材料和来源，检查事实、数字、措辞与权限；不能把流畅等同于正确。',
        confirm: '人工确认：由有权限的人审核交付物，决定是否外发、提交或使用，并保留修改记录。',
        deliver: '确认交付：提供可检查的草稿、来源与待确认项，重要事项经过人工审核后再使用。',
      };
      const fallback = ['感知：明确目标、原始材料与使用边界，确认已有信息及缺失材料。','判断：对照目标检查材料与来源，区分有依据的内容和仍需核实的信息。','规划：按目标组织材料，安排来源核对与人工审核，再形成草稿。','行动：在授权范围内处理材料并准备草稿；本页按钮仅展示流程归纳，不执行真实操作。','检查：对照原始材料、来源与交付要求核验草稿，发现缺项或矛盾时回到来源并请人确认。'];
      function activate(step) {
        steps.forEach((node) => {
          node.classList.toggle('active', node === step);
          node.setAttribute('aria-pressed', String(node === step));
        });
        const configured = window.AGENT_STAGE_TEXT?.[step.dataset.stage];
        explanation.textContent = String(step.dataset.explain || configured || stages[step.dataset.stage] || fallback[steps.indexOf(step) % fallback.length]);
      }
      explanation.setAttribute('aria-live', 'polite');
      steps.forEach((step) => makeButtonLike(step, () => activate(step)));
      activate(steps.find((step) => step.classList.contains('active')) || steps[0]);
    }

    function selectText(target) {
      if (!target) return;
      target.scrollIntoView({ behavior: 'instant', block: 'nearest' });
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
        target.focus({ preventScroll: true });
        target.select();
      } else {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(target);
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
    }

    async function copyText(target) {
      if (!target) { toast('未找到要复制的内容。'); return; }
      const text = target.textContent?.trim() || '';
      if (!text) { toast('当前没有可复制的内容。'); return; }
      let copied = false;
      if (navigator.clipboard?.writeText) {
        try { await navigator.clipboard.writeText(text); copied = true; } catch { /* 继续尝试浏览器本地复制。 */ }
      }
      if (!copied && typeof document.execCommand === 'function') {
        const priorFocus = document.activeElement;
        const input = document.createElement('textarea');
        input.value = text;
        input.setAttribute('readonly', '');
        input.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;font-size:16px;';
        document.body.append(input);
        input.select();
        try { copied = document.execCommand('copy') === true; } catch { copied = false; }
        input.remove();
        if (priorFocus?.isConnected && typeof priorFocus.focus === 'function') priorFocus.focus({ preventScroll: true });
      }
      if (copied) toast('已复制到剪贴板。');
      else {
        selectText(target);
        toast('自动复制不可用，请手动选择并复制文本（Command+C / Ctrl+C 或长按复制）。');
      }
    }

    function setupPrompt() {
      const toggles = $$('.prompt-toggle[type="checkbox"][data-part]');
      const preview = byId('prompt-preview');
      if (preview && toggles.length) {
        preview.setAttribute('aria-live', 'polite');
        function update() {
          const parts = window.PROMPT_PARTS || {};
          const text = [];
          toggles.forEach((toggle) => {
            toggle.closest('.six-cell')?.classList.toggle('is-active', toggle.checked);
            if (toggle.checked && typeof parts[toggle.dataset.part] === 'string') text.push(parts[toggle.dataset.part]);
          });
          preview.textContent = text.join('\n\n');
          if (byId('copy-prompt')) byId('copy-prompt').disabled = text.length === 0;
        }
        toggles.forEach((toggle) => toggle.addEventListener('change', update));
        update();
      }
      byId('copy-prompt')?.addEventListener('click', () => copyText(preview));
      $$('[data-copy-target]').forEach((button) => {
        if (button.id === 'copy-prompt') return;
        button.addEventListener('click', () => {
          const selector = button.dataset.copyTarget || '';
          let target = byId(selector.replace(/^#/, ''));
          if (!target && selector) {
            try { target = $(selector); } catch { target = null; }
          }
          copyText(target);
        });
      });
    }

    function setupEvidence() {
      const tabs = $$('.evidence-tab[data-evidence]');
      const panels = $$('[data-evidence-panel]');
      function activate(tab) {
        tabs.forEach((node) => {
          const selected = node === tab;
          node.classList.toggle('active', selected);
          node.setAttribute('aria-pressed', String(selected));
          if (node.getAttribute('role') === 'tab') node.setAttribute('aria-selected', String(selected));
        });
        panels.forEach((panel) => {
          const selected = panel.dataset.evidencePanel === tab.dataset.evidence;
          panel.hidden = !selected;
          panel.setAttribute('aria-hidden', String(!selected));
        });
      }
      tabs.forEach((tab) => makeButtonLike(tab, () => activate(tab)));
      if (tabs.length) activate(tabs.find((tab) => tab.classList.contains('active')) || tabs[0]);
      $$('.reveal-evidence').forEach((button, index) => {
        const panel = button.closest('[data-evidence-panel]') || button.closest('.slide-content');
        const answer = panel ? $('.hidden-answer', panel) : null;
        if (!answer) return;
        if (!answer.id) answer.id = `evidence-answer-${index + 1}`;
        answer.hidden = true;
        answer.classList.remove('is-revealed');
        button.setAttribute('aria-controls', answer.id);
        button.setAttribute('aria-expanded', 'false');
        button.addEventListener('click', () => {
          const reveal = answer.hidden;
          answer.hidden = !reveal;
          answer.classList.toggle('is-revealed', reveal);
          button.setAttribute('aria-expanded', String(reveal));
        });
      });
    }

    function setupCostStages() {
      const buttons = $$('.cost-stage[data-cost]');
      const detail = byId('cost-detail');
      if (!buttons.length || !detail) return;
      const stages = {
        prepare: '准备｜明确用途，选择来源并保留证据。',
        draft: '生成｜按用途排版、准备草稿，但不自动发布。',
        review: '核验｜回到一手来源核对，并在实际发布平台预览。',
        rework: '返工｜公开记录包括编辑器导致比例失真，以及文本受附加属性污染后恢复干净版本。',
      };
      function activate(button) {
        buttons.forEach((node) => {
          node.classList.toggle('active', node === button);
          node.setAttribute('aria-pressed', String(node === button));
        });
        detail.textContent = stages[button.dataset.cost] || stages.prepare;
      }
      detail.setAttribute('aria-live', 'polite');
      detail.setAttribute('aria-atomic', 'true');
      buttons.forEach((button) => makeButtonLike(button, () => activate(button)));
      activate(buttons.find((button) => button.dataset.cost === 'prepare') || buttons[0]);
    }

    function setupRisks() {
      const buttons = $$('.risk-choice[data-risk]');
      const result = byId('risk-result');
      if (!buttons.length || !result) return;
      const measures = {
        draft: '生成草稿｜先限定范围，再检查内容\n使用已授权、必要且尽量去标识的信息；把产物标为草稿，保留来源与待确认项。由人核对后决定是否采用。',
        send: '对外发送｜先预览，必须人工确认\n核对收件人、附件、事实、措辞和权限；只提供待发送版本。发送、提交或发布前，由有权限的人明确确认，并保留记录。',
        sensitive: '敏感材料｜不直接上传，先查组织规则\n先识别个人信息、内部资料和保密内容。优先脱敏、最小化输入；仅使用组织批准的环境，不确定时暂停并咨询负责人。',
      };
      function activate(button) {
        buttons.forEach((node) => {
          node.classList.toggle('active', node === button);
          node.setAttribute('aria-pressed', String(node === button));
        });
        result.textContent = measures[button.dataset.risk] || measures.draft;
      }
      result.setAttribute('aria-live', 'polite');
      buttons.forEach((button) => makeButtonLike(button, () => activate(button)));
      activate(buttons.find((button) => button.classList.contains('active')) || buttons[0]);
    }

    function setupFacts() {
      const buttons = $$('.fact-filter[data-fact]');
      const items = $$('[data-kind="known"],[data-kind="unknown"],[data-kind="suggestion"]');
      if (!buttons.length) return;
      function activate(button) {
        const kind = button?.dataset.fact || 'all';
        buttons.forEach((node) => {
          const active = node === button;
          node.setAttribute('aria-pressed', String(active));
          node.classList.toggle('active', active);
        });
        items.forEach((item) => {
          const match = kind === 'all' || item.dataset.kind === kind;
          item.classList.toggle('is-dimmed', !match);
          item.classList.toggle('is-highlighted', kind !== 'all' && match);
        });
      }
      buttons.forEach((button) => makeButtonLike(button, () => activate(button)));
      activate(buttons.find((button) => button.dataset.fact === 'all') || buttons.find((button) => button.classList.contains('active')) || buttons[0]);
    }

    setupNavigation();
    setMotion(reducedMotion);
    setReading(reading, false);
    setupTokens();
    setupAgent();
    setupPrompt();
    setupEvidence();
    setupCostStages();
    setupRisks();
    setupFacts();
    if (window.lucide?.createIcons) window.lucide.createIcons();
    updateCurrent(current);

    if (window.Reveal) {
      const options = {
        width: 1600, height: 900, margin: 0, center: false,
        controls: false, progress: false, hash: true,
        transition: reducedMotion ? 'none' : 'fade', transitionSpeed: 'fast',
        backgroundTransition: 'none', keyboard: false, touch: false,
        overview: false, help: false, pause: false,
        autoSlide: 0, autoPlayMedia: false,
        postMessage: false, postMessageEvents: false,
        embedded: true, view: 'slide', scrollActivationWidth: null,
        disableLayout: reading, minScale: .1, maxScale: 2,
      };
      try {
        deck = typeof window.Reveal === 'function' ? new window.Reveal(root, options) : window.Reveal;
        deck.on('slidechanged', (event) => {
          if (reading) makeAllReadable();
          else updateCurrent(event.indexh);
        });
        await deck.initialize(options);
        deckReady = true;
        setReading(reading, false);
        jumpTo(current, false);
      } catch {
        deckReady = false;
        setReading(true);
        toast('演示组件未能启动，已切换为可滚动阅读模式。');
      }
    } else {
      setReading(true);
      toast('演示组件未加载，已切换为可滚动阅读模式。');
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) slides.forEach((_, index) => pauseSlide(index));
    });
    window.addEventListener('beforeprint', makeAllReadable);
    window.addEventListener('afterprint', () => {
      if (!reading && deckReady) {
        slides.forEach((slide, index) => slide.setAttribute('aria-hidden', String(index !== current)));
        deck.layout();
      }
    });
    window.DECK_APP = {
      jumpTo,
      setReading(value) { readingChosen = true; setReading(value); },
      getState: () => ({ current, total: slides.length, reading, reducedMotion, costReady: Boolean($('.cost-stage[data-cost]') && byId('cost-detail')) }),
    };
  }

  const boot = () => start().catch((error) => {
    document.body.classList.add('reading');
    console.error('网页演示初始化失败，已保留静态阅读内容。', error);
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
