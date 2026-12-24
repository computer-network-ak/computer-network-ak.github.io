// Render all steps with the same static scripts used by the browser.
import {existsSync,readFileSync,statSync} from 'node:fs';
import {Script,runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const site = new URL(existsSync(new URL('../dist/index.html',import.meta.url))?'../dist/':'../',import.meta.url);
const asset = name => readFileSync(new URL(name,site),'utf8');
for(const [,file] of asset('index.html').matchAll(/<script src="([^.]+\.js)/g))new Script(asset(file),{filename:file});
const {lessons,diagram,lookup} = runInNewContext(
  asset('lessons.js')+'\n'+asset('illustrations.js')+'\n'+asset('neighborhood.js')+'\n'+asset('studio.js')+'\n'+asset('cutaways.js')+'\n'+asset('mechanisms.js')+'\n'+asset('diagrams.js')+'\n({ lessons: courseLessons, diagram: networkDiagram, lookup: cutaways.lookup })'
);
let count=0, live=0;
function validateTimeline(svg,route){
  const choices=svg.match(/data-options="([^"]+)"/)[1].split('|');
  assert(choices.length===2 && choices.every(Boolean),route+' comparison options');
  assert(/data-result="[^"]+"/.test(svg),route+' prediction feedback');
  const stops=svg.match(/data-stops="([^"]+)"/)[1].split(',').map(Number);
  const seconds=Number(svg.match(/data-duration="([^"]+)"/)[1]);
  assert.equal(stops.length,6,route);
  const notes=svg.match(/data-notes="([^"]+)"/)[1].split('|');
  assert.equal(notes.length,6,route+' captions');
  assert(notes.every(Boolean),route);
  assert(stops.every((t,i)=>Math.floor(t*6/seconds)===i),route+' pause positions');
  for(const [,tag] of svg.matchAll(/<(animate(?:Transform)? [^>]+)\/>/g)){
    const times=tag.match(/keyTimes="([^"]*)"/)[1].split(';').map(Number);
    const values=tag.match(/values="([^"]*)"/)[1].split(';');
    assert.equal(times.length,values.length,route);
    assert(times[0]===0&&times.at(-1)===1,route);
    assert(times.every((t,i)=>!i||t>times[i-1]),route+' '+tag);
    assert(tag.includes('dur="'+seconds+'s"'),route);
  }
}
for(const [dst,bits,port] of [['10.1.2.0',24,3],['10.1.2.255',24,3],['10.1.8.7',16,2],['10.2.2.7',0,1]]){
  const selected=lookup(dst).winner;
  assert.equal(selected.bits,bits);
  assert.equal(selected.port,port);
}
const routes = new Set();
const questions = new Set();
const home = diagram.render(lessons[0],0);
const remote = diagram.render(lessons[0],0,true);
assert(home.includes('Explore Printer') && !home.includes('Explore Server'));
assert(remote.includes('Explore Server') && !remote.includes('Explore Printer'));
function checkAssets(svg, route) {
  const stages = svg.match(/data-steps="([^"]+)"/)?.[1].split('|');
  assert(stages,route+' needs named playback stages');
  const captions = svg.match(/data-notes="([^"]+)"/)?.[1].split('|') || [];
  const duration = Number(svg.match(/data-duration="([\d.]+)"/)?.[1]);
  assert.equal(captions.length,stages.length,route+' needs a caption for each stage');
  assert([...stages,...captions].every(s=>s.trim()),route+' empty label');
  assert(duration>0 && duration/stages.length>=2,route+' timeline');
  for(const [,seconds] of svg.matchAll(/<animate\w* (?=[^>]*keyTimes=)[^>]* dur="([\d.]+)s"/g)){
    assert.equal(Number(seconds),duration,route+' mismatched animation duration');
  }
  const buttons = svg.match(/class="device"/g) || [];
  const notes = svg.match(/data-note="[^"]+"/g) || [];
  assert((buttons.length || svg.includes('class="mechanism')) && buttons.length === notes.length, 'Missing description in '+route);
  for (const [,src] of svg.matchAll(/<image href="([^"]+)"/g)) {
    assert(statSync(new URL(src,site)).size>0,src);
  }
}
checkAssets(remote,'website');
assert(home.includes('Print buffer') && home.includes('paperSlot') && home.includes('Printed'));
assert(remote.includes('Page loaded') && !remote.includes('Print buffer'));
const call=diagram.render(lessons[0],3,false,false,true);
assert(call.includes('Waiting to send') && call.includes('Transmission order') && call.includes('Audio'));

const localOffline = diagram.render(lessons[0],0,false,true);
const webOffline = diagram.render(lessons[0],0,true,true);
assert(localOffline.includes('Local Wi-Fi works') && localOffline.includes('Explore Printer'));
assert(webOffline.includes('Offline') && !webOffline.includes('>Response<'));
checkAssets(webOffline,'offline website');
checkAssets(localOffline,'offline printing');
const examples = new Map([
  ['1-switching', ['Idle', 'Circuit switching']],
  ['1-layers', ['HTTP data','TCP','IP','MAC','FCS']],
  ['2-dns', ['Resolver','Authority','192.0.2.8']],
  ['3-reliability', ['Lost ACK','Retry data']],
  ['5-routing-lab', ['Cost 2','Cost 3','Cost 8']]
]);
for (const lesson of lessons) {
  const route = lesson.chapter+'-'+lesson.slug;
  assert(!routes.has(route), 'Duplicate route '+route);
  routes.add(route);
  for(const question of [lesson.check,lesson.apply]){
    assert.equal(question.length,4,route);
    assert(question.every(s=>s.trim().length>0),route);
    assert.notEqual(question[1],question[2],route);
    assert(!questions.has(question[0]),route+' repeats an earlier question');
    questions.add(question[0]);
  }
  assert(asset('chapter'+lesson.chapter+'.html').includes('id="'+lesson.slug+'"'), 'Missing section '+route);
  if (lesson.number>1) {
    assert(lesson.prompt.trim(),route);
    assert.equal(lesson.flow.length,3);
    assert.equal(lesson.captions.length,3);
    assert(lesson.links.every(Boolean) && lesson.example);
  }
  const steps = lesson.number === 1 ? 6 : 3;
  const scenes = new Set();
  for (let i=0;i<steps;i++) {
    const svg = diagram.render(lesson,i);
    assert(!/NaN|undefined|Infinity/.test(svg),route);
    checkAssets(svg,route);
    if(svg.includes('cutaway'))live++;
    if(i===2&&lesson.number>1)assert(svg.includes('cutaway'),route+' needs a live example');
    if(!i&&!svg.includes('cutaway'))assert(svg.includes('<animateMotion'),route);
    else {
      const variants=[false,true].map(choice=>diagram.render(lesson,i,false,false,choice));
      for(const result of variants){
        assert(!/NaN|undefined|Infinity/.test(result),route);
        assert(result.includes('data-options='),route);
        if(result.includes('cutaway')){
          validateTimeline(result,route);
          assert(result.includes('<animateTransform'),route);
          assert.equal(result.match(/data-steps="([^"]+)"/)[1].split('|').length,6,route);
        }else assert.equal((result.match(/<animate attributeName="opacity"/g)||[]).length,3,route);
        assert(!result.includes('<animateMotion'),route);
        checkAssets(result,route);
      }
      const drawing=s=>s.slice(s.indexOf('>')+1);
      if(i===2 && lesson.number>1){
        const results=variants.map(v=>v.match(/data-result="([^"]+)"/)[1]);
        assert.notEqual(results[0],results[1],route+' must explain both outcomes');
      }
      assert.notEqual(drawing(variants[0]),drawing(variants[1]),route+' needs two distinct outcomes');
      if(i===2)assert.notEqual(drawing(variants[0]),drawing(diagram.render(lesson,1,false,false,false)),route);
    }
    if (i===2) for (const label of examples.get(route)||[]) {
      assert(svg.includes(label),route+' should illustrate '+label);
    }
    scenes.add(svg);
    count++;
  }
  assert.equal(scenes.size,steps,route);
}
function compare(n,a,b,k=2){
  const render=choice=>diagram.render(lessons[n-1],k,false,false,choice);
  assert(render(false).includes(a),n+' expected '+a);
  assert(render(true).includes(b),n+' expected '+b);
}
// The opening lesson follows one photo across the application, link and network.
compare(1,'Browser displays the page','Server replied · file missing',1);
compare(1,'opposite phases','Light intensity',2);
compare(1,'three transmissions carry the photo','Audio gets two turns',3);
compare(1,'image/jpeg','text/plain',4);
compare(1,'Provider → site network','No internet connection needed',5);
// Student-visible consequences in the transport, delay and LAN experiments.
compare(4,'Last bit arrives after 6.2 ms','Last bit arrives after 5.12 ms',1);
compare(7,'Source port 51001 selects socket A','Source port 51002 selects socket B');
compare(8,'Wait for part 2','Resume at 40 ms');
compare(10,'The gap affects only the photo stream','A3 arrives → release A4 through A6',0);
compare(10,'Only stream A still waits in QUIC','both pages complete');
compare(15,'Browser receives the image data','Resolver receives the IP address');
compare(18,'ACK 1002 still asks','All five bytes are in order',1);
compare(19,'Both sides agree','server still waits',1);
compare(19,'The server receives ACK 51','The client repeats ACK 51',1);
compare(19,'FIN-WAIT-2','Server accepts the reset');
compare(20,'3 duplicate ACKs','Growth ≈ 1 segment per round',1);
compare(20,'After recovery → 4 ÷ 2 = 2 segments','ACK advances with each arrival',1);
compare(21,'CE · 11','Router leaves 10 unchanged',1);
compare(21,'ECE = 1','ECE = 0',1);
compare(21,'CWR = 1','CWR = 0',1);
compare(26,'62001 identifies the laptop','62002 identifies the phone',0);
compare(26,'laptop at 10.0.0.7:5100','phone at 10.0.0.8:5100');
compare(28,'Link success ≠ complete file','Complete photo → verify');
compare(40,'MAC G for this hop','MAC B and the IP');
compare(42,'Only the student printer','Only the staff server',0);
compare(42,'copies on A and C','one copy on B');
compare(44,'Without the IP, HTTPS cannot start','The browser displays the page');
compare(5,'Laptop → router','Router → server');
compare(37,'Wi-Fi frame','Ethernet frame');
compare(20,'Two arrive while one leaves','Arrivals match departures',0);
compare(21,'ACK · ECE','No congestion to report',0);
compare(43,'80 Mb are lost','20 Mb/s to spare',0);
compare(30,'2 + 4 = 6','2 + 9 = 11',0);
compare(31,'8 → 5','8 stays',0);
compare(32,'A forwards to B','A uses the direct link',0);
compare(33,'higher local preference','2 systems instead of 3');
compare(46,'4 levels','2 levels');
compare(50,'phone stays with A','Call transferred to B');
compare(56,'can read the delivered message','stores an encrypted message');
compare(58,'decrypts the tunnel traffic','HTTPS still protects');
compare(59,'decrypts the Wi-Fi frame','HTTPS protects');
compare(3,'Both links use 6','A uses 6 turns');
compare(9,'304 · no body','200 + new image');
compare(11,'Authority','Skip external queries');
compare(4,'90 Mb must wait','all 100 Mb');
compare(12,'saves a trip','One origin request');
compare(13,'The buffer empties','0.5 s to play');
compare(14,'HE plus LLO','One read supplies');
compare(18,'4 segments, two reads','5 segments, two reads');
compare(20,'8 more KB','52 more KB');
compare(17,'Retry data #7','ACK #7 arrives before');
compare(23,'Port 3 is the outgoing interface','Port 2 is the outgoing interface',0);
compare(23,'column 3','column 1',1);
compare(23,'One port needed two turns','Two packets leave in one turn');
compare(24,'3 sent, 1 lost','2 sent, 0 lost',0);
compare(35,'TTL falls to zero','Reduce TTL to 1',1);
compare(35,'All three probes','Hop 3 replies');
compare(36,'4.8 drops per second','0.3 drops per second');
compare(45,'−45 dBm','35 dB');
compare(43,'80 Mb lost','spare 20 Mb/s');
compare(24,'50 Mb lost','spare 20 Mb/s');
compare(25,'192.168.10.0/24','192.168.0.0/16');
compare(29,'Via B   ×','2 + 3 = 5');
compare(31,'Total cost = 5','Total cost = 8');
compare(38,'FCS matches','FCS mismatch');
compare(41,'Flood to ports 2 and 3','Send only on port 1');
compare(47,'No lease','Lease valid');
compare(57,'mismatch','name matches');
assert(diagram.render(lessons[0],0,true,true,true).includes('no working link'));
assert(diagram.render(lessons[0],0,false,true,true).includes('Same network'));
for(const web of [true,false]) for(const offline of [true,false]){
  validateTimeline(diagram.render(lessons[0],0,web,offline,true),'Home gateway');
}
console.log((live+1)+' six-stage views including the home gateway.');
console.log('PASS: '+routes.size+' lesson links, '+questions.size+' unique questions and '+count+' animated steps.');

// Exercise the real quiz selection and feedback logic in a small DOM stand-in.
// Keep this independent of animation timers, the network and local storage.
const tutorial = asset('tutorial.js');
const quizSource = tutorial.slice(tutorial.indexOf('  const extraChecks='),tutorial.indexOf('  let web=false'));
const answerButtons=[0,1].map(()=>({firstElementChild:{},setAttribute(){}}));
const feedback={classList:{toggle(){}},scrollIntoView(){}};
const quizPanel={
  setAttribute(){},querySelectorAll:()=>answerButtons,querySelector:()=>feedback
};
const renderQuiz=runInNewContext(quizSource+'\n( (l,p,w,o) => { lesson=l; position=p; web=w; offline=o; quiz(); } )',
  {icon:()=>'', $:id=>id==='quiz'?quizPanel:{},matchMedia:()=>({matches:true}),
   courseLessons:lessons,key:l=>l.chapter+'-'+l.slug,intro:Array(6),total:lessons.length,
   completed:new Set(),read:()=>null,save:()=>{}});
for(const l of lessons) {
  for(const apply of [false,true]) {
    const [question,answer,distractor,reason]=apply?l.apply:l.check;
    const render=()=>renderQuiz(l,l.number===1?0:apply?2:0,apply&&l.number===1,false);
    render();
    const html=quizPanel.innerHTML;
    for(const term of [question,answer,distractor])assert(html.includes(term),question);
    const right=Number(html.indexOf('</span>'+answer+'</button>') > html.indexOf('</span>'+distractor+'</button>'));
    answerButtons[1-right].onclick();
    assert.equal(answerButtons[1-right].className,'wrong',question);
    answerButtons[right].onclick();
    assert.equal(answerButtons[right].className,'right',question);
    assert(feedback.innerHTML.includes(reason),question);
    render();
    assert.equal(answerButtons[right].className,'right',question);
  }
}
// Visiting steps out of order must not fill the intervening checklist items.
const elements = {};
const visits = new Map();
const checklist=runInNewContext(tutorial.slice(tutorial.indexOf('  function studyTools('),tutorial.indexOf('  function render() {'))+
  '\n((l,k,reset)=>{lesson=l;position=k;steps=lesson.captions;studyTools(false,reset)})',{
    key:l=>l.chapter+'-'+l.slug, icon:()=>'',url:(l,k)=>l.slug+'/'+k,
    read:id=>visits.get(id),save:(id,value)=>visits.set(id,value),
    $:id=>elements[id]??={setAttribute(){}}
  });
checklist(lessons[1],0,true);
assert.equal(elements['view-count'].textContent,'1/3');
assert(elements.quiz.hidden && !elements.goals.hidden);
elements['show-check'].onclick();
checklist(lessons[1],0,false);
assert(!elements.quiz.hidden && elements.goals.hidden);
checklist(lessons[1],2,true);
assert.equal(elements['view-count'].textContent,'2/3');
assert(!elements.quiz.hidden);
elements['show-goals'].onclick();
assert(elements.quiz.hidden && !elements.goals.hidden);
checklist(lessons[2],1,true);
assert.equal(elements['view-count'].textContent,'1/3');
checklist(lessons[1],1,true);
assert.equal(elements['view-count'].textContent,'3/3');
const bankText=asset('critical-questions.js');
const bank=runInNewContext(bankText.slice(bankText.indexOf('const BANK'),bankText.indexOf('const escapeId'))+'\nBANK');
for(let n=1;n<=8;n++){
  assert.equal(bank[n].length,4);
  for(const item of bank[n]){
    assert(item.q && item.setup && item.answer && item.takeaway);
    assert(item.steps.length>=3 && item.steps.every(step=>step.length===3 && step.every(Boolean)),item.q);
  }
}
console.log('PASS: both answers, feedback and replay in 120 questions, and complete steps for 32 lab problems.');

// Practice reuses the lesson controls. Test every chapter and the retry queue
// without relying on browser storage or a network connection.
const answersForMock=()=>[0,1].map(()=>({firstElementChild:{},focus(){},setAttribute(){}}));
const nextQuestion={},practiceAnswers=answersForMock();
const practiceRoot={...quizPanel,querySelectorAll:()=>practiceAnswers,querySelector:s=>s==='button'?practiceAnswers[0]:feedback};
const resultRoot={querySelector:s=>s==='.practice-next'?nextQuestion:s==='.practice-question'?practiceRoot:{focus(){}}};
const tmpStore=new Map();
const ids={results:resultRoot,quiz:quizPanel,progress:{},'panel-title':{},query:{value:''},'library-mode':{hidden:true}};
const chapters=Array.from({length:8},(_,i)=>String(i+1));
const context={
  icon:()=>'', pad:n=>String(n).padStart(2,'0'), $:id=>ids[id],matchMedia:()=>({matches:true}),chapters,courseLessons:lessons,
  key:l=>l.chapter+'-'+l.slug,url:l=>'lesson-'+l.number,intro:Array(6),total:lessons.length,
  completed:new Set(),read:k=>tmpStore.get(k),save:(k,v)=>tmpStore.set(k,v),
  lesson:lessons[0],position:0,web:false,offline:false
};
const quizAPI=()=>runInNewContext(quizSource+'\n({practice,review})',context);
const {practice,review}=quizAPI();
let rounds=0;
for(let i=1;i<=8;i++){
  practice(String(i));
  for(const l of lessons.filter(l=>l.chapter===i)){
    const [prompt,yes,no]=l.apply;
    const html=practiceRoot.innerHTML;
    assert(html.includes(prompt),prompt);
    const right=Number(html.indexOf('</span>'+yes+'</button>')>html.indexOf('</span>'+no+'</button>'));
    assert.equal(nextQuestion.disabled,true);
    practiceAnswers[1-right].onclick();
    assert(nextQuestion.disabled&&review.size===1);
    assert.equal(tmpStore.get('review').length,1);
    practiceAnswers[right].onclick();
    assert(!nextQuestion.disabled&&review.size===0);
    nextQuestion.onclick();
    rounds++;
  }
  assert(resultRoot.innerHTML.includes('Round complete'));
}
assert.equal(rounds,60);
const searchSource=asset('answers.js')+'\n'+asset('course-search.js')+'\n'+tutorial.slice(tutorial.indexOf('  function entry('),tutorial.indexOf("  $('library-mode').querySelectorAll"));
const searchAPI=runInNewContext(searchSource+'\nsearch',{...context});
for(const [words,id] of [['DNS',11],['TCP',18],['UDP',16],['transmission control protocol',18],['subnet mask',25],['Wi-Fi backoff',47],['Dijkstra',31],['TCP window',20],['TLS certificate',57]]){
  ids.query.value=words;
  searchAPI();
  assert(resultRoot.innerHTML.startsWith('<a href="lesson-'+id+'">'),words+' has the wrong first result');
}
ids['panel-title'].textContent='Reference';
const faq=runInNewContext(asset('answers.js')+'\ncourseAnswers');
for (const [chapter,slug,question] of faq){
  ids.query.value=question;
  searchAPI();
  assert(resultRoot.innerHTML.includes('chapter'+chapter+'.html#'+slug+'"'),slug);
  assert(asset('chapter'+chapter+'.html').includes('id="'+slug+'"'),slug);
}
ids['panel-title'].textContent='Playground';
ids['library-mode']={hidden:false,children:[{getAttribute:()=> 'true'}]};
const testLab=runInNewContext(searchSource+'\nsearch',{...context,networkLabs:{labs:[{lesson:18,title:'Test',ask:'',challenge:''}]},labUrl:()=>'/lab',symbols:[]});
ids.query.value='transmission control protocol';
testLab();
assert(resultRoot.innerHTML.includes('href="/lab"'));
console.log('PASS: practice, retry tracking, topic search, lab aliases and '+faq.length+' searchable answers.');
