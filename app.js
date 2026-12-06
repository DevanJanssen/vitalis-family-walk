(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SCENES = window.SCENES, AIDS = window.AIDS, NEEDS = window.NEEDS;
  const aidById = Object.fromEntries(AIDS.map((a) => [a.id, a]));
  const sceneById = Object.fromEntries(SCENES.map((s) => [s.id, s]));

  const ICON = {
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pill: '<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="M9.5 8.5l5 7"/>',
    sock: '<path d="M8 3h7v8l3 4a3 3 0 0 1-4 4l-6-5z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
    heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
    moon: '<path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
  };
  const ic = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;

  // ---------- state ----------
  const state = {
    needs: new Set(),
    saved: new Set(JSON.parse(localStorage.getItem('vw-saved') || '[]')),
    seen: new Set(),
    panels: [], x: 0, maxX: 0, current: -1, lastScroll: 0, walkTimer: null,
  };
  const persist = () => localStorage.setItem('vw-saved', JSON.stringify([...state.saved]));

  // ---------- build the track ----------
  const track = $('#track');

  const introHTML = `
    <section class="panel intro" data-kind="intro" aria-label="Start">
      <div class="intro-inner">
        <p class="eyebrow">${ic('spark').replace('<svg', '<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4"')} For family of Vitalis residents</p>
        <h1>Walk through <em>her day</em>, find what makes it easier.</h1>
        <p class="lead">Follow her from getting up to going to bed. In every room you see which Vitalis innovations can help, what they do, and how to try one together with her.</p>
        <p class="needs-label" id="needs-label">What is hard for her right now? <span style="font-weight:500;color:var(--grey)">(optional, pick any)</span></p>
        <div class="needs" role="group" aria-labelledby="needs-label">
          ${NEEDS.map((n) => `<button class="need" type="button" aria-pressed="false" data-need="${n.id}"><span class="ic">${ic(n.icon)}</span>${n.label}</button>`).join('')}
        </div>
        <div class="intro-actions">
          <button class="btn primary" type="button" id="start-walk">Start the walk ${ic('arrow')}</button>
          <p class="filter-note" id="filter-note">Or scroll down. You can open any aid along the way.</p>
        </div>
        <div class="trust">
          <span>${ic('check')} Suggestions, not medical advice</span>
          <span>${ic('check')} No account needed</span>
          <span>${ic('check')} She keeps the final say</span>
        </div>
      </div>
      <div class="intro-art" aria-hidden="true">${window.renderWalkers()}</div>
    </section>`;

  const sceneHTML = (sc, i) => {
    const aids = AIDS.filter((a) => a.scene === sc.id);
    return `
    <section class="panel scene ${sc.id === 'night' ? 'night' : ''}" data-kind="scene" data-scene="${sc.id}" aria-label="${sc.time}, ${sc.title}">
      <div class="stage">
        ${window.renderScene(sc)}
        ${aids.map((a) => `
          <button class="hotspot" type="button" data-aid="${a.id}" style="left:${a.x}%;top:${a.y}%"
            aria-label="${a.name}: ${a.short} Open details">
            <span class="dot"></span><span class="tag">${a.name}<span class="seen-mark" aria-hidden="true">✓</span></span>
          </button>`).join('')}
      </div>
      <div class="fg" data-depth="0.35">${window.renderForeground(sc)}</div>
      <div class="caption">
        <span class="time"><i></i>${sc.time} · ${sc.room}</span>
        <h2>${sc.title}</h2>
        <p>${sc.caption}</p>
        <p class="found">${ic('spark').replace('<svg', '<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4"')} ${aids.length} ${aids.length === 1 ? 'aid' : 'aids'} in this room. Tap a dot.</p>
      </div>
    </section>`;
  };

  const outroHTML = `
    <section class="panel outro" data-kind="outro" aria-label="End of the walk">
      <div class="outro-inner">
        <div>
          <p class="eyebrow">End of the walk</p>
          <h2>What could help her?</h2>
          <p class="lead">Save the aids that might fit, then ask the Vitalis innovation team to try one together. They check if it suits her, and she decides.</p>
          <div class="actions">
            <button class="btn yellow" type="button" data-jump="1">Walk again ${ic('back')}</button>
            <button class="btn outline" type="button" data-open-list style="border-color:#fff;background:transparent;color:#fff">All aids as a list</button>
          </div>
        </div>
        <div>
          <div class="card" id="outro-shortlist"></div>
          <div class="card human">
            <h3>${ic('chat').replace('<svg', '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"')} Rather talk to someone?</h3>
            <p>Not sure what fits, or worried about something medical? The innovation team thinks along with you. No question is too small.</p>
            <button class="btn teal" type="button" data-ask-team>Ask the innovation team ${ic('arrow')}</button>
          </div>
        </div>
      </div>
    </section>`;

  track.innerHTML = introHTML + SCENES.map(sceneHTML).join('') + outroHTML;
  $('#walkers').innerHTML = window.renderWalkers();

  // timeline
  $('#tl-stops').innerHTML = SCENES.map((sc, i) => `
    <li><button class="tl-stop" type="button" data-jump="${i + 1}" aria-label="${sc.time}, ${sc.title}">
      <span class="pip"></span><b>${sc.time}</b><span class="lab">${sc.title}</span><span class="hits" data-hits="${sc.id}"></span>
    </button></li>`).join('');

  // ---------- layout ----------
  const walk = $('#walk');
  function layout() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const sceneW = Math.max(vw, Math.round(vh * 16 / 9));
    const stageH = Math.round(sceneW * 9 / 16);
    state.panels = $$('.panel', track).map((el) => {
      const w = el.dataset.kind === 'scene' ? sceneW : vw;
      el.style.width = w + 'px';
      const stage = $('.stage', el);
      if (stage) { stage.style.height = stageH + 'px'; stage.style.top = 'auto'; stage.style.bottom = '0'; }
      return { el, w };
    });
    let left = 0;
    state.panels.forEach((p) => { p.left = left; left += p.w; });
    const total = left;
    track.style.width = total + 'px';
    state.maxX = total - vw;
    walk.style.height = (state.maxX + vh) + 'px';
    onScroll();
  }

  // ---------- scroll → horizontal walk ----------
  const walkers = $('#walkers');
  const fill = $('#tl-fill');
  const hint = $('#scroll-hint');
  const timeline = $('.timeline');
  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const top = walk.offsetTop;
      const y = window.scrollY - top;
      const x = Math.min(Math.max(y, 0), state.maxX);
      const dir = x - state.x;
      state.x = x;
      track.style.transform = `translate3d(${-x}px,0,0)`;

      const vw = window.innerWidth;
      const center = x + vw / 2;
      let cur = 0;
      state.panels.forEach((p, i) => {
        if (center >= p.left) cur = i;
        // parallax foreground
        // keep the caption in view while walking through a wide room (phones)
        const cap = $('.caption', p.el);
        if (cap) cap.style.translate = `${Math.min(Math.max(x - p.left, 0), Math.max(p.w - vw, 0))}px 0`;
        const fg = $('.fg', p.el);
        if (fg) {
          const rel = (x + vw / 2) - (p.left + p.w / 2);
          fg.style.transform = `translate3d(${-rel * (reduced ? 0 : 0.35)}px,0,0)`;
        }
      });
      setCurrent(cur);

      // timeline fill across the scenes
      const first = state.panels[1], last = state.panels[state.panels.length - 2];
      const a = first.left + first.w / 2 - vw / 2, b = last.left + last.w / 2 - vw / 2;
      const pr = Math.min(Math.max((x - a) / (b - a), 0), 1);
      fill.style.width = (pr * 100) + '%';

      // walkers: walk while scrolling, face the direction of travel
      const inScenes = cur > 0 && cur < state.panels.length - 1;
      walkers.classList.toggle('hidden', !inScenes);
      timeline.classList.toggle('away', cur === 0);
      hint.classList.toggle('gone', x > 40);
      if (Math.abs(dir) > 0.5 && !reduced) {
        walkers.classList.add('walking');
        walkers.classList.toggle('reverse', dir < 0);
        clearTimeout(state.walkTimer);
        state.walkTimer = setTimeout(() => walkers.classList.remove('walking'), 160);
      }
    });
  }

  function setCurrent(i) {
    if (i === state.current) return;
    state.current = i;
    state.panels.forEach((p, j) => p.el.classList.toggle('in-view', j === i));
    $$('.tl-stop').forEach((b, j) => {
      b.classList.toggle('current', j + 1 === i);
      b.classList.toggle('done', j + 1 < i);
      if (j + 1 === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    const p = state.panels[i];
    const sc = p && sceneById[p.el.dataset.scene];
    $('#sky-tint').style.backgroundColor = sc ? sc.tint : 'transparent';
  }

  function jumpTo(i) {
    const p = state.panels[Math.max(0, Math.min(i, state.panels.length - 1))];
    const vw = window.innerWidth;
    let x = p.left + p.w / 2 - vw / 2;
    if (p.el.dataset.kind !== 'scene') x = p.left;
    // On wide scene panels (phones) start at the left of the room
    if (p.w > vw * 1.3) x = p.left;
    x = Math.min(Math.max(x, 0), state.maxX);
    window.scrollTo({ top: walk.offsetTop + x, behavior: reduced ? 'auto' : 'smooth' });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', layout);

  document.addEventListener('click', (e) => {
    const j = e.target.closest('[data-jump]');
    if (j) { e.preventDefault(); jumpTo(+j.dataset.jump); }
  });
  $('#start-walk').addEventListener('click', () => {
    // with a filter: go to the first room that has a match
    if (state.needs.size) {
      const first = AIDS.find(matches);
      if (first) return jumpTo(SCENES.findIndex((s) => s.id === first.scene) + 1);
    }
    jumpTo(1);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeDrawer(); closeSheet(); return; }
    if (isOpen() || e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); jumpTo(state.current + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); jumpTo(state.current - 1); }
  });

  // ---------- needs filter ----------
  const matches = (a) => !state.needs.size || a.needs.some((n) => state.needs.has(n));
  function applyFilter() {
    const on = state.needs.size > 0;
    document.body.classList.toggle('filtering', on);
    $$('.hotspot').forEach((h) => h.classList.toggle('match', on && matches(aidById[h.dataset.aid])));
    $$('.need').forEach((b) => b.setAttribute('aria-pressed', state.needs.has(b.dataset.need)));
    SCENES.forEach((sc) => {
      const n = AIDS.filter((a) => a.scene === sc.id && matches(a)).length;
      const el = $(`[data-hits="${sc.id}"]`);
      el.textContent = n; el.classList.toggle('on', on && n > 0);
    });
    const count = AIDS.filter(matches).length;
    $('#filter-note').innerHTML = on
      ? `<b>${count} ${count === 1 ? 'aid matches' : 'aids match'}</b>. They are marked in red on the walk.`
      : 'Or scroll down. You can open any aid along the way.';
    renderList();
  }
  $$('.need').forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.need;
    state.needs.has(id) ? state.needs.delete(id) : state.needs.add(id);
    applyFilter();
  }));

  // ---------- shortlist ----------
  function renderShortlist() {
    const n = state.saved.size;
    const c = $('#shortlist-count');
    c.textContent = n;
    c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    $('#shortlist-open').setAttribute('aria-label', `Your shortlist, ${n} saved`);
    $$('.hotspot').forEach((h) => h.classList.toggle('saved', state.saved.has(h.dataset.aid)));
    const box = $('#outro-shortlist');
    const items = [...state.saved].map((id) => aidById[id]).filter(Boolean);
    box.innerHTML = `<h3>${ic('bookmark').replace('<svg', '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"')} Saved for her</h3>` + (items.length
      ? `<ul class="short-list">${items.map((a) => `
          <li class="short-item"><span class="mini">${window.renderIcon(a.icon, 46)}</span>
            <span><b>${a.name}</b><small>${a.theme}</small></span>
            <button type="button" data-open-aid="${a.id}">View</button></li>`).join('')}</ul>
         <button class="btn primary block" type="button" data-request="${items.map((a) => a.id).join(',')}">Ask to try ${items.length === 1 ? 'this' : 'these'} together ${ic('arrow')}</button>`
      : `<p class="short-empty">Nothing saved yet. Tap the bookmark on an aid to keep it here, so you can ask about it in one go.</p>`);
  }
  function toggleSave(id) {
    if (state.saved.has(id)) { state.saved.delete(id); toast('Removed from your shortlist'); }
    else { state.saved.add(id); toast(`${aidById[id].name} saved to your shortlist`); }
    persist(); renderShortlist();
  }
  $('#shortlist-open').addEventListener('click', () => jumpTo(state.panels.length - 1));

  // ---------- drawer ----------
  const drawer = $('#drawer'), scrim = $('#scrim'), body = $('#drawer-body');
  let lastFocus = null, demo = null;
  const isOpen = () => !drawer.hidden || !$('#list-sheet').hidden;

  function openDrawer(html) {
    stopDemo();
    if (drawer.hidden) lastFocus = document.activeElement;
    body.innerHTML = html;
    drawer.hidden = false; scrim.hidden = false;
    requestAnimationFrame(() => { drawer.classList.add('on'); scrim.classList.add('on'); });
    body.scrollTop = 0;
    setTimeout(() => (body.querySelector('h2') || $('#drawer-close')).focus({ preventScroll: true }), 50);
  }
  function closeDrawer() {
    if (drawer.hidden) return;
    stopDemo();
    drawer.classList.remove('on'); scrim.classList.remove('on');
    setTimeout(() => { drawer.hidden = true; scrim.hidden = true; }, reduced ? 0 : 400);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  $('#drawer-close').addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);
  // simple focus trap
  drawer.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = $$('button, input, textarea, a[href]', drawer).filter((el) => !el.disabled && el.offsetParent);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  function aidView(a) {
    const sc = sceneById[a.scene];
    const saved = state.saved.has(a.id);
    return `
      <div class="d-hero ${a.status === 'ask' ? 'ask' : ''}">${window.renderIcon(a.icon, 200)}</div>
      <div class="d-content">
        <div class="chips">
          <span class="chip">${a.theme}</span>
          ${a.status === 'vitalis'
            ? `<span class="chip status">${ic('check')} Used at Vitalis</span>`
            : `<span class="chip status ask">Ask if Vitalis offers this</span>`}
        </div>
        <h2 id="drawer-title" tabindex="-1">${a.name}</h2>
        <p class="d-short">${a.short}</p>
        <p class="d-what">${a.what}</p>

        <div class="d-section">
          <h3>See how it works</h3>
          <div class="demo" id="demo" aria-live="polite">
            <div class="demo-stage"><span class="demo-num" id="demo-num">1</span><p class="demo-text" id="demo-text">${a.steps[0]}</p></div>
            <div class="demo-bars">${a.steps.map((_, i) => `<button class="demo-bar" type="button" data-step="${i}" aria-label="Step ${i + 1}"><span></span></button>`).join('')}</div>
            <div class="demo-ctrl">
              <button type="button" id="demo-play"><svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg><span>Pause</span></button>
              <button type="button" id="demo-replay"><svg viewBox="0 0 24 24"><path d="M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z"/></svg>Replay</button>
            </div>
          </div>
        </div>

        <div class="d-section">
          <h3>Could fit her if…</h3>
          <ul class="goodif">${a.goodIf.map((g) => `<li>${g}</li>`).join('')}</ul>
        </div>

        <div class="d-section">
          <div class="herself"><b>What she keeps doing herself</b>${a.herself}</div>
        </div>

        <div class="d-actions">
          <button class="btn primary" type="button" data-request="${a.id}">Try it together with her ${ic('arrow')}</button>
          <button class="save-btn" type="button" data-save="${a.id}" aria-pressed="${saved}" aria-label="${saved ? 'Remove from' : 'Save to'} shortlist">${ic('bookmark')}</button>
        </div>
        <p class="d-help">${ic('chat').replace('<svg', '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" style="flex:none"')}<span>Not sure if this fits her? <button class="linkish" type="button" data-ask-team="${a.id}">Ask the innovation team</button></span></p>
        <p class="source">Seen at ${sc.time} · ${sc.room}. Information to be checked by Vitalis care technology staff. This is not medical advice.</p>
      </div>`;
  }

  function openAid(id) {
    const a = aidById[id];
    state.seen.add(id);
    $$(`.hotspot[data-aid="${id}"]`).forEach((h) => h.classList.add('seen'));
    openDrawer(aidView(a));
    startDemo(a);
  }

  // Demo: auto-advancing steps with pause & replay (research: show how it works, allow replay)
  const STEP_MS = 3600;
  function startDemo(a) {
    stopDemo();
    demo = { a, i: 0, t: 0, playing: !reduced, last: performance.now(), raf: 0 };
    const bars = $$('.demo-bar', drawer);
    const paint = () => {
      bars.forEach((b, j) => {
        b.classList.toggle('done', j < demo.i);
        b.firstElementChild.style.width = j === demo.i ? (demo.t / STEP_MS * 100) + '%' : '';
      });
    };
    const show = (i) => {
      demo.i = i; demo.t = 0;
      $('#demo-num').textContent = i + 1;
      const t = $('#demo-text'); t.textContent = a.steps[i];
      t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
      paint();
    };
    const setPlaying = (p) => {
      demo.playing = p;
      $('#demo-play').innerHTML = p
        ? '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg><span>Pause</span>'
        : '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg><span>Play</span>';
    };
    const loop = (now) => {
      if (!demo) return;
      const dt = now - demo.last; demo.last = now;
      if (demo.playing) {
        demo.t += dt;
        if (demo.t >= STEP_MS) {
          if (demo.i < a.steps.length - 1) show(demo.i + 1);
          else { demo.t = STEP_MS; setPlaying(false); demo.i = a.steps.length; paint(); demo.i = a.steps.length - 1; }
        }
        paint();
      }
      demo.raf = requestAnimationFrame(loop);
    };
    $('#demo-play').onclick = () => {
      if (!demo.playing && demo.i === a.steps.length - 1 && demo.t >= STEP_MS) show(0);
      setPlaying(!demo.playing);
    };
    $('#demo-replay').onclick = () => { show(0); setPlaying(true); };
    bars.forEach((b) => (b.onclick = () => { show(+b.dataset.step); }));
    setPlaying(demo.playing);
    show(0);
    demo.raf = requestAnimationFrame(loop);
  }
  function stopDemo() { if (demo) cancelAnimationFrame(demo.raf); demo = null; }

  // Request form: 3 short steps → sent
  function requestView(ids, mode = 'try') {
    const list = ids.map((id) => aidById[id]).filter(Boolean);
    const isAsk = mode === 'ask';
    return `
      <div class="d-content" style="padding-top:18px">
        ${list.length === 1 && !isAsk ? `<button class="back" type="button" data-open-aid="${list[0].id}">${ic('back')} Back to ${list[0].name}</button>` : ''}
        <h2 id="drawer-title" tabindex="-1" style="margin-top:8px">${isAsk ? 'Ask the innovation team' : list.length > 1 ? 'Try these together' : `Try ${list[0].name} together`}</h2>
        <p class="d-what" style="margin-top:8px">${isAsk
          ? 'Tell us what you are wondering about. Someone from the Vitalis innovation team will get back to you.'
          : 'Fill in a few details. The innovation team checks if it suits her, and plans a moment to try it with you both.'}</p>
        ${list.length ? `<div class="d-section" style="display:grid;gap:8px">${list.map((a) => `
          <div class="picked"><span class="mini">${window.renderIcon(a.icon, 50)}</span><span><b>${a.name}</b><small>${a.theme}</small></span></div>`).join('')}</div>` : ''}
        <form class="form" id="req-form" novalidate>
          <div class="field"><label for="f-who">Who is it for?</label><input id="f-who" name="who" placeholder="For example: my mother, Annie de Vries" required></div>
          <div class="field"><span class="lbl" id="lives-lbl">Where does she live?</span>
            <div class="seg" role="group" aria-labelledby="lives-lbl">
              <button type="button" aria-pressed="false" data-lives="home">At home</button>
              <button type="button" aria-pressed="true" data-lives="vitalis">At a Vitalis location</button>
            </div></div>
          <div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required></div>
          <div class="field"><label for="f-contact">Phone or email</label><input id="f-contact" name="contact" autocomplete="email" required></div>
          <div class="field"><label for="f-msg">${isAsk ? 'Your question' : 'Anything we should know? (optional)'}</label>
            <textarea id="f-msg" name="msg" placeholder="${isAsk ? 'For example: can my mother use Medido together with her eye drops?' : 'For example: she wants to try it, but is a bit nervous about technology.'}"></textarea></div>
          <label class="check"><input type="checkbox" id="f-ok" required> She knows I am asking this, or I will talk to her about it first.</label>
          <p class="d-help" id="form-error" role="alert" style="color:var(--red-deep);margin:0"></p>
          <button class="btn primary block" type="submit">${isAsk ? 'Send my question' : 'Send request'} ${ic('arrow')}</button>
        </form>
      </div>`;
  }

  function sentView(name, ids, mode) {
    const list = ids.map((id) => aidById[id]).filter(Boolean);
    const what = mode === 'ask' ? 'Your question has' : `Your request to try ${list.map((a) => a.name).join(' and ')} has`;
    return `
      <div class="sent">
        <div class="tick">${ic('check')}</div>
        <h2 id="drawer-title" tabindex="-1">Thank you${name ? ', ' + escapeHTML(name.split(' ')[0]) : ''}!</h2>
        <p>${what} been sent to the Vitalis innovation team.</p>
        <div class="next">
          <h3>What happens next?</h3>
          <ol>
            <li><span>1</span>The innovation team contacts you within a few working days.</li>
            <li><span>2</span>Together you plan a moment to try it, with her, in her own room.</li>
            <li><span>3</span>Afterwards you look back together. She decides if she keeps using it.</li>
          </ol>
        </div>
        <div style="display:grid;gap:10px;margin-top:20px">
          <button class="btn outline block" type="button" data-close-drawer>Continue the walk</button>
        </div>
      </div>`;
  }
  const escapeHTML = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function openRequest(ids, mode) {
    openDrawer(requestView(ids, mode));
    const form = $('#req-form');
    $$('[data-lives]', form).forEach((b) => b.addEventListener('click', () => {
      $$('[data-lives]', form).forEach((x) => x.setAttribute('aria-pressed', x === b));
    }));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const missing = ['f-who', 'f-name', 'f-contact'].filter((id) => !$('#' + id).value.trim());
      if (mode === 'ask' && !$('#f-msg').value.trim()) missing.push('f-msg');
      if (!$('#f-ok').checked) missing.push('f-ok');
      if (missing.length) {
        $('#form-error').textContent = 'Please fill in the fields that are still empty, and tick the box.';
        $('#' + missing[0]).focus();
        return;
      }
      openDrawer(sentView($('#f-name').value.trim(), ids, mode));
    });
  }

  // delegated actions
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-aid],[data-open-aid],[data-save],[data-request],[data-ask-team],[data-close-drawer],[data-open-list],[data-close-sheet]');
    if (!t) return;
    if (t.dataset.aid) return openAid(t.dataset.aid);
    if (t.dataset.openAid) { closeSheet(true); return openAid(t.dataset.openAid); }
    if (t.dataset.save) {
      toggleSave(t.dataset.save);
      const s = state.saved.has(t.dataset.save);
      t.setAttribute('aria-pressed', s);
      t.setAttribute('aria-label', `${s ? 'Remove from' : 'Save to'} shortlist`);
      return;
    }
    if (t.dataset.request) return openRequest(t.dataset.request.split(','), 'try');
    if (t.hasAttribute('data-ask-team')) return openRequest(t.dataset.askTeam ? [t.dataset.askTeam] : [], 'ask');
    if (t.hasAttribute('data-close-drawer')) return closeDrawer();
    if (t.hasAttribute('data-open-list')) return openSheet();
    if (t.hasAttribute('data-close-sheet')) return closeSheet();
  });

  // ---------- list sheet ----------
  const sheet = $('#list-sheet');
  function renderList() {
    $('#list-body').innerHTML = SCENES.map((sc) => {
      const aids = AIDS.filter((a) => a.scene === sc.id);
      return `<div class="room-group"><h3><b>${sc.time}</b> ${sc.title} · ${sc.room}</h3>
        <div class="list-grid">${aids.map((a) => `
          <button class="list-card ${state.needs.size && matches(a) ? 'match' : ''}" type="button" data-open-aid="${a.id}">
            <span class="mini">${window.renderIcon(a.icon, 62)}</span>
            <span><b>${a.name}</b><span>${a.short}</span></span>
          </button>`).join('')}</div></div>`;
    }).join('');
  }
  let sheetFocus = null;
  function openSheet() { sheetFocus = document.activeElement; renderList(); sheet.hidden = false; $('[data-close-sheet]', sheet).focus(); document.body.style.overflow = 'hidden'; }
  function closeSheet(keep) {
    if (sheet.hidden) return;
    sheet.hidden = true; document.body.style.overflow = '';
    if (!keep && sheetFocus) sheetFocus.focus({ preventScroll: true });
  }
  $('#list-open').addEventListener('click', openSheet);

  // ---------- text size ----------
  const ts = $('#text-size');
  ts.addEventListener('click', () => {
    const on = document.documentElement.classList.toggle('large');
    ts.setAttribute('aria-pressed', on);
    layout();
  });

  // ---------- toast ----------
  let toastT;
  function toast(msg) {
    const el = $('#toast'); el.textContent = msg; el.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2200);
  }

  // ---------- go ----------
  renderShortlist();
  renderList();
  layout();
  // deep links for testing: ?aid=tessa or ?scene=3
  const q = new URLSearchParams(location.search);
  if (q.get('scene')) setTimeout(() => jumpTo(+q.get('scene')), 50);
  if (q.get('aid') && aidById[q.get('aid')]) setTimeout(() => openAid(q.get('aid')), 100);
})();
