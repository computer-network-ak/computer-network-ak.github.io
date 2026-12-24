(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const paths = {
    book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
    play:'M5 4q0-2 2-1l14 8q2 1 0 2L7 21q-2 1-2-1Z',
    braces:'M8 2Q5 2 5 5v4q0 3-3 3 3 0 3 3v4q0 3 3 3M16 2q3 0 3 3v4q0 3 3 3-3 0-3 3v4q0 3-3 3',
    layers:'m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
    search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6',
    moon:'M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z',
    sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
    expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
    shrink:'M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6',
    menu:'M3 5h18M3 12h18M3 19h18', close:'m5 5 14 14M5 19 19 5',
    home:'m3 10 9-8 9 8v11h-7v-7h-4v7H3Z',
    apps:'M3 4h18v16H3ZM3 9h18M6 6.5h.1m3 0h.1',
    transport:'M3 7h18l-5-5M21 17H3l5 5',
    network:'M9 2h6v6H9ZM2 16h6v6H2Zm14 0h6v6h-6ZM12 8v4M5 16v-4h14v4',
    route:'M9 5A3 3 0 1 1 3 5a3 3 0 1 1 6 0Zm12 14a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM9 5h8a3.5 3.5 0 0 1 0 7H7a3.5 3.5 0 0 0 0 7h8',
    link:'m9 15 6-6M9 8l4-4a5 5 0 0 1 7 7l-4 4M8 9l-4 4a5 5 0 0 0 7 7l4-4',
    wifi:'M2 8Q12-1 22 8M5 12q7-6 14 0M8 16q4-4 8 0M12 20h.1',
    shield:'M12 2Q7 5 3 5q0 13 9 17 9-4 9-17-4 0-9-3Z',
    target:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-4 0a6 6 0 1 1-12 0 6 6 0 1 1 12 0Zm-4 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
    sparkle:'M10 4q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6m-3-3h6',
    time:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM10 2h4m-2 8v4l3 1',
    page:'M5 2h14v20H5ZM9 7h6M9 12h6M9 17h6',
    check:'m5 12 5 5 9-10', left:'m15 6-6 6 6 6',right:'m9 6 6 6-6 6',
    print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11h1',
    globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-8 10 0 20 8-10 0-20',
    replay:'M3 4v6h6M4 9a9 9 0 1 1 0 7',
    up:'m6 15 6-6 6 6',
    list:'M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1',
    bulb:'M9 17h6M10 21h4M9 17c0-3-4-4-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8M12 17v-6',
    pause:'M8 5v14m8-14v14'
  };
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
  document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
  $('mobile-tabs').innerHTML=document.querySelector('.tabs').innerHTML;

  const chapters=['Foundations','Application Layer','Transport Layer','Data Plane','Control Plane','Link Layer & LANs','Wireless & Mobile','Network Security'];
  const symbols=['home','apps','transport','network','route','link','wifi','shield'];
  const intro = [
    ['Your home network','What a computer network is',
      'A <b>computer network</b> lets devices share data. Here the printer’s <b>buffer</b> collects three parts of a photo.',
      'Turn off <b>Internet</b>. Try printing, then open the website.',
      'The printer is on your Wi-Fi. The website is outside your home network.'],
    ['Clients and servers','Requesting a page',
      'Your browser is a <b>client</b>. It asks a <b>server</b> for a page. The server looks up the file and replies.',
      'Both computers are <b>hosts</b> because they run network applications.',
      'One host can serve files while browsing another site.'],
    ['Signals on a link','Radio waves and light',
      'A <b>link</b> carries signals between neighboring devices. Wi-Fi uses radio waves, copper uses electrical signals and fiber uses light.',
      'Switch between radio and light. Follow the same six bits.',
      'The signal changes with the medium. The receiver recovers the same bits.'],
    ['Sharing a link','Why data travels in packets',
      'Dividing a photo into <b>packets</b> lets other traffic use the link between pieces.',
      'Each IP packet carries a destination address. Routers use it to choose the next hop.',
      'Add the call and count its turns between photo packets.'],
    ['What protocols do','An HTTP exchange',
      'A <b>protocol</b> defines the format and order of messages and how to respond.',
      'Here the browser sends HTTP GET. The server returns <b>200 OK</b> with the photo or 404 if the file is missing.',
      'A 404 still means a server received the request and replied.'],
    ['A network of networks','Local and remote paths',
      'Your <b>router</b> connects your home network to your provider’s network. Providers connect to other networks to form the <b>internet</b>.',
      'Routers forward packets one hop at a time using the destination IP address.',
      'A local website can also work without internet access.']
  ];
  const pad = n => String(n).padStart(2,'0');
  const key = l => l.chapter+'-'+l.slug;
  const url = (l,n=0) => '#/'+key(l)+'/'+(n+1);
  const reference = l => 'chapter'+l.chapter+'.html#'+l.slug;
  const read = k => { try {return JSON.parse(localStorage.getItem('cn-'+k));} catch {return null;} };
  const save = (k,v) => {try {localStorage.setItem('cn-'+k,JSON.stringify(v));} catch {}};
  const completed=new Set(read('completed') || []);
  let lesson, position, steps, paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const labDialog=$('lab-dialog');
  let stopLab;
  const labUrl=(l,step=2)=>url(l,step)+'/lab';
  labDialog.onclose=()=>{
    stopLab?.();
    if(location.hash.endsWith('/lab')){
      history.replaceState(null,'',url(lesson,position));
      document.querySelector('.lab-link')?.focus({preventScroll:true});
    }
    motion();
  };
  const panel=$('panel'), drawer=matchMedia('(max-width: 1100px), (max-height: 580px)');
  const lessonsFor = i=>courseLessons.filter(l=>l.chapter===i+1);
  const total=courseLessons.length;
  $('count').textContent=total+' lessons';

  function course() {
    $('contents').innerHTML=chapters.map((chapter,i)=>{
      const list=lessonsFor(i);
      return `<details ${lesson.chapter===i+1?'open':''}><summary>${icon('right')}${icon(symbols[i])}${pad(i+1)}. ${chapter}
      <small>${list.filter(l=>completed.has(key(l))).length}/${list.length}</small></summary>
      <ul>${list.map(l=>`<li><a href="${url(l)}" ${l===lesson?'aria-current="page"':''}><i class="${completed.has(key(l))?'done':''}">${completed.has(key(l))?icon('check'):''}</i>${l.title}</a></li>`).join('')}</ul></details>`;
    }).join('');
    progress();
    $('contents').querySelector('[aria-current]').scrollIntoView({block:'nearest'});
  }
  function showMenu(open) {
    document.body.classList.remove('focused');
    $('focus').innerHTML=icon('expand');
    $('focus').setAttribute('aria-pressed','false');
    const wasOpen=document.body.classList.contains('drawer');
    const modal=open && drawer.matches;
    document.querySelector('.top').inert=$('main').inert=modal;
    document.body.classList.toggle('drawer',modal);
    if(wasOpen&&!modal&&drawer.matches)$('menu').focus({preventScroll:true});
    motion();
    $('menu').setAttribute('aria-expanded',open && drawer.matches);
    document.querySelector('.curtain').hidden=!(open && drawer.matches);
    if (open) {
      const active=$('contents').querySelector('[aria-current]');
      active.closest('details').open=true;
      active.scrollIntoView({block:'nearest'});
      active.focus({preventScroll:true});
    }
  }
  // One clock drives the SVG and the seek control, including when the student scrubs.
  let duration=8, rate=1, elapsed=0, frame=0, lastTick=0, svg;
  function seek(seconds) {
    elapsed=seconds;
    mechanisms.sync($('experiment'),elapsed);
    svg.setCurrentTime(Math.min(duration-.001,elapsed));
    $('seek').value=Math.round(elapsed*100);
    $('seek').style.setProperty('--played',elapsed*100/duration+'%');
    $('seek').setAttribute('aria-valuetext',elapsed.toFixed(1)+' seconds of '+duration);
    $('clock').textContent='0:'+pad(Math.floor(elapsed))+' / 0:'+pad(duration);
  }
  function tick(now) {
    if(now-lastTick>30) {
      seek((elapsed+(now-lastTick)*rate/1000)%duration);
      lastTick=now;
    }
    frame=requestAnimationFrame(tick);
  }
  function motion() {
    cancelAnimationFrame(frame);
    if(!paused && !document.body.classList.contains('drawer') && !document.hidden && !panel.open && !labDialog.open) {
      lastTick=performance.now();
      frame=requestAnimationFrame(tick);
    }
    $('motion').innerHTML=icon(paused?'play':'pause');
    $('motion').title=(paused?'Play':'Pause')+' animation (Space)';
    $('motion').setAttribute('aria-label',$('motion').title);
  }
  document.addEventListener('visibilitychange',motion);
  panel.addEventListener('close',motion);
  mechanisms.addTranscript(document.querySelector('.player'),$('experiment'),
    ()=>$('figure-name').hidden?'Your home network':$('figure-name').textContent,
    ()=>{paused=true;motion();});
  $('seek').oninput=()=>{paused=true;motion();seek(Number($('seek').value)/100);};
  $('replay').onclick=()=>{paused=false;seek(0);motion();};
  $('speed').onclick=()=>{
    rate=rate===1?1.5:rate===1.5?2:rate===2?.5:1;
    $('speed').textContent=rate+'×';
    $('speed').setAttribute('aria-label',rate+' times playback speed. Change speed');
  };
  // Keep the inspected area centered while scaling. Native scrolling supports touch and keyboard.
  const viewport=$('diagram');
  let scale=1;
  function zoom(value) {
    const x=(viewport.scrollLeft+viewport.clientWidth/2)/viewport.scrollWidth;
    const y=(viewport.scrollTop+viewport.clientHeight/2)/viewport.scrollHeight;
    scale=value;
    viewport.style.setProperty('--zoom',value);
    viewport.scrollLeft=x*viewport.scrollWidth-viewport.clientWidth/2;
    viewport.scrollTop=y*viewport.scrollHeight-viewport.clientHeight/2;
    viewport.tabIndex=value>1?0:-1;
    $('zoom-out').disabled=value===1;
    $('zoom-in').disabled=value===3;
    $('zoom-reset').textContent=(value*100)+'%';
    $('pan-hint').hidden=value===1;
  }
  $('zoom-in').onclick=()=>zoom(scale+.5);
  $('zoom-out').onclick=()=>zoom(scale-.5);
  $('zoom-reset').onclick=()=>zoom(1);
  function enlarge(on) {
    const canvas=$('canvas');
    canvas.classList.toggle('large',on);
    zoom(1);
    document.body.classList.toggle('enlarged',on);
    for(const el of [document.querySelector('.top'),$('course'),$('guide'),$('controls'),document.querySelector('.intro')]) el.inert=on;
    $('enlarge').setAttribute('aria-pressed',on);
    $('enlarge').title=on?'Return to lesson':'Enlarge diagram';
    $('enlarge').setAttribute('aria-label',$('enlarge').title);
    $('enlarge').innerHTML=icon(on?'shrink':'expand');
    $('enlarge').focus({preventScroll:true});
  }
  $('enlarge').onclick=()=>enlarge(!$('canvas').classList.contains('large'));

  const extraChecks=[
    ['Which device requests the page?', 'The client', 'The web server', 'The browser acts as the client. It sends a request and the server responds.'],
    ['Which link carries radio waves?', 'Wi-Fi','Ethernet cable','Wi-Fi uses radio. The wired link here carries electrical signals.'],
    ['Where does a router look for the destination?', 'The IP header','The photo data','The IP header carries the address the router uses for forwarding.'],
    ['What does HTTP 200 OK tell the browser?', 'The request succeeded','The photo was missing','A successful GET can return the image with a 200 status. A missing resource could return 404.'],
    ['Who passes a packet between networks?', 'A router','A printer','The router checks the destination and chooses a next hop.']
  ];
  const webCheck=['Which trip needs your internet provider?','Visiting the remote website','Printing to the local printer','Both trips start on Wi-Fi. Only the website request has to leave your local network.'];
  const answers=new Map();
  const deck=courseLessons.flatMap(l=>[
    {lesson:l,question:l.check,step:0,id:key(l)+'-check'},
    {lesson:l,question:l.apply,step:l.number===1?0:2,id:key(l)+'-apply'}
  ]);
  [...extraChecks,webCheck].forEach((question,i)=>deck.push({
    lesson:courseLessons[0],question,step:(i+1)%intro.length,id:'intro-'+i
  }));
  const byPrompt=new Map(deck.map(card=>[card.question[0],card]));
  const storedReview=read('review');
  const review=new Set((Array.isArray(storedReview)?storedReview:[]).filter(id=>deck.some(c=>c.id===id)));
  function progress(){
    $('progress').innerHTML=`<button data-panel="Progress" aria-haspopup="dialog">
      <span class="row"><strong>Progress</strong><progress aria-label="Completed lessons" value="${completed.size}" max="${total}"></progress><small>${completed.size} / ${total}</small></span>
      ${review.size?'<span class="retry-count">'+review.size+' to review</span>':''}</button>`;
  }
  function drawQuestion(root,card,label,practice=false,onAnswer){
    const [prompt,yes,no,why]=card.question;
    const order=Array.from(prompt).reduce((sum,c)=>sum+c.codePointAt(0),0)%2;
    const choices=Boolean(order)!==practice?[yes,no]:[no,yes];
    root.setAttribute('aria-label',label);
    root.innerHTML=`<div class="row"><strong>${icon('target')}${label}</strong></div>
      <p>${prompt}</p><div class="options">${choices.map((answer,i)=>`<button><span>${'AB'[i]}</span>${answer}</button>`).join('')}</div>
      <div role="status" class="feedback" hidden></div>`;
    const buttons=[...root.querySelectorAll('button')];
    function select(index,show) {
      const correct=choices[index]===yes;
      answers.set(prompt,choices[index]);
      const feedback=root.querySelector('.feedback');
      buttons.forEach((b,i)=>{
        b.className=i!==index?'':correct?'right':'wrong';
        b.setAttribute('aria-pressed',i===index);
        b.firstElementChild.innerHTML=i===index?icon(correct?'check':'close'):'AB'[i];
      });
      feedback.hidden=false;
      feedback.classList.toggle('retry',!correct);
      feedback.innerHTML=correct?`<b>Correct.</b> ${why}`:`<b>Try again.</b> ${why}`;
      if(show){
        if(correct)review.delete(card.id);
        else review.add(card.id);
        save('review',[...review]);
        progress();
        onAnswer?.(correct);
        feedback.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      }
    }
    buttons.forEach((b,i)=>b.onclick=()=>select(i,true));
    if(!practice&&answers.has(prompt))select(choices.indexOf(answers.get(prompt)),false);
  }
  function quiz(){
    const first=lesson.number===1;
    const applying=first?position===0&&web&&!offline:position===2;
    const q=applying?lesson.apply:first&&position?extraChecks[position-1]:first&&web?webCheck:lesson.check;
    drawQuestion($('quiz'),byPrompt.get(q[0]),applying?'Apply it':'Quick check');
  }
  const reviewButton=()=>review.size?`<button class="review-button" data-practice="review">${icon('replay')} Retry ${review.size} question${review.size===1?'':'s'}${icon('right')}</button>`:'';
  function practice(mode){
    const chapter=Number(mode);
    const cards=deck.filter(c=>mode==='review'?review.has(c.id):c.lesson.chapter===chapter&&c.question===c.lesson.apply);
    if(!cards.length)return;
    $('panel-title').textContent=mode==='review'?'Try again':chapters[chapter-1]+' practice';
    let index=0;
    const step=()=>{
      const card=cards[index];
      if(!card) {
        $('results').innerHTML=`<div class="practice-end">${icon('check')}<strong>Round complete</strong><p>You worked through ${cards.length} question${cards.length===1?'':'s'}.</p></div>
          ${reviewButton()}<button class="review-button" data-panel="Exercises">More exercises ${icon('right')}</button>`;
        $('results').querySelector('button').focus();
        return;
      }
      $('results').innerHTML=`<section class="practice-question"></section>
        <div class="practice-nav"><a href="${url(card.lesson,card.step)}">${icon('book')} Review lesson</a>
        <button class="practice-next">${index===cards.length-1?'Finish':'Next question'} ${icon('right')}</button></div>`;
      const root=$('results').querySelector('.practice-question');
      const next=$('results').querySelector('.practice-next');
      next.disabled=true;
      drawQuestion(root,card,'Question '+(index+1)+' of '+cards.length,true,correct=>{
        next.disabled=!correct;
        quiz();
      });
      next.onclick=()=>{index++;step();};
      root.querySelector('button').focus();
      $('results').scrollTop=0;
    };
    step();
  }
  let web=false,offline=false,choice;
  $('connection').onclick=()=>{
    offline=!offline;
    render();
  };
  $('scenario').querySelectorAll('button').forEach((button,i)=>{
    button.onclick=()=>{
      if(web===(i===1))return;
      web=i===1;
      render();
    };
  });
  // A seen step is a visit, not a quiz score. Finish still marks the full lesson.
  function studyTools(first,reset){
    const id='steps-'+key(lesson);
    const visited=(Number(read(id))||0)|(1<<position);
    save(id,visited);
    const names=first?['Local connections and the internet','How a client requests a page','Radio, copper and fiber','How packets share a link','What an HTTP reply means','How routers reach other networks']:lesson.captions;
    const seen=i=>Boolean(visited&(1<<i));
    const totalSeen=names.filter((_,i)=>seen(i)).length;
    $('show-goals').setAttribute('aria-label','You’ll learn, '+totalSeen+' of '+names.length+' steps viewed');
    $('view-count').textContent=totalSeen+'/'+names.length;
    $('goals').innerHTML=
      names.map((name,i)=>`<a href="${url(lesson,i)}" ${i===position?'aria-current="step"':''}>
        <i class="${seen(i)?'seen':''}" aria-hidden="true">${seen(i)?icon('check'):''}</i>${name}</a>`).join('');
    function show(check){
      $('study').scrollTop=0;
      $('quiz').hidden=!check;
      $('goals').hidden=check;
      $('show-check').setAttribute('aria-pressed',check);
      $('show-goals').setAttribute('aria-pressed',!check);
    }
    $('show-check').onclick=()=>show(true);
    $('show-goals').onclick=()=>show(false);
    show(reset?position===steps.length-1:!$('quiz').hidden);
  }
  function render() {
    const [,id,n,mode]=location.hash.split('/');
    const old=lesson,oldPosition=position;
    const keepFocus=$('controls').contains(document.activeElement) && document.activeElement.id;
    lesson=courseLessons.find(l=>key(l)===id)||courseLessons[0];
    const first=lesson.number===1;
    const lab=networkLabs.find(lesson);
    if(labDialog.open&&mode!=='lab')labDialog.close();
    const tips=[lesson.prompt,lesson.example];
    steps=first?intro:lesson.captions.map((h,i)=>[h,h,lesson.text[i],'',tips[i]]);
    position=Math.max(0,Math.min(steps.length-1,parseInt(n,10)-1||0));
    if(id===key(lesson)||!read('last')) save('last',{key:key(lesson),step:position});
    if(old!==lesson) {course();web=false;offline=false;}
    if(old!==lesson||position!==oldPosition)choice=undefined;
    const home=first && position===0;
    $('scenario').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===Number(web)));
    $('connection').hidden=!home;
    $('connection').setAttribute('aria-checked',String(!offline));
    const [heading,,text,more,insight]=home && offline ? (web?[
      'The request stops here','','Your laptop can reach the <b>Wi-Fi router</b>, but the link to your provider is down.',
      'Keep <b>Internet</b> off and try <b>Print a photo</b>.',
      'A Wi-Fi connection alone cannot reach this remote server.'
    ]:[
      'Local printing still works','','The router relays the photo over home Wi-Fi. The printer’s <b>buffer</b> fills as each part arrives.',
      'Try <b>Open a website</b> with <b>Internet</b> off.',
      'The photo stays on your local network.'
    ]) : home && web ? [
      'Beyond your home','','Your browser requests a page. The router forwards the request through your <b>internet provider</b> to a remote server.',
      'Choose <b>Inside</b> and turn off <b>Internet</b>. Where does the request stop?',
      'Wi-Fi can still work when your provider’s link is down.'
    ] : steps[position];
    document.title=lesson.title+' · Computer Networks';
    $('title').textContent=lesson.title;
    $('subtitle').textContent=first?[
      web?'Where does a web request leave your home network?':lesson.subtitle,
      'How can the browser tell whether the server found the page?',
      'How can radio waves and light carry the same six bits?',
      'How can a voice call continue while a photo is uploading?',
      'What can a browser learn from the server’s reply?',
      'How does a router decide whether a request needs the internet?'
    ][position]:lesson.subtitle;
    $('chapter').innerHTML=icon(symbols[lesson.chapter-1])+chapters[lesson.chapter-1];

    $('detail').hidden=true;
    $('scenario').hidden=!home;
    $('figure-name').hidden=home;
    $('figure-name').innerHTML=icon('layers')+(first?steps[position][1]:heading);
    $('see-how').hidden=first||position!==0;
    $('see-how').href=url(lesson,2);
    $('see-how').textContent='Live example →';
    $('diagram').innerHTML=networkDiagram.render(lesson,position,web,offline,choice);
    svg=viewport.firstElementChild;
    const previousDuration=duration;
    duration=Number(svg.dataset.duration||8);
    $('seek').max=duration*100;
    mechanisms.bind($('experiment'),svg,home,value=>{choice=value;render();},t=>{paused=true;motion();seek(t);});
    const scenic=svg.classList.contains('landscape');
    $('canvas').classList.toggle('scenic',scenic);
    viewport.style.setProperty('--art',scenic?'url("'+svg.querySelector('image').getAttribute('href')+'")':'none');
    viewport.style.setProperty('--ratio',svg.viewBox.baseVal.width/svg.viewBox.baseVal.height);
    if(scale>1) zoom(1);
    svg.pauseAnimations();
    seek(paused&&old===lesson&&position===oldPosition?elapsed*duration/previousDuration:home?1.65:.83);
    motion();
    const changed=choice!==undefined&&!home&&svg.dataset.result;
    const prediction=!first && position===2 && svg.dataset.result;
    const reveal=prediction&&old===lesson&&position===oldPosition&&$('step').querySelector('.prediction')?.open;
    const tip=prediction
      ? `<details class="insight prediction" ${reveal?'open':''}><summary>${icon('right')}Check your prediction</summary>
           ${cutaways.outcomes(lesson)}</details>`
      : `<div class="insight">${icon('bulb')}<div><b>${changed?'Your experiment':first?'Remember':position===0?'Look closely':'Try it'}</b> ${changed?svg.dataset.result:insight}</div></div>`;
    const modeName=first?['Concept','How it works','How it works','How it works','Example','Overview'][position]:['Concept','How it works','Live example'][position];
    const example=home&&!choice?
      `<div class="route-note"><span>${offline?'Provider offline':'Connection paths'}</span><div class="${!web?'selected':''}">Laptop → Wi-Fi → Printer</div><div class="${web?'selected':''}">Laptop → Router ${offline?'× Offline':'→ ISP → Web'}</div></div>`:'';
    $('step').innerHTML=`<div class="row"><strong>Step ${position+1} of ${steps.length}</strong><span class="step-type">${modeName}</span></div>
      <h2>${heading}</h2><p>${text}</p>${more?`<p>${more}</p>`:''}
      ${example||tip}
      <div class="study-links">
      ${home?'<a class="more live-link" href="#/4-router/1">'+icon('network')+'Inside a router'+icon('right')+'</a>':''}
      ${lab?'<a class="more lab-link" href="'+labUrl(lesson,position)+'">'+icon('play')+'Try the experiment'+icon('right')+'</a>':''}
      <a class="more" href="${reference(lesson)}">${icon('book')}Read full lesson${icon('right')}</a></div>`;
    networkTerms($('step'),lesson.slug);
    quiz();
    studyTools(first,old!==lesson||position!==oldPosition);
    for(const panel of ['guide','step','study'])$(panel).scrollTop=0;
    const short=first?['The network','Devices','Links','Packets','Protocols','Internet']:['Concept','How it works','Live example'];
    const last=position===steps.length-1;
    $('controls').innerHTML=`<button class="summary" data-panel="Lesson steps" aria-label="Show lesson steps">${icon('list')}<span><small>Lesson ${lesson.number} of ${total}</small><b>${lesson.title}</b></span></button>
      <div class="steps">${steps.map((s,i)=>`<a href="${url(lesson,i)}" title="${s[0]}" aria-label="Step ${i+1}, ${s[0]}" ${i===position?'aria-current="step"':''} class="${i<position?'past':''}"><span>${i+1}</span>${i===position?'<b>'+short[i]+'</b>':''}</a>`).join('')}</div>
      <button id="prev" aria-label="Previous" title="Previous (←)" ${lesson.number===1 && !position?'disabled':''}>${icon('left')}</button>
      <button id="next" title="Next (→)">${last?'Finish':'Next'}${icon(last?'check':'right')}</button>`;
    $('prev').onclick=()=>move(-1);
    $('next').onclick=()=>move(1);
    if(keepFocus) $(keepFocus)?.focus({preventScroll:true});
    if(lab&&mode==='lab'){
      stopLab?.();
      stopLab=networkLabs.mount(labDialog,lab,chapters[lesson.chapter-1],icon);
      if(!labDialog.open)labDialog.showModal();
      motion();
    }
    if(!document.body.classList.contains('enlarged') && !$('canvas').contains(document.activeElement)) window.scrollTo(0,0);
  }
  function move(dir) {
    if(position+dir>=0 && position+dir<steps.length) location.hash=url(lesson,position+dir);
    else if(dir===1) {
      completed.add(key(lesson)); save('completed',[...completed]);
      if(lesson.number<total) location.hash=url(courseLessons[lesson.number]);
      else {course(); openPanel('Progress');}
    } else if(lesson.number>1) location.hash=url(courseLessons[lesson.number-2],lesson.number===2?intro.length-1:2);
  }
  const labs=[
    [1,'explore-switching','Compare packet and circuit switching'],[2,'socket-practice','Run a socket exchange'],
    [3,'explore-reliability','Simulate reliable transfer'],[4,'technical-walkthrough','Follow a router decision'],
    [5,'explore-routing-lab','Build a shortest-path tree'],[6,'explore-switch-lab','Watch a switch learn'],
    [7,'physical-animations','Explore radio signals'],[8,'technical-walkthrough','Follow a secure connection']
  ];
  function entry(href,label,section) {
    return `<a href="${href}"><div><small>${section}</small><strong>${label}</strong></div>${icon('right')}</a>`;
  }
  const {searchable,matches,find,aliases}=courseSearch(chapters);
  const referenceIndex=courseAnswers.map(([chapter,slug,question,answer])=>{
    const title=searchable(question+' '+slug);
    const full=searchable(title+' '+answer+' '+chapters[chapter-1]);
    return {chapter,slug,question,title,full};
  });
  function answerLinks(q){
    return referenceIndex.filter(a=>matches(a.full,q))
      .sort((a,b)=>Number(matches(b.title,q))-Number(matches(a.title,q)))
      .map(a=>entry('chapter'+a.chapter+'.html#'+a.slug,a.question,chapters[a.chapter-1]+' · Common question')).join('');
  }
  function search() {
    const q=searchable($('query').value.trim());
    if($('panel-title').textContent==='Reference'){
      const links=entry('topics.html','Browse all chapters','Course map')+
        chapters.map((c,i)=>entry('chapter'+(i+1)+'.html#master-reference',c,'Chapter '+pad(i+1))).join('');
      $('results').innerHTML=q?answerLinks(q)||'<p>No matching answers. Try MTU, DHCP or Wi-Fi.</p>':links;
      $('results').scrollTop=0;
      return;
    }
    if(!$('library-mode').hidden){
      const mode=[...$('library-mode').children].findIndex(b=>b.getAttribute('aria-pressed')==='true');
      if(mode===0){
        $('results').innerHTML=networkLabs.labs.map(spec=>{
          const l=courseLessons.find(l=>l.number===spec.lesson);
          const chapter=chapters[l.chapter-1];
          if(!matches(searchable([chapter,spec.title,spec.ask,l.title,spec.challenge,aliases[key(l)]||''].join(' ')),q))return '';
          return `<a class="lab-entry" href="${labUrl(l)}">${icon(symbols[l.chapter-1])}<div><small>${chapter}</small><strong>${spec.title}</strong></div>${icon('right')}</a>`;
        }).join('')||'<p>No matching experiments. Try Live examples.</p>';
        $('results').scrollTop=0;
        return;
      }
      const examples=mode===1;
      const entries=examples?courseLessons.map(l=>[url(l,l.number===1?0:2),l.number===1?'Print a photo or open a website':l.captions[2],l.title,chapters[l.chapter-1]+' '+l.text[2]]):
        labs.map(([n,id,name])=>['chapter'+n+'.html#'+id,name,chapters[n-1],'']);
      $('results').innerHTML=entries.filter(row=>matches(searchable(row.slice(1).join(' ')),q))
        .map(([href,title,section])=>entry(href,title,section)).join('')||'<p>No matches. Try a different topic.</p>';
      $('results').scrollTop=0;
      return;
    }
    const lessons=find(q)
      .map(({l})=>entry(url(l),l.title,chapters[l.chapter-1])).join('');
    $('results').innerHTML=lessons+(q?answerLinks(q):'')||'<p>No results. Try DNS, subnet or Wi-Fi.</p>';
    $('results').scrollTop=0;
  }
  $('library-mode').querySelectorAll('button').forEach(button=>button.onclick=()=>{
    for(const other of $('library-mode').children)other.setAttribute('aria-pressed',other===button);
    $('query').value='';
    search();
  });
  function openPanel(mode) {
    $('library-mode').hidden=mode!=='Playground';
    const searching=mode==='Search topics'||mode==='Playground'||mode==='Reference';
    const label=mode==='Reference'?'Search '+referenceIndex.length+' common questions':mode==='Playground'?'Search experiments and examples':'Search lessons and answers';
    $('query').placeholder=label+'…';
    $('query').setAttribute('aria-label',label);
    $('panel-title').textContent=mode;
    $('query').hidden=!searching;
    if(searching) {$('query').value='';search();}
    if(mode==='Lesson steps') $('results').innerHTML=steps.map((step,i)=>entry(url(lesson,i),step[1],'Step '+(i+1))).join('');
    if(mode==='Exercises') $('results').innerHTML=reviewButton()+chapters.map((c,i)=>
      `<section class="practice-chapter"><button data-practice="${i+1}">${icon(symbols[i])}${c} ${icon('right')}</button>
       <small>${lessonsFor(i).length} practice questions</small>
       <div><a href="chapter${i+1}.html#critical-questions">Animated problems</a><a href="chapter${i+1}.html#${i===2?'rapid-review':'review'}">Concept check</a></div></section>`).join('');
    if(mode==='Progress'){
      const last=read('last');
      const saved=courseLessons.find(l=>key(l)===last?.key&&Number.isInteger(last.step)&&last.step>=0&&last.step<(l.number===1?6:3));
      const pending=courseLessons.filter(l=>!completed.has(key(l)));
      $('results').innerHTML=`<p>You’ve finished ${completed.size} of ${total} lessons. This browser remembers completed lessons and questions to retry.</p>`+
        reviewButton()+(saved?entry(url(saved,last.step),saved.title,'Last studied · Step '+(last.step+1)):'')+
        pending.filter(l=>l!==saved).map(l=>entry(url(l),l.title,'Continue learning')).join('')+entry('topics.html','Review the course','All chapters');
    }
    if(!panel.open)panel.showModal();
    motion();
    $('results').scrollTop=0;
    if(searching) $('query').focus();
  }
  function theme(dark) {
    document.documentElement.classList.toggle('dark',dark);
    $('theme').innerHTML=icon(dark?'sun':'moon');
    $('theme').title=dark?'Light theme':'Dark theme';
    $('theme').setAttribute('aria-label',$('theme').title);
  }
  $('theme').onclick=()=>{const dark=!document.documentElement.classList.contains('dark'); theme(dark);save('dark',dark);};
  $('focus').onclick=()=>{
    const active=document.body.classList.toggle('focused');
    $('focus').innerHTML=icon(active?'shrink':'expand');
    $('focus').setAttribute('aria-pressed',active);
  };
  $('motion').onclick=()=>{paused=!paused;motion();};
  $('search').onclick=()=>openPanel('Search topics');
  $('query').oninput=search;
  document.querySelector('.skip').onclick=e=>{e.preventDefault(); $('main').focus();};
  $('menu').onclick=()=>showMenu(true);
  drawer.onchange=()=>showMenu(false);
  document.addEventListener('click',e=>{
    const target=e.target.closest('button,a,.curtain,[data-device]');
    if(!target) {if(e.target===panel) panel.close();return;}
    if(target.dataset.device) {
      paused=true;
      motion();
      const name=target.dataset.device;
      $('detail').querySelector('div').innerHTML='<b>'+name+'</b> '+target.dataset.note;
      $('detail').hidden=false;
    }
    if(target.closest('#detail')) $('detail').hidden=true;
    if(target.dataset.action==='course') showMenu(!target.closest('#mobile-tabs'));
    if(target.matches('.curtain,.course-title button,#course a,#mobile-tabs [data-panel]')) showMenu(false);
    if(target.closest('#progress'))showMenu(false);
    if(target.dataset.practice){practice(target.dataset.practice);return;}
    if(target.closest('.practice-question,.practice-next'))return;
    if(target.dataset.panel){openPanel(target.dataset.panel);return;}
    if(target.closest('#panel')&&!target.closest('#library-mode'))panel.close();
  });
  document.addEventListener('keydown',e=>{
    if(labDialog.open||document.querySelector('.stage-transcript[open]'))return;
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!panel.open) {e.preventDefault();openPanel('Search topics');return;}
    if(panel.open) {if(e.target===$('query') && e.key==='Enter') {e.preventDefault(); $('results').querySelector('a')?.click();}return;}
    if(e.key==='Escape') {
      if(!$('detail').hidden)$('detail').hidden=true;
      else if(document.body.classList.contains('enlarged'))enlarge(false);
      else if(document.body.matches('.drawer,.focused'))showMenu(false);
      return;
    }
    if(e.target===$('seek') || document.body.classList.contains('enlarged') && e.key.startsWith('Arrow'))return;
    if(e.metaKey||e.ctrlKey||e.altKey||document.body.classList.contains('drawer'))return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft') {e.preventDefault();move(e.key==='ArrowRight'?1:-1);}
    if(e.target.dataset.device && ['Enter',' '].includes(e.key)) {e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));}
    else if(e.key===' '&&!e.target.closest('button,summary,a')) {e.preventDefault();$('motion').click();}
  });
  addEventListener('hashchange',()=>{
    document.querySelector('.stage-transcript[open]')?.close();
    if(location.hash!=='#main')render();
  });
  addEventListener('pageshow',()=>theme(read('dark')));
  addEventListener('storage',e=>{if(!e.key||e.key==='cn-dark')theme(read('dark'));});
  theme(read('dark'));
  render();
  if(new URLSearchParams(location.search).has('playground')){
    const current=new URL(location.href);
    current.searchParams.delete('playground');
    history.replaceState(null,'',current);
    openPanel('Playground');
  }
})();
