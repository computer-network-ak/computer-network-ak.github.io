(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

  // The chapter readers and the course map share the tutorial's saved theme.
  const root=document.documentElement;
  const previous=k=>{try{return JSON.parse(localStorage.getItem('cn-'+k));}catch{return null;}};
  const theme=document.createElement('button');
  theme.type='button';
  theme.className='reader-theme';
  function setTheme(dark){
    root.classList.toggle('dark',dark);
    theme.title=dark?'Light theme':'Dark theme';
    theme.setAttribute('aria-label',theme.title);
    theme.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none" aria-hidden="true">'+
      (dark?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>':
        '<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/>')+'</svg>';
  }
  $('.site-header .author-link')?.before(theme);
  setTheme(previous('dark')===true);
  theme.onclick=()=>{
    const dark=!root.classList.contains('dark');
    setTheme(dark);
    try{localStorage.setItem('cn-dark',JSON.stringify(dark));}catch{}
  };
  window.addEventListener('pageshow',()=>setTheme(previous('dark')===true));
  window.addEventListener('storage',e=>{if(e.key==='cn-dark')setTheme(e.newValue==='true');});

  // Link each long-form section back to its matching illustration.
  const chapter = Number(location.pathname.match(/chapter(\d+)\.html$/)?.[1]);
  if (chapter && typeof courseLessons !== "undefined") {
    const lessons = courseLessons.filter(l => l.chapter === chapter);
    const tutorial = (lesson,step=1) => `index.html#/${chapter}-${lesson.slug}/${step}`;
    const home = $('.nav-links a');
    home.href = tutorial(lessons[0]);
    const players = new Map();
    const visible = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const model = players.get(entry.target);
        model.visible = entry.isIntersecting;
        model.sync();
      }
    }, {threshold:.15});
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const modal = document.createElement('dialog');
    modal.className = 'figure-modal';
    modal.setAttribute('aria-label','Enlarged lesson illustration');
    document.body.append(modal);
    const glyph = d => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="${d}"/></svg>`;
    const play = glyph('M6 4 19 12 6 20Z'), pause = glyph('M8 5v14M16 5v14');
    for (const lesson of lessons) {
      const reading = document.getElementById(lesson.slug)?.querySelector('.reading');
      if (!reading) continue;
      networkTerms($('.reading-text',reading),lesson.slug);
      const player = document.createElement('figure');
      player.className = 'reading-figure';
      const intro = lesson.number===1;
      let offline=false,selected=0,choice;
      const tabs = intro ? ['Print a photo','Open a website'] : ['Concept','How it works','Example'];
      player.innerHTML = `<div class="figure-tabs" role="group" aria-label="Diagram view">
        ${tabs.map(name=>`<button type="button">${name}</button>`).join('')}
        <button type="button" class="expand-view" aria-label="Enlarge figure">${glyph('M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5')}</button>
      </div>
      <div class="illustration"></div><div class="experiment" hidden></div>
      <div class="figure-inspect" hidden role="status"><span></span><button type="button" aria-label="Close explanation">×</button></div>
      <figcaption><button type="button" class="playback"></button>
        <input type="range" min="0" max="800" step="1" aria-label="Animation position">
        <a class="open-lesson" href="${tutorial(lesson)}">Tutorial →</a>
      </figcaption>`;
      reading.append(player);
      player.setAttribute('aria-label',lesson.title);
      const viewport = $('.illustration',player), detail = $('.figure-inspect',player);
      const control = $('.playback',player), seek = $('input',player);
      const expand = $('.expand-view',player), buttons = $$('.figure-tabs button:not(.expand-view)',player);
      const experiment=$('.experiment',player);
      let svg,frame,duration=8;
      if(intro) {
        const toggle=document.createElement('button');
        toggle.className='connection-switch';
        toggle.setAttribute('role','switch');
        toggle.setAttribute('aria-label','Simulated internet connection');
        toggle.setAttribute('aria-checked','true');
        toggle.innerHTML='Internet <span></span>';
        toggle.onclick=()=>{
          offline=!offline;
          toggle.setAttribute('aria-checked',String(!offline));
          display(selected);
        };
        expand.before(toggle);
      }
      const state = {
        visible:false, playing:!reduced.matches,
        sync() {
          cancelAnimationFrame(frame);
          const run=this.visible && this.playing && !document.hidden && (!modal.open||modal.contains(player));
          if(run) {
            svg.unpauseAnimations();
            frame=requestAnimationFrame(tick);
          } else svg.pauseAnimations();
          control.innerHTML=this.playing?pause:play;
          control.setAttribute('aria-label',this.playing?'Pause figure':'Play figure');
        }
      };
      mechanisms.addTranscript($('figcaption',player),experiment,()=>lesson.title,()=>{
        state.playing=false;
        state.sync();
      });
      function tick(){
        const t=svg.getCurrentTime()%duration;
        mechanisms.sync(experiment,t);
        seek.value=Math.round(t*100);
        frame=requestAnimationFrame(tick);
      }
      function display(index) {
        const fraction=svg&&!state.playing&&(intro||index===selected)?(svg.getCurrentTime()%duration)/duration:null;
        if(!intro && index!==selected)choice=undefined;
        selected=index;
        buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
        detail.hidden=true;
        // Give each inline SVG its own set of paint servers.
        viewport.innerHTML=networkDiagram.render(lesson,intro?0:index,intro&&index===1,offline,choice)
          .replaceAll('id="', 'id="lesson-' + lesson.number + '-')
          .replaceAll('url(#', 'url(#lesson-' + lesson.number + '-');
        svg=$('svg',viewport);
        duration=Number(svg.dataset.duration||8);
        seek.max=duration*100;
        const time=fraction===null?1.4:fraction*duration;
        mechanisms.bind(experiment,svg,intro,value=>{choice=value;display(selected);},t=>{
          seek.value=Math.round(t*100);
          seek.oninput();
        });
        mechanisms.sync(experiment,time);
        svg.pauseAnimations();
        svg.setCurrentTime(time);
        seek.value=Math.round(time*100);
        $('.open-lesson',player).href=tutorial(lesson,intro?1:index+1);
        state.sync();
      }
      function inspectDevice(e) {
        const target=e.target.closest('[data-device]');
        if(!target) return;
        state.playing=false;
        state.sync();
        $('span',detail).textContent=target.dataset.device+' · '+target.dataset.note;
        detail.hidden=false;
      }
      viewport.onclick=inspectDevice;
      viewport.onkeydown=e=>{
        if(e.key==='Enter'||e.key===' ') {e.preventDefault();inspectDevice(e);}
        if(e.key==='Escape')detail.hidden=true;
      };
      $('button',detail).onclick=()=>{detail.hidden=true;};
      buttons.forEach((b,i)=>b.onclick=()=>display(i));
      control.onclick=()=>{state.playing=!state.playing;state.sync();};
      seek.oninput=()=>{
        state.playing=false;
        state.sync();
        const t=Math.min(duration-.001,Number(seek.value)/100);
        svg.setCurrentTime(t);
        mechanisms.sync(experiment,t);
      };
      expand.onclick=()=>{
        if(modal.open){modal.close();return;}
        const time=svg.getCurrentTime();
        reading.style.minHeight=reading.offsetHeight+'px';
        modal.append(player);
        modal.showModal();
        expand.setAttribute('aria-label','Return to reading');
        expand.innerHTML=glyph('M5 5 19 19M5 19 19 5');
        expand.focus();
        svg.setCurrentTime(time);
        for(const model of players.values()) model.sync();
        modal.onclose=()=>{
          const t=svg.getCurrentTime();
          reading.append(player);
          reading.style.minHeight='';
          expand.setAttribute('aria-label','Enlarge figure');
          expand.innerHTML=glyph('M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5');
          expand.focus({preventScroll:true});
          svg.setCurrentTime(t);
          for(const model of players.values()) model.sync();
        };
      };
      // Show the worked path beside the cost calculation in the text.
      display(intro||lesson.number===23?0:2);
      players.set(player,state);
      visible.observe(player);
    }
    document.addEventListener('visibilitychange',()=>players.forEach(model=>model.sync()));
  }

  // Keep anchored headings visible even after a navigation row wraps or the font loads.
  const topbar=document.querySelector('.site-header');
  if(topbar){
    const measureHeader=()=>document.documentElement.style.setProperty('--reader-offset',
      Math.ceil(topbar.getBoundingClientRect().height+16)+'px');
    measureHeader();
    if('ResizeObserver' in window)new ResizeObserver(measureHeader).observe(topbar);
  }
  // Deep links must reveal answers inside native disclosures before scrolling.
  function revealHashTarget() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (!target) return;
    const current = target.closest('.chapter-section');
    const lesson = current?.querySelector('.open-lesson');
    if (lesson) $('.nav-links a').href = lesson.href;
    if (id === 'master-reference') target.querySelector('details')?.setAttribute('open', '');
    let ancestor = target;
    while (ancestor) {
      if (ancestor.tagName === "DETAILS") ancestor.open = true;
      ancestor = ancestor.parentElement;
    }
    requestAnimationFrame(() => target.scrollIntoView({ block: "start", behavior: "instant" }));
  }
  addEventListener("hashchange", revealHashTarget);
  revealHashTarget();
  addEventListener("load", () => {
    // Injected lesson styles and downloaded fonts can change section positions.
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(revealHashTarget);
  }, { once: true });

  if (!document.querySelector('link[href^="visuals.css"]')) {
    const visualStyles = document.createElement("link");
    visualStyles.rel = "stylesheet";
    visualStyles.href = "visuals.css?v=35";
    document.head.appendChild(visualStyles);
  }

  if (!document.querySelector('script[src^="interactions.js"]')) {
    const interactionScript = document.createElement("script");
    interactionScript.src = "interactions.js?v=36";
    document.head.appendChild(interactionScript);
  }

  if (!document.querySelector('script[src^="critical-questions.js"]')) {
    const criticalScript = document.createElement("script");
    criticalScript.src = "critical-questions.js?v=36";
    document.head.appendChild(criticalScript);
  }

  function updateReadingProgress() {
    const total = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const percent = Math.min(100, Math.max(0, scrollY / total * 100));
    const bar = $("#progressBar");
    if (bar) bar.style.width = `${percent}%`;
    $("#backTop")?.classList.toggle("show", scrollY > 650);
  }

  addEventListener("scroll", updateReadingProgress, { passive: true });
  addEventListener("resize", updateReadingProgress);
  document.addEventListener("toggle", updateReadingProgress, true);
  $("#backTop")?.addEventListener("click", () => scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  updateReadingProgress();

  const chapterSections = $$(".chapter-section[id]");
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    $$(".toc a").forEach((link) => link.classList.toggle("current", link.getAttribute("href") === `#${visible.target.id}`));
  }, { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.3, 0.6] });
  chapterSections.forEach((section) => observer.observe(section));

  const search = $("#chapterSearch");
  if(search){
    const {searchable:normalize,matches,find,rank}=courseSearch();
    const key=l=>l.chapter+'-'+l.slug;
    const url=(l,n=0)=>'index.html#/'+key(l)+'/'+(n+1);
    const cards=$$('.chapter-card').map((link,i)=>{
      const chapter=i+1,lessons=courseLessons.filter(l=>l.chapter===chapter);
      const wrap=document.createElement('article');
      wrap.className='map-chapter';
      const group=document.createElement('details');
      group.innerHTML='<summary><span></span><b aria-hidden="true"></b></summary>';
      link.before(wrap);
      wrap.append(link,group);
      // The chapter link remains usable even when scripts are disabled.
      const title=link.querySelector('h2').textContent;
      link.querySelector('b')?.remove();
      const rows=lessons.map(l=>{
        const a=document.createElement('a');
        a.href=url(l);
        a.innerHTML='<span></span><strong></strong>';
        a.querySelector('strong').textContent=l.title;
        a.title=l.subtitle;
        group.append(a);
        return {a,l};
      });
      const heading=normalize(title+' chapter '+chapter+' '+String(chapter).padStart(2,'0'));
      return {wrap,group,rows,heading,all:normalize(link.dataset.tags+' '+link.textContent)};
    });
    function refresh(){
      const value=previous('completed'),done=new Set(Array.isArray(value)?value:[]);
      const saved=previous('last');
      const last=courseLessons.find(l=>key(l)===saved?.key&&Number.isInteger(saved.step)&&saved.step>=0&&saved.step<(l.number===1?6:3));
      const count=courseLessons.filter(l=>done.has(key(l))).length;
      const resume=last&&!done.has(key(last))?last:courseLessons.find(l=>!done.has(key(l)));
      const start=$('#map-start');
      start.href=resume?url(resume,resume===last?saved.step:0):url(courseLessons[0]);
      start.firstChild.textContent=!resume?'Review course ':count||resume.number>1||saved?.step?'Resume lesson '+resume.number+' ':'Start learning ';
      start.title=resume?.title||courseLessons[0].title;
      $('#map-progress').textContent=count?count+' of 60 complete':'8 interactive experiments';
      for(const {rows} of cards)for(const {a,l} of rows){
        const completed=done.has(key(l));
        a.querySelector('span').textContent=completed?'✓':String(l.number).padStart(2,'0');
        a.classList.toggle('studied',completed);
        a.setAttribute('aria-label',l.title+(completed?', completed':''));
      }
    }
    let searching=false;
    const filterChapters=()=>{
      const q=normalize(search.value);
      const scores=new Map(find(q).map(item=>[item.l,rank(item,q)]));
      let count=0;
      for(const card of cards){
        const {wrap,group,rows,heading,all}=card;
        if(q&&!searching)group.dataset.open=String(group.open);
        const direct=rows.filter(row=>scores.has(row.l));
        const chapterMatch=matches(heading,q)||!direct.length&&matches(all,q);
        const found=chapterMatch?rows:direct;
        wrap.hidden=found.length===0;
        const score=row=>scores.get(row.l)??-1;
        const ordered=rows.slice().sort((a,b)=>score(b)-score(a));
        card.score=score(ordered[0]);
        for(const row of ordered){
          row.a.hidden=!found.includes(row);
          group.append(row.a);
        }
        const n=found.length;
        group.querySelector('summary span').textContent=n+' lesson'+(n===1?'':'s')+(q?'':' · 4 practice problems');
        if(q)group.open=true;
        else if(searching)group.open=group.dataset.open==='true';
        if(!wrap.hidden)count++;
      }
      // Keep the first result, keyboard order and Enter shortcut in sync.
      const grid=$('#chapterGrid');
      for(const card of cards.slice().sort((a,b)=>b.score-a.score))grid.append(card.wrap);
      $('#map-count').textContent=count+' chapter'+(count===1?'':'s');
      $('#emptyState').hidden=count>0;
      searching=!!q;
    };
    search.addEventListener('input',filterChapters);
    search.addEventListener('keydown',e=>{
      if(e.key==='Enter'&&normalize(search.value))$('.map-chapter:not([hidden]) details a:not([hidden])')?.click();
    });
    window.addEventListener('pageshow',()=>{refresh();filterChapters();});
    window.addEventListener('storage',refresh);
    refresh();filterChapters();
  }

  $$(".formula-cards button").forEach((card) => {
    card.addEventListener("click", () => {
      $$(".formula-cards button").forEach((item) => item.classList.remove("active"));
      card.classList.add("active");
      $("#delayExplain").textContent = card.dataset.delay;
    });
  });

  if (!$("#protocolStage")) return;

  const lab = {
    mode: "stopwait",
    scenario: "clean",
    index: 0,
    playing: false,
    busy: false,
    generation: 0,
    animations: new Set(),
    steps: []
  };

  const scenarioOptions = {
    stopwait: [
      ["clean", "Normal delivery"],
      ["data-loss", "DATA packet lost"],
      ["ack-loss", "ACK lost → duplicate DATA"],
      ["corrupt", "DATA corrupted"]
    ],
    gbn: [
      ["clean", "Normal cumulative ACK"],
      ["data-loss", "DATA 1 lost"],
      ["ack-loss", "All cumulative ACKs lost"],
      ["final-ack-loss", "Only final ACK 4 lost"],
      ["corrupt", "DATA 1 corrupted"],
      ["reorder", "DATA 1 delayed / reordered"]
    ],
    sr: [
      ["clean", "Normal individual ACKs"],
      ["data-loss", "DATA 1 lost"],
      ["ack-loss", "ACK 2 lost"],
      ["corrupt", "DATA 1 corrupted"],
      ["reorder", "Out-of-order arrival"]
    ],
    flow: [
      ["clean", "Receiver keeps up"],
      ["slow", "Slow receiver / zero window"],
      ["update-loss", "Window update lost"],
      ["persist", "Zero window + persist probe"]
    ]
  };
  const scenarioByMode = { stopwait: "clean", gbn: "data-loss", sr: "data-loss", flow: "slow" };

  const modeCopy = {
    stopwait: {
      tag: "STOP-AND-WAIT ARQ",
      title: "One packet. One acknowledgment.",
      text: "The sender transmits one packet and waits for its ACK. A timer recovers from loss; sequence numbers prevent duplicate delivery.",
      rule: "Simple and reliable, but link utilization is poor when RTT is large."
    },
    gbn: {
      tag: "GO-BACK-N / CUMULATIVE ACK",
      title: "Pipeline a sender window.",
      text: "The sender may have N unacknowledged packets. The receiver accepts only the next in-order packet and cumulatively ACKs the next sequence number expected.",
      rule: "One timeout retransmits the missing packet and every later unacknowledged packet."
    },
    sr: {
      tag: "SELECTIVE REPEAT / INDIVIDUAL ACK",
      title: "Keep every useful arrival.",
      text: "The receiver buffers out-of-order packets and ACKs each packet separately. The sender keeps a timer for each outstanding packet.",
      rule: "Retransmit only the missing packet; sequence space must be at least twice the window size."
    },
    flow: {
      tag: "TCP FLOW CONTROL / RWND",
      title: "Match the receiver's free space.",
      text: "The receiver advertises available buffer space as rwnd. The sender limits outstanding data so a fast sender cannot overflow a slow receiver.",
      rule: "Flow control protects the receiver; congestion control protects the network."
    }
  };

  const speed = () => Number($("#speedLab").value || 1);
  const duration = (ms) => Math.max(120, ms * speed());
  const setStates = (sender, channel, receiver, senderCaption, receiverCaption) => {
    $("#senderState").textContent = sender;
    $("#channelState").textContent = channel;
    $("#receiverState").textContent = receiver;
    if (senderCaption) $("#senderCaption").textContent = senderCaption;
    if (receiverCaption) $("#receiverCaption").textContent = receiverCaption;
  };

  function setSlots(id, states = {}) {
    $$(`#${id} i`).forEach((slot) => {
      slot.className = states[slot.dataset.slot] || "";
    });
  }

  function cancelMotion() {
    lab.generation += 1;
    lab.animations.forEach((animation) => animation.cancel());
    lab.animations.clear();
    $("#packetLayer").replaceChildren();
    $("#lossBurst").classList.remove("show");
    $("#timerGauge").classList.remove("running", "expired");
    const fill = $("#timerGauge i");
    fill.getAnimations().forEach((animation) => animation.cancel());
    fill.style.transform = "scaleX(0)";
  }

  async function trackedAnimation(element, keyframes, options, generation = lab.generation) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) options.duration = 1;
    const animation = element.animate(keyframes, options);
    lab.animations.add(animation);
    try { await animation.finished; } catch (_) { return false; }
    lab.animations.delete(animation);
    return generation === lab.generation;
  }

  async function animatePacket({ direction = "forward", label, type = "data", lost = false, row = 0 }) {
    const layer = $("#packetLayer");
    const fromNode = direction === "forward" ? $(".sender-node") : $(".receiver-node");
    const toNode = direction === "forward" ? $(".receiver-node") : $(".sender-node");
    const layerRect = layer.getBoundingClientRect();
    const fromRect = fromNode.getBoundingClientRect();
    const toRect = toNode.getBoundingClientRect();
    const packet = document.createElement("div");
    packet.className = `flying-packet ${type}`;
    packet.textContent = label;
    packet.setAttribute("aria-hidden", "true");
    layer.append(packet);

    const packetWidth = type === "ack" ? 66 : 74;
    const startX = fromRect.left + fromRect.width / 2 - layerRect.left - packetWidth / 2;
    const endX = toRect.left + toRect.width / 2 - layerRect.left - packetWidth / 2;
    const baseY = Math.max(88, Math.min(layerRect.height - 155, layerRect.height * 0.38 + row * 34));
    packet.style.left = `${startX}px`;
    packet.style.top = `${baseY}px`;
    const travel = endX - startX;
    const target = lost ? travel * 0.53 : travel;
    const generation = lab.generation;
    const completed = await trackedAnimation(packet, [
      { transform: "translateX(0) scale(.9)", opacity: 0 },
      { transform: `translateX(${target * .08}px) scale(1)`, opacity: 1, offset: .1 },
      { transform: `translateX(${target}px) scale(1)`, opacity: 1 }
    ], { duration: duration(lost ? 760 : 1050), easing: "cubic-bezier(.2,.72,.25,1)", fill: "forwards" }, generation);
    if (!completed) { packet.remove(); return; }

    if (lost) {
      const burst = $("#lossBurst");
      burst.style.left = `${startX + target + packetWidth / 2}px`;
      burst.style.top = `${baseY - 24}px`;
      burst.classList.add("show");
      await trackedAnimation(packet, [
        { transform: `translateX(${target}px) rotate(0) scale(1)`, opacity: 1 },
        { transform: `translateX(${target + (direction === "forward" ? 18 : -18)}px) rotate(18deg) scale(.45)`, opacity: 0 }
      ], { duration: duration(360), easing: "ease-in", fill: "forwards" }, generation);
      await wait(duration(180));
      burst.classList.remove("show");
    } else {
      await trackedAnimation(packet, [
        { transform: `translateX(${travel}px) scale(1)`, opacity: 1 },
        { transform: `translateX(${travel}px) scale(.85)`, opacity: 0 }
      ], { duration: duration(220), easing: "ease-out", fill: "forwards" }, generation);
    }
    packet.remove();
  }

  async function runTimer(label = "BASE TIMER") {
    const gauge = $("#timerGauge");
    const fill = $("#timerGauge i");
    gauge.querySelector("span").textContent = label;
    gauge.classList.add("running");
    const generation = lab.generation;
    await trackedAnimation(fill, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
      duration: duration(1250), easing: "linear", fill: "forwards"
    }, generation);
    if (generation !== lab.generation) return;
    gauge.classList.remove("running");
    gauge.classList.add("expired");
    await wait(duration(250));
  }

  const step = (title, caption, states, action, visual = {}) => ({ title, caption, states, action, visual });

  function stopWaitSteps(scenario) {
    const steps = [step("Send DATA 0", "The sender starts its timer and blocks until ACK 1 arrives.", ["WAITING / SEQ 0", "DATA 0 →", "EXPECT 0", "timer running · seq 0", "expects 0"], () => animatePacket({ label: "DATA 0", lost: scenario === "data-loss", type: scenario === "corrupt" ? "corrupt" : "data" }), { sender: { 0: "active" } })];
    if (scenario === "data-loss" || scenario === "corrupt") {
      const corrupt = scenario === "corrupt";
      steps.push(
        step(corrupt ? "Checksum rejects DATA 0" : "DATA 0 is lost", corrupt ? "The frame arrives, but its checksum fails. The receiver discards it and keeps expecting sequence 0." : "No ACK can return because the receiver never saw the packet.", ["WAITING / SEQ 0", corrupt ? "CORRUPT" : "LOSS", "EXPECT 0", "waiting for ACK 1", "still expects 0"], null, { sender: { 0: "lost" } }),
        step("Timer expires", "Silence is ambiguous: the sender only knows that a valid ACK did not arrive.", ["TIMEOUT / SEQ 0", "IDLE", "EXPECT 0", "timeout · seq 0", "still expects 0"], () => runTimer("SEQ 0 TIMER"), { sender: { 0: "lost" } }),
        step("Retransmit DATA 0", "The same sequence number identifies the data that is still unresolved.", ["RETRANSMIT 0", "DATA 0 →", "EXPECT 0", "retransmitting seq 0", "expects 0"], () => animatePacket({ label: "DATA 0", type: "retry" }), { sender: { 0: "active" } })
      );
    }
    if (scenario === "ack-loss") {
      steps.push(
        step("Receiver accepts DATA 0", "The receiver delivers DATA 0 once, advances to sequence 1, and creates ACK 1.", ["WAITING / ACK 1", "DELIVERED", "EXPECT 1", "timer running · seq 0", "delivered 0 · expects 1"], null, { sender: { 0: "sent" }, receiver: { 0: "delivered" } }),
        step("ACK 1 is lost", "The receiver has advanced, but the sender still has no evidence that DATA 0 arrived.", ["WAITING / SEQ 0", "ACK LOSS", "EXPECT 1", "waiting for ACK 1", "already delivered 0"], () => animatePacket({ direction: "back", label: "ACK 1", type: "ack", lost: true }), { sender: { 0: "sent" }, receiver: { 0: "delivered" } }),
        step("Timer expires", "The sender retransmits because DATA loss and ACK loss are indistinguishable from silence.", ["TIMEOUT / SEQ 0", "IDLE", "EXPECT 1", "timeout · seq 0", "expects 1"], () => runTimer("SEQ 0 TIMER"), { sender: { 0: "lost" }, receiver: { 0: "delivered" } }),
        step("Duplicate DATA 0 arrives", "Sequence 0 is older than the expected value. The receiver discards the duplicate instead of delivering it twice.", ["RETRANSMIT 0", "DUPLICATE", "EXPECT 1", "retrying seq 0", "discard duplicate 0"], () => animatePacket({ label: "DATA 0", type: "retry" }), { sender: { 0: "active" }, receiver: { 0: "delivered" } }),
        step("Receiver repeats ACK 1", "Repeating the last ACK lets the sender finish even though the first acknowledgment disappeared.", ["ACK 1 RECEIVED", "ACK 1 ←", "EXPECT 1", "advance to seq 1", "expects 1"], () => animatePacket({ direction: "back", label: "ACK 1", type: "ack" }), { sender: { 0: "acked", 1: "next" }, receiver: { 0: "delivered" } })
      );
      return steps;
    }
    steps.push(
      step("Receiver accepts DATA 0", "The receiver delivers the data once and now expects sequence 1.", ["WAITING / ACK 1", "DELIVERED", "EXPECT 1", "waiting for ACK 1", "delivered 0 · expects 1"], null, { sender: { 0: "sent" }, receiver: { 0: "delivered" } }),
      step("ACK 1 returns", "ACK 1 means every packet before sequence 1 has arrived.", ["ACK 1 RECEIVED", "ACK 1 ←", "EXPECT 1", "advance to seq 1", "expects 1"], () => animatePacket({ direction: "back", label: "ACK 1", type: "ack" }), { sender: { 0: "acked", 1: "next" }, receiver: { 0: "delivered" } })
    );
    return steps;
  }

  function gbnSteps(scenario) {
    const issue = scenario === "data-loss" || scenario === "corrupt";
    const startPackets = scenario === "reorder" ? [0, 2, 3] : [0, 1, 2, 3];
    const steps = [step("Pipeline DATA 0–3", "The sender fills its four-packet window without waiting between packets.", ["BASE 0 / NEXT 4", "PIPELINE →", "EXPECT 0", "base 0 · next 4", "expects 0"], () => Promise.all(startPackets.map((n) => animatePacket({ label: `DATA ${n}`, row: n - 1, lost: scenario === "data-loss" && n === 1, type: scenario === "corrupt" && n === 1 ? "corrupt" : "data" }))), { sender: { 0: "sent", 1: issue ? "lost" : "sent", 2: "sent", 3: "sent" } })];
    if (issue) {
      const corrupt = scenario === "corrupt";
      steps.push(
        step(corrupt ? "DATA 1 fails checksum" : "DATA 1 is missing", corrupt ? "The receiver discards corrupted DATA 1. DATA 2 and 3 are now out of order." : "The receiver accepts DATA 0, but the loss leaves sequence 1 as the first gap.", ["BASE 0 / NEXT 4", corrupt ? "1 CORRUPT" : "1 LOST", "EXPECT 1", "four packets outstanding", "delivered 0 · expects 1"], null, { sender: { 0: "sent", 1: "lost", 2: "sent", 3: "sent" }, receiver: { 0: "delivered" } }),
        step("DATA 2 and 3 are discarded", "A Go-Back-N receiver keeps only the next in-order packet. Each later arrival repeats cumulative ACK 1.", ["DUP ACK 1", "ACK 1 ←", "EXPECT 1", "base becomes 1", "discard 2,3 · expects 1"], () => Promise.all([animatePacket({ direction: "back", label: "ACK 1", type: "ack", row: -1 }), animatePacket({ direction: "back", label: "ACK 1", type: "ack", row: 1 })]), { sender: { 0: "acked", 1: "lost", 2: "sent", 3: "sent" }, receiver: { 0: "delivered" } }),
        step("Base timer expires", "GBN keeps one timer for the oldest unacknowledged packet: DATA 1.", ["TIMEOUT / BASE 1", "IDLE", "EXPECT 1", "timeout at base 1", "expects 1"], () => runTimer("BASE 1 TIMER"), { sender: { 0: "acked", 1: "lost", 2: "sent", 3: "sent" }, receiver: { 0: "delivered" } }),
        step("Go back to DATA 1", "The sender retransmits DATA 1, 2 and 3, including packets that crossed the channel earlier.", ["RETX 1–3", "PIPELINE →", "EXPECT 1", "retransmit from base", "expects 1"], () => Promise.all([1, 2, 3].map((n) => animatePacket({ label: `DATA ${n}`, type: "retry", row: n - 2 }))), { sender: { 0: "acked", 1: "active", 2: "active", 3: "active" }, receiver: { 0: "delivered" } }),
        step("Cumulative ACK 4", "After the retransmitted run arrives in order, one ACK advances the sender beyond all four packets.", ["BASE 4 / WINDOW OPEN", "ACK 4 ←", "EXPECT 4", "window slides to 4", "delivered 0–3"], () => animatePacket({ direction: "back", label: "ACK 4", type: "ack" }), { sender: { 0: "acked", 1: "acked", 2: "acked", 3: "acked" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } })
      );
      return steps;
    }
    if (scenario === "ack-loss") {
      steps.push(
        step("Receiver accepts DATA 0–3", "The receiver delivers the in-order run and emits cumulative ACK 1, ACK 2, ACK 3, and ACK 4 as its next expected sequence advances.", ["BASE 0 / NEXT 4", "DELIVERED", "EXPECT 4", "all four outstanding", "delivered 0–3"], null, { sender: { 0: "sent", 1: "sent", 2: "sent", 3: "sent" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } }),
        step("ACK path outage", "Every cumulative ACK is lost on the reverse path. The receiver is complete, but the sender has no evidence and its base remains 0.", ["BASE 0 / NEXT 4", "ACKS 1–4 LOST", "EXPECT 4", "base remains 0", "already delivered 0–3"], () => Promise.all([1, 2, 3, 4].map((n, i) => animatePacket({ direction: "back", label: `ACK ${n}`, type: "ack", lost: true, row: i - 1.5 }))), { sender: { 0: "sent", 1: "sent", 2: "sent", 3: "sent" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } }),
        step("Base timer expires", "Because no cumulative ACK advanced the window, the timer for the oldest unacknowledged packet DATA 0 expires.", ["TIMEOUT / BASE 0", "IDLE", "EXPECT 4", "timeout at base 0", "expects 4"], () => runTimer("BASE 0 TIMER"), { sender: { 0: "lost", 1: "sent", 2: "sent", 3: "sent" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } }),
        step("Retransmit DATA 0–3", "Go-Back-N repeats the whole unresolved window. The receiver recognizes every packet as a duplicate.", ["RETX 0–3", "DUPLICATES →", "EXPECT 4", "retransmit from base", "discard duplicates"], () => Promise.all([0, 1, 2, 3].map((n) => animatePacket({ label: `DATA ${n}`, type: "retry", row: n - 1 }))), { sender: { 0: "active", 1: "active", 2: "active", 3: "active" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } }),
        step("ACK path recovers", "The receiver repeats ACK 4 after the duplicate run. Duplicate suppression preserves one delivery while the cumulative ACK repairs sender state.", ["BASE 4 / WINDOW OPEN", "ACK 4 ←", "EXPECT 4", "window slides to 4", "expects 4"], () => animatePacket({ direction: "back", label: "ACK 4", type: "ack" }), { sender: { 0: "acked", 1: "acked", 2: "acked", 3: "acked" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } })
      );
      return steps;
    }
    if (scenario === "final-ack-loss") {
      steps.push(
        step("Receiver sends cumulative ACKs", "DATA 0–3 arrive in order. ACK 1, ACK 2, ACK 3, and ACK 4 report the advancing next expected sequence.", ["BASE 0 / NEXT 4", "ACKS 1–4 ←", "EXPECT 4", "ACKs returning", "delivered 0–3"], null, { sender: { 0: "sent", 1: "sent", 2: "sent", 3: "sent" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } }),
        step("Only ACK 4 is lost", "ACK 1–3 reach the sender and move its base to DATA 3. The final ACK disappears, so only DATA 3 remains unacknowledged.", ["BASE 3 / NEXT 4", "ACK 4 LOST", "EXPECT 4", "only DATA 3 outstanding", "already delivered 0–3"], () => Promise.all([1, 2, 3, 4].map((n, i) => animatePacket({ direction: "back", label: `ACK ${n}`, type: "ack", lost: n === 4, row: i - 1.5 }))), { sender: { 0: "acked", 1: "acked", 2: "acked", 3: "lost" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } }),
        step("Base 3 timer expires", "Go-Back-N times the oldest unacknowledged packet. Earlier ACKs narrowed the unresolved suffix to one packet.", ["TIMEOUT / BASE 3", "IDLE", "EXPECT 4", "timeout at base 3", "expects 4"], () => runTimer("BASE 3 TIMER"), { sender: { 0: "acked", 1: "acked", 2: "acked", 3: "lost" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } }),
        step("Retransmit only DATA 3", "The retransmission begins at base 3 and stops at nextseqnum 4. The receiver discards this duplicate payload.", ["RETX DATA 3", "DUPLICATE →", "EXPECT 4", "retry DATA 3", "discard duplicate 3"], () => animatePacket({ label: "DATA 3", type: "retry" }), { sender: { 0: "acked", 1: "acked", 2: "acked", 3: "active" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } }),
        step("Receiver repeats ACK 4", "The repeated cumulative ACK confirms every sequence below 4 and opens the sender's next window.", ["BASE 4 / WINDOW OPEN", "ACK 4 ←", "EXPECT 4", "window slides to 4", "expects 4"], () => animatePacket({ direction: "back", label: "ACK 4", type: "ack" }), { sender: { 0: "acked", 1: "acked", 2: "acked", 3: "acked" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } })
      );
      return steps;
    }
    if (scenario === "reorder") {
      steps.push(
        step("DATA 0 arrives; DATA 1 is delayed", "DATA 2 and 3 reach the receiver first, but GBN refuses to buffer them while sequence 1 is missing.", ["BASE 0 / NEXT 4", "REORDERED", "EXPECT 1", "packets 0–3 outstanding", "discard 2,3"], () => Promise.all([animatePacket({ direction: "back", label: "ACK 1", type: "ack", row: -1 }), animatePacket({ direction: "back", label: "ACK 1", type: "ack", row: 1 })]), { sender: { 0: "acked", 1: "sent", 2: "sent", 3: "sent" }, receiver: { 0: "delivered" } }),
        step("Delayed DATA 1 arrives", "The receiver can now deliver DATA 1, but the earlier copies of 2 and 3 were already discarded.", ["BASE 1 / NEXT 4", "DATA 1 →", "EXPECT 2", "base can reach 2", "delivered 0,1"], () => animatePacket({ label: "DATA 1" }), { sender: { 0: "acked", 1: "sent", 2: "sent", 3: "sent" }, receiver: { 0: "delivered", 1: "delivered" } }),
        step("Base 2 timer expires", "Reordering forced a timeout because GBN discarded the useful early arrivals of DATA 2 and 3.", ["TIMEOUT / BASE 2", "IDLE", "EXPECT 2", "timeout at base 2", "expects 2"], () => runTimer("BASE 2 TIMER"), { sender: { 0: "acked", 1: "acked", 2: "lost", 3: "sent" }, receiver: { 0: "delivered", 1: "delivered" } }),
        step("Retransmit DATA 2 and 3", "The remaining suffix is sent again and can now be accepted in order.", ["RETX 2–3", "PIPELINE →", "EXPECT 2", "retransmit from base 2", "expects 2"], () => Promise.all([2, 3].map((n, i) => animatePacket({ label: `DATA ${n}`, type: "retry", row: i - .5 }))), { sender: { 0: "acked", 1: "acked", 2: "active", 3: "active" }, receiver: { 0: "delivered", 1: "delivered" } }),
        step("Cumulative ACK 4", "The sender finally advances after the retransmitted suffix closes the in-order run.", ["BASE 4 / WINDOW OPEN", "ACK 4 ←", "EXPECT 4", "window slides to 4", "delivered 0–3"], () => animatePacket({ direction: "back", label: "ACK 4", type: "ack" }), { sender: { 0: "acked", 1: "acked", 2: "acked", 3: "acked" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } })
      );
      return steps;
    }
    steps.push(
      step("Receiver accepts the run", "Each in-order arrival advances the expected sequence number from 0 to 4.", ["BASE 0 / NEXT 4", "DELIVERED", "EXPECT 4", "waiting for cumulative ACK", "delivered 0–3"], null, { sender: { 0: "sent", 1: "sent", 2: "sent", 3: "sent" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } }),
      step("Cumulative ACK 4", "One ACK advances the sender base past all four packets and opens a new window.", ["BASE 4 / WINDOW OPEN", "ACK 4 ←", "EXPECT 4", "window slides to 4", "expects 4"], () => animatePacket({ direction: "back", label: "ACK 4", type: "ack" }), { sender: { 0: "acked", 1: "acked", 2: "acked", 3: "acked" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } })
    );
    return steps;
  }

  function srSteps(scenario) {
    const issue = scenario === "data-loss" || scenario === "corrupt";
    const startPackets = scenario === "reorder" ? [0, 2, 3] : [0, 1, 2, 3];
    const steps = [step("Pipeline DATA 0–3", "Selective Repeat pipelines packets and tracks each one independently.", ["WINDOW 0–3", "PIPELINE →", "EXPECT 0", "timers 0,1,2,3", "window 0–3"], () => Promise.all(startPackets.map((n) => animatePacket({ label: `DATA ${n}`, row: n - 1, lost: scenario === "data-loss" && n === 1, type: scenario === "corrupt" && n === 1 ? "corrupt" : "data" }))), { sender: { 0: "sent", 1: issue ? "lost" : "sent", 2: "sent", 3: "sent" } })];
    if (issue) {
      const corrupt = scenario === "corrupt";
      steps.push(
        step(corrupt ? "DATA 1 fails checksum" : "DATA 1 is missing", "The receiver retains useful DATA 2 and 3 while sequence 1 remains unresolved.", ["ACKS 0,2,3", corrupt ? "1 CORRUPT" : "1 LOST", "EXPECT 1", "only packet 1 missing", "buffer 2,3"], null, { sender: { 0: "acked", 1: "lost", 2: "acked", 3: "acked" }, receiver: { 0: "delivered", 2: "buffered", 3: "buffered" } }),
        step("Individual ACKs return", "ACK 0, ACK 2 and ACK 3 tell the sender exactly which transmissions succeeded.", ["ONLY 1 OUTSTANDING", "ACKS ←", "EXPECT 1", "timer 1 still running", "buffer 2,3"], () => Promise.all([0, 2, 3].map((n, i) => animatePacket({ direction: "back", label: `ACK ${n}`, type: "ack", row: i - 1 }))), { sender: { 0: "acked", 1: "lost", 2: "acked", 3: "acked" }, receiver: { 0: "delivered", 2: "buffered", 3: "buffered" } }),
        step("Timer 1 expires", "Only DATA 1 has an unresolved timer.", ["TIMEOUT / DATA 1", "IDLE", "EXPECT 1", "timeout for packet 1", "buffer 2,3"], () => runTimer("DATA 1 TIMER"), { sender: { 0: "acked", 1: "lost", 2: "acked", 3: "acked" }, receiver: { 0: "delivered", 2: "buffered", 3: "buffered" } }),
        step("Retransmit only DATA 1", "Selective Repeat avoids resending packets 2 and 3.", ["RETX DATA 1", "DATA 1 →", "EXPECT 1", "retransmit packet 1", "buffer 2,3"], () => animatePacket({ label: "DATA 1", type: "retry" }), { sender: { 0: "acked", 1: "active", 2: "acked", 3: "acked" }, receiver: { 0: "delivered", 2: "buffered", 3: "buffered" } }),
        step("Release the buffered run", "With the gap filled, the receiver delivers 1, 2 and 3 in order and ACKs DATA 1.", ["ALL ACKNOWLEDGED", "ACK 1 ←", "EXPECT 4", "window can advance", "delivered 0–3"], () => animatePacket({ direction: "back", label: "ACK 1", type: "ack" }), { sender: { 0: "acked", 1: "acked", 2: "acked", 3: "acked" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } })
      );
      return steps;
    }
    if (scenario === "ack-loss") {
      steps.push(
        step("ACK 2 is lost", "ACK 0, ACK 1 and ACK 3 arrive, but the sender still considers DATA 2 outstanding.", ["ONLY 2 OUTSTANDING", "ACK 2 LOST", "EXPECT 4", "timer 2 running", "delivered 0–3"], () => Promise.all([0, 1, 2, 3].map((n, i) => animatePacket({ direction: "back", label: `ACK ${n}`, type: "ack", row: i - 1.5, lost: n === 2 }))), { sender: { 0: "acked", 1: "acked", 2: "lost", 3: "acked" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } }),
        step("Timer 2 expires", "Per-packet state isolates recovery to the one acknowledgment that never arrived.", ["TIMEOUT / DATA 2", "IDLE", "EXPECT 4", "timeout for packet 2", "expects 4"], () => runTimer("DATA 2 TIMER"), { sender: { 0: "acked", 1: "acked", 2: "lost", 3: "acked" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } }),
        step("Retransmit only DATA 2", "The receiver detects a duplicate sequence number, does not deliver the payload again, and repeats ACK 2.", ["RETX DATA 2", "DUPLICATE", "EXPECT 4", "retry packet 2", "discard duplicate 2"], () => animatePacket({ label: "DATA 2", type: "retry" }), { sender: { 0: "acked", 1: "acked", 2: "active", 3: "acked" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } }),
        step("Repeated ACK 2 arrives", "The final independent acknowledgment clears packet 2 and lets the sender window advance.", ["WINDOW 4–7", "ACK 2 ←", "EXPECT 4", "window starts at 4", "expects 4"], () => animatePacket({ direction: "back", label: "ACK 2", type: "ack" }), { sender: { 0: "acked", 1: "acked", 2: "acked", 3: "acked" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } })
      );
      return steps;
    }
    if (scenario === "reorder") {
      steps.push(
        step("DATA 2 and 3 arrive early", "Selective Repeat accepts and buffers packets inside the receive window even while DATA 1 is delayed.", ["ACKS 0,2,3", "REORDERED", "EXPECT 1", "packet 1 unresolved", "buffer 2,3"], () => Promise.all([0, 2, 3].map((n, i) => animatePacket({ direction: "back", label: `ACK ${n}`, type: "ack", row: i - 1 }))), { sender: { 0: "acked", 1: "sent", 2: "acked", 3: "acked" }, receiver: { 0: "delivered", 2: "buffered", 3: "buffered" } }),
        step("Delayed DATA 1 arrives", "DATA 1 closes the only gap; no retransmission is needed because reordering is not loss.", ["ALL RECEIVED", "DATA 1 →", "EXPECT 4", "all packets acknowledged", "release 1,2,3"], () => animatePacket({ label: "DATA 1" }), { sender: { 0: "acked", 1: "sent", 2: "acked", 3: "acked" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } }),
        step("ACK 1 completes the window", "The sender now has individual evidence for every packet and advances to the next window.", ["WINDOW 4–7", "ACK 1 ←", "EXPECT 4", "window starts at 4", "expects 4"], () => animatePacket({ direction: "back", label: "ACK 1", type: "ack" }), { sender: { 0: "acked", 1: "acked", 2: "acked", 3: "acked" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } })
      );
      return steps;
    }
    steps.push(
      step("Receiver ACKs individually", "Every packet has its own acknowledgment and may complete independently.", ["ACKS 0–3", "ACKS ←", "EXPECT 4", "four ACKs arriving", "delivered 0–3"], () => Promise.all([0, 1, 2, 3].map((n, i) => animatePacket({ direction: "back", label: `ACK ${n}`, type: "ack", row: i - 1.5 }))), { sender: { 0: "sent", 1: "sent", 2: "sent", 3: "sent" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } }),
      step("Window advances", "The lowest outstanding sequence moves beyond 3.", ["WINDOW 4–7", "IDLE", "EXPECT 4", "window starts at 4", "expects 4"], null, { sender: { 0: "acked", 1: "acked", 2: "acked", 3: "acked" }, receiver: { 0: "delivered", 1: "delivered", 2: "delivered", 3: "delivered" } })
    );
    return steps;
  }

  function flowSteps(scenario) {
    if (scenario === "clean") return [
      step("Receiver advertises rwnd = 3", "Three free slots define how much new data the sender may place in flight.", ["CAN SEND 3", "WINDOW OPEN", "RWND 3", "usable window = 3", "3 free slots"], () => animatePacket({ direction: "back", label: "rwnd 3", type: "window" }), { sender: { 0: "next", 1: "next", 2: "next" } }),
      step("Sender transmits within rwnd", "The sender uses only the advertised capacity, even if its congestion window would permit more.", ["3 DATA UNITS SENT", "DATA →", "RWND 3", "three teaching units in flight", "application draining"], () => Promise.all([0, 1, 2].map((n) => animatePacket({ label: `DATA ${n}`, row: n - 1 }))), { sender: { 0: "sent", 1: "sent", 2: "sent" }, receiver: { 0: "buffered", 1: "buffered", 2: "buffered" } }),
      step("Application keeps draining", "Because the receiving process reads promptly, the available window remains open.", ["WINDOW OPEN", "APP READS", "RWND 3", "ready for more data", "3 free slots"], null, { sender: { 0: "acked", 1: "acked", 2: "acked", 3: "next" } }),
      step("Fresh window update", "The receiver confirms available space, so the sender can continue without a zero-window pause.", ["CAN CONTINUE", "rwnd 3 ←", "BUFFER SAFE", "usable window = 3", "no overflow"], () => animatePacket({ direction: "back", label: "rwnd 3", type: "window" }), { sender: { 0: "acked", 1: "acked", 2: "acked", 3: "next" } })
    ];
    const steps = [
      step("Receiver advertises rwnd = 3", "Three free buffer slots define how much new data the sender may place in flight.", ["CAN SEND 3", "WINDOW OPEN", "RWND 3", "usable window = 3", "3 free slots"], () => animatePacket({ direction: "back", label: "rwnd 3", type: "window" }), { sender: { 0: "next", 1: "next", 2: "next" } }),
      step("Sender fills the window", "A slow application leaves three segments in the receive buffer.", ["3 SEGMENTS IN FLIGHT", "DATA →", "RWND 0", "window fully used", "buffer full"], () => Promise.all([0, 1, 2].map((n) => animatePacket({ label: `DATA ${n}`, row: n - 1 }))), { sender: { 0: "sent", 1: "sent", 2: "sent" }, receiver: { 0: "buffered", 1: "buffered", 2: "buffered", 3: "blocked" } }),
      step("Zero window pauses the sender", "rwnd = 0 is explicit backpressure. Sending ordinary data now would overflow the receiver.", ["PAUSED", "rwnd 0 ←", "BUFFER FULL", "wait for window update", "application must read"], () => animatePacket({ direction: "back", label: "rwnd 0", type: "window" }), { sender: { 0: "sent", 1: "sent", 2: "sent", 3: "blocked" }, receiver: { 0: "buffered", 1: "buffered", 2: "buffered", 3: "blocked" } })
    ];
    if (scenario === "persist") {
      steps.push(
        step("Persist timer probes", "The sender periodically probes a zero window so a lost future update cannot deadlock the connection.", ["PERSIST PROBE", "1 BYTE →", "RWND 0", "persist timer active", "still full"], () => animatePacket({ label: "PROBE", type: "retry" }), { sender: { 0: "sent", 1: "sent", 2: "sent", 3: "blocked" }, receiver: { 0: "buffered", 1: "buffered", 2: "buffered", 3: "blocked" } }),
        step("Receiver repeats rwnd = 0", "The first probe finds no free space. The sender remains paused and schedules another probe.", ["PAUSED", "rwnd 0 ←", "BUFFER FULL", "back off persist timer", "still full"], () => animatePacket({ direction: "back", label: "rwnd 0", type: "window" }), { sender: { 0: "sent", 1: "sent", 2: "sent", 3: "blocked" }, receiver: { 0: "buffered", 1: "buffered", 2: "buffered", 3: "blocked" } }),
        step("Application drains two slots", "The receiving process finally creates free space, but the sender has not yet learned this.", ["STILL PAUSED", "APP READS", "RWND 2", "await probe or update", "2 free slots"], () => wait(duration(850)), { sender: { 0: "acked", 1: "acked", 2: "sent", 3: "blocked" }, receiver: { 2: "buffered" } }),
        step("Next probe reveals rwnd = 2", "The receiver's probe response repairs the state even if an ordinary window update was missed.", ["CAN SEND 2", "rwnd 2 ←", "RWND 2", "persist timer stops", "2 free slots"], () => animatePacket({ direction: "back", label: "rwnd 2", type: "window" }), { sender: { 2: "sent", 3: "next" }, receiver: { 2: "buffered" } })
      );
    } else {
      steps.push(step("Application drains two slots", "The receiving process creates two free slots and prepares a window update.", ["STILL PAUSED", "APP READS", "RWND 2", "await window update", "2 free slots"], () => wait(duration(850)), { sender: { 0: "acked", 1: "acked", 2: "sent", 3: "blocked" }, receiver: { 2: "buffered" } }));
      if (scenario === "update-loss") {
        steps.push(
          step("Window update is lost", "The receiver has space, but the rwnd = 2 advertisement disappears. Without a recovery rule, both sides could wait forever.", ["STILL PAUSED", "UPDATE LOST", "RWND 2", "sender still knows rwnd 0", "2 free slots"], () => animatePacket({ direction: "back", label: "rwnd 2", type: "window", lost: true }), { sender: { 0: "acked", 1: "acked", 2: "sent", 3: "blocked" }, receiver: { 2: "buffered" } }),
          step("Persist probe breaks the stalemate", "A small probe elicits the current window, preventing deadlock after a lost update.", ["PERSIST PROBE", "1 BYTE →", "RWND 2", "probe outstanding", "2 free slots"], () => animatePacket({ label: "PROBE", type: "retry" }), { sender: { 2: "sent", 3: "blocked" }, receiver: { 2: "buffered" } })
        );
      }
      steps.push(step("Window update resumes transfer", "rwnd = 2 permits two more segments. The sender still obeys receiver capacity.", ["CAN SEND 2", "rwnd 2 ←", "RWND 2", "usable window = 2", "2 free slots"], () => animatePacket({ direction: "back", label: "rwnd 2", type: "window" }), { sender: { 2: "sent", 3: "next" }, receiver: { 2: "buffered" } }));
    }
    steps.push(step("Sender transmits safely", "Flow control matches outstanding data to receiver capacity.", ["2 SEGMENTS SENT", "DATA →", "BUFFER SAFE", "obeying rwnd", "no overflow"], () => Promise.all([3, 4].map((n, i) => animatePacket({ label: `DATA ${n}`, row: i - .5 }))), { sender: { 0: "acked", 1: "acked", 2: "sent", 3: "sent" }, receiver: { 2: "buffered", 3: "buffered" } }));
    return steps;
  }

  function makeSteps() {
    if (lab.mode === "stopwait") return stopWaitSteps(lab.scenario);
    if (lab.mode === "gbn") return gbnSteps(lab.scenario);
    if (lab.mode === "sr") return srSteps(lab.scenario);
    return flowSteps(lab.scenario);
  }

  function addLog(title, caption, number = lab.index) {
    $$("#eventLog li").forEach((item) => item.classList.remove("active"));
    const item = document.createElement("li");
    item.className = "active";
    item.innerHTML = `<time>${String(number).padStart(2, "0")}</time><span><b>${title}.</b> ${caption}</span>`;
    const log = $("#eventLog");
    log.append(item);
    log.scrollTop = log.scrollHeight;
  }

  const scenarioLabel = () => scenarioOptions[lab.mode].find(([value]) => value === lab.scenario)?.[1] || "Normal delivery";

  function resetLab({ keepLog = false } = {}) {
    lab.playing = false;
    lab.busy = false;
    lab.index = 0;
    cancelMotion();
    lab.steps = makeSteps();
    $("#playLab").textContent = "▶ Auto play";
    $("#stepCounter").textContent = `STEP 0 / ${lab.steps.length}`;
    $("#stepTitle").textContent = "Sender is ready";
    $("#stageCaption").textContent = "Press Auto play or advance one network event at a time.";
    $("#scenarioStatus").textContent = "Ready to simulate";
    $("#scenarioHint").textContent = scenarioLabel();
    $("#scenarioDot").classList.remove("running", "complete");
    setStates(lab.mode === "flow" ? "READY / RWND ?" : "READY / SEQ 0", "IDLE", lab.mode === "flow" ? "BUFFER EMPTY" : "EXPECT 0", lab.mode === "flow" ? "waiting for rwnd" : "base 0 · next 0", lab.mode === "flow" ? "4 free slots" : "expects 0");
    setSlots("senderWindow");
    setSlots("receiverBuffer");
    if (!keepLog) {
      $("#eventLog").innerHTML = `<li class="active"><time>00</time><span><b>Ready.</b> ${lab.mode === "flow" ? "Receiver buffer is empty; sender awaits rwnd." : "Sender sequence = 0; receiver expects 0."}</span></li>`;
    }
  }

  function setMode(mode) {
    if (!modeCopy[mode]) return;
    lab.mode = mode;
    lab.scenario = scenarioByMode[mode];
    $$(".lab-tabs button").forEach((button) => {
      const selected = button.dataset.mode === mode;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-selected", String(selected));
    });
    const copy = modeCopy[mode];
    $("#modeTag").textContent = copy.tag;
    $("#modeTitle").textContent = copy.title;
    $("#modeText").textContent = copy.text;
    $("#modeRule").textContent = copy.rule;
    const select = $("#scenarioLab");
    select.replaceChildren(...scenarioOptions[mode].map(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      option.selected = value === lab.scenario;
      return option;
    }));
    resetLab();
  }

  async function advanceStep() {
    if (lab.busy) return;
    if (lab.index >= lab.steps.length) {
      lab.playing = false;
      $("#playLab").textContent = "↺ Replay";
      $("#scenarioStatus").textContent = "Scenario complete";
      $("#scenarioDot").classList.add("complete");
      return;
    }
    lab.busy = true;
    const item = lab.steps[lab.index];
    const number = lab.index + 1;
    $("#stepCounter").textContent = `STEP ${number} / ${lab.steps.length}`;
    $("#stepTitle").textContent = item.title;
    $("#stageCaption").textContent = item.caption;
    $("#scenarioStatus").textContent = item.title;
    $("#scenarioDot").classList.add("running");
    setStates(...item.states);
    setSlots("senderWindow", item.visual.sender);
    setSlots("receiverBuffer", item.visual.receiver);
    addLog(item.title, item.caption, number);
    if (item.action) await item.action();
    lab.index += 1;
    lab.busy = false;
    if (lab.index >= lab.steps.length) {
      $("#scenarioStatus").textContent = "Scenario complete";
      $("#scenarioDot").classList.remove("running");
      $("#scenarioDot").classList.add("complete");
    }
  }

  async function autoplay() {
    if (lab.playing) {
      lab.playing = false;
      $("#playLab").textContent = "▶ Resume";
      return;
    }
    if (lab.index >= lab.steps.length) resetLab();
    lab.playing = true;
    $("#playLab").textContent = "Ⅱ Pause";
    while (lab.playing && lab.index < lab.steps.length) {
      await advanceStep();
      if (lab.playing && lab.index < lab.steps.length) await wait(duration(500));
    }
    if (lab.index >= lab.steps.length) {
      lab.playing = false;
      $("#playLab").textContent = "↺ Replay";
    }
  }

  $$(".lab-tabs button").forEach((button) => button.addEventListener("click", () => setMode(button.dataset.mode)));
  $("#playLab").addEventListener("click", autoplay);
  $("#stepLab").addEventListener("click", async () => {
    lab.playing = false;
    $("#playLab").textContent = "▶ Auto play";
    await advanceStep();
  });
  $("#restartLab").addEventListener("click", () => resetLab());
  $("#scenarioLab").addEventListener("change", () => {
    lab.scenario = $("#scenarioLab").value;
    scenarioByMode[lab.mode] = lab.scenario;
    resetLab();
  });
  $("#speedLab").addEventListener("change", () => {
    $("#scenarioHint").textContent = `${$("#speedLab option:checked").textContent} animation speed`;
  });
  $("#clearLog").addEventListener("click", () => {
    $("#eventLog").innerHTML = "";
    addLog("Trace cleared", "Continue the scenario to record new events.", lab.index);
  });

  setMode("stopwait");
})();
