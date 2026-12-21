const networkDiagram = (() => {
  const iris='#6150d7',teal='#068976',orange='#ea6e27',red='#cf4056';
  const ink='var(--ink)',muted='var(--muted)',line='var(--line)',paper='var(--card)';
  const lavender='#e4e1ff',mint='#caf1e6',peach='#ffdfbe',rose='#ffe1e5',ice='#d5ebff';
  const palette=[lavender,mint,ice,peach,'#f4e2ff'];
  const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const g=(x,y,markup,tx='')=>`<g transform="translate(${x} ${y}) ${tx}">${markup}</g>`;
  const path=(d,c,width=3,fill='none',dash='')=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${width}" stroke-dasharray="${dash||'none'}"/>`;
  const rect=(x,y,w,h,fill,r=10,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const text=(x,y,s,size=21,c=ink,weight=650)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${weight}" fill="${c}">${escape(s)}</text>`;
  function pill(x,y,s,fill=paper,size=19,w=Math.max(66,s.length*size*.56+27)) {
    return rect(x-w/2,y-19,w,38,fill,12,fill===paper?line:'none')+text(x,y+size*.34,s,size,fill===paper?ink:'#222540');
  }
  function tile(x,y,w,h,s,fill,size=20) {
    return rect(x-w/2,y-h/2+4,w,h,'#39387523')+rect(x-w/2,y-h/2,w,h,fill)+text(x,y+size*.34,s,size,'#252843',700);
  }
  const descriptions={
    laptop:'A computer at the edge of the network. Its applications create and use data.',
    desktop:'An end device that runs applications and receives data through its network interface.',
    switch:'A forwarding device reads packet or frame headers and selects an outgoing link.',
    phone:'A wireless device uses radio signals to reach an access point or cell tower.',
    router:'A home gateway connects devices over Wi-Fi and routes traffic to other networks.',
    server:'A computer that listens for requests and provides a service to clients.',
    globe:'Many separately managed networks exchange traffic using IP.',
    printer:'A local printer can accept a job over Wi-Fi without a connection to the Internet.',
    packets:'A header carries control information. The payload contains the data being delivered.',
    lock:'The protection shown here applies only within the marked part of the path.',
    tower:'The base station coordinates radio resources for the devices in its cell.',
    envelope:'Applications agree on the meaning and format of the messages they exchange.',
    sensor:'A small connected device can sleep between readings to conserve battery power.'
  };
  function inspect(name,note,art) {
    return `<g class="device" data-device="${escape(name)}" data-note="${escape(note)}" role="button" tabindex="0" aria-label="Explore ${escape(name)}">${art}</g>`;
  }
  function image(kind,x,y,w) {
    return `<image href="art/${kind}.webp" x="${x-w/2}" y="${y-.45*w}" width="${w}" height="${.9*w}" />`;
  }
  function base(x,y,w) {
    return `<ellipse cx="${x}" cy="${y}" rx="${w*.46}" ry="${w*.07}" fill="url(#device-shadow)"/>`;
  }
  function node(x,y,kind,name,w=148,note=descriptions[kind]) {
    const ground=y+w*(kind==='switch'?.23:.36);
    return inspect(name,note,base(x,ground,w)+image(kind,x,y,w)+text(x,ground+29,name,Math.min(22,246/name.length)));
  }
  function track(d,c=iris,dashed=false,width=4) {
    return path(d,c,width,'none',dashed?'8 10':'');
  }
  function arrow(x,y,u,v,c=iris,dashed=false) {
    const angle=Math.atan2(v-y,u-x)*180/Math.PI;
    return track(`M${x} ${y}L${u} ${v}`,c,dashed)+
      g(u,v,path('M-13-8 0 0-13 8',c,4),`rotate(${angle})`);
  }
  function cube(color) {
    return path('M-12-6 0-13 12-6V7L0 14-12 7Z','#fff',2,color)+
      path('M-11-6 0-12 11-6 0 1Z','none',0,'#ffffff66')+path('M0 1 11-6V7L0 13Z','none',0,'#00000029');
  }
  // Normalized interval inside one cycle. Avoid showing a waiting packet
  // at a destination before it is actually sent.
  function travel(d,c=iris,start=0,end=1,item=cube(c)) {
    // Absolute key times keep the cursor on the same event after replay or seeking.
    const times=[0,...(start>0?[start]:[]),end,...(end<1?[1]:[])];
    const keys=times.join(';');
    const points=times.map(t=>+(t>=end)).join(';');
    const visible=times.map(t=>+(t>=start&&t<end)).join(';');
    const clock=`dur="8s" repeatCount="indefinite" keyTimes="${keys}"`;
    return `<g pointer-events="none"><animate attributeName="opacity" ${clock} calcMode="discrete" values="${visible}"/><animateMotion path="${d}" ${clock} keyPoints="${points}" calcMode="linear"/>${item}</g>`;
  }
  function send(x,y,u,v,c=iris,a=0,b=1,dashed=false) {
    return arrow(x,y,u,v,c,dashed)+travel(`M${x} ${y}L${u} ${v}`,c,a,b);
  }
  const defs=`<defs>
    <radialGradient id="device-shadow"><stop stop-color="#242350" stop-opacity=".26"/><stop offset="1" stop-color="#242350" stop-opacity="0"/></radialGradient>
    <filter id="lift" x="-40%" y="-40%" width="180%" height="200%"><feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#243560" flood-opacity=".16"/></filter>
    <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#79c4ff"/><stop offset="1" stop-color="#b3e7ff"/></linearGradient>
  </defs>`;
  function photo() {
    return rect(0,0,100,60,'url(#sky)',3)+dot(75,16,8,'#ffda71')+
      path('M0 36 18 18 39 45 60 25 82 43 100 33V59H0Z','none',0,'#3568cf')+
      path('M4 45 39 10 73 45Z','none',0,'#152947')+
      path('M25 24 39 10 52 24 40 20 35 24 30 22Z','none',0,'white')+
      rect(0,45,100,15,'#47bed3',1)+path('M0 30 39 45 0 54ZM57 60 100 43V60Z','none',0,'#249878');
  }

  // A scene is drawn in the same 720 x 480 space as its overlay, so labels and
  // route geometry remain registered while resizing, zooming or scrubbing.
  const artwork=name=>`<image href="art/${name}.webp" width="720" height="480"/>`;
  function marker(name,description,area,x,y,n,width,caption=name) {
    const w=width/2;
    const badge=rect(-w,-22,width,44,'#fff',22,'#e5e8f5')+
      dot(-w+23,0,16,'#5039ca')+text(-w+23,6,n,18,'white',780)+text(16,7,caption,20,'#142039',760);
    return inspect(name,description,rect(...area,'transparent')+
      g(x,y,'<g filter="url(#lift)">'+badge+'</g>'));
  }
  function lane(d,c='#5334d4'){
    return path(d,'#ffffffdc',10)+path(d,c,6)+path(d,'#ffffffad',2,'none','4 12');
  }
  function beacon(x,y,c='#583ae1'){
    return g(x,y,`<circle r="10" fill="none" stroke="${c}" stroke-width="3"><animate attributeName="r" values="9;23" dur="1.6s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.6s" repeatCount="indefinite"/></circle>`+dot(0,0,10,'white')+dot(0,0,6,c));
  }
  function homeOffice(offline){
    const up='M148 180V143Q148 92 201 92H271';
    const down='M454 92H510Q561 92 561 143V209';
    const photoCard=`<g filter="url(#lift)">${rect(-38,-27,76,54,'white',8)}
      <svg x="-33" y="-22" width="66" height="44" viewBox="122 425 372 242" preserveAspectRatio="xMidYMid slice" overflow="hidden"><image href="art/studio.webp" width="1536" height="1024"/></svg></g>`;
    return artwork('studio')+lane(up)+lane(down)+beacon(148,180)+beacon(271,92)+beacon(454,92)+beacon(561,209)+
      marker('Laptop','Your laptop sends the photo to the printer’s local address over Wi-Fi.',[41,182,217,193],151,382,1,132)+
      marker('Router','The Wi-Fi access point inside the router relays the data. This job stays on the local network.',[278,12,168,120],360,165,2,192,'Wi-Fi router')+
      marker('Printer',descriptions.printer,[444,215,253,157],566,383,3,134)+
      travel(up,iris,0,.5,photoCard)+travel(down,iris,.5,1,photoCard)+
      (offline?g(356,228,pill(0,0,'Local Wi-Fi works',mint,18,182)):'');
  }
  function internet(step,web=false,offline=false) {
    const out='M162 120C175 54 224 46 288 83';
    const last='M438 85C502 45 558 71 571 155';
    const reply='M571 155C558 71 502 45 438 85';
    const back='M288 83C224 46 175 54 162 120';
    const bubble=(c,label)=>`<g filter="url(#lift)">${rect(-54,-19,108,38,c,19,'white')}${text(0,6,label,18,'white',740)}</g>`;
    const request=bubble('#5236cd','Request'),page=bubble('#007362','Response');
    const unavailable=offline?rect(0,0,720,480,'#11234365',0):'';
    return artwork('network-bay')+unavailable+
      (offline?path('M162 120C175 54 224 46 288 83','white',4,'none','6 11')+
        travel('M162 120Q170 78 205 67',red,0,.34,cube(red))+dot(205,67,21,'#cb234b')+
        g(205,67,path('M-7 -7L7 7M7 -7L-7 7','white',4)):
        lane(out)+lane(last)+beacon(162,120)+beacon(571,155)+beacon(288,83)+beacon(438,85)+
        travel(out,iris,0,.25,request)+travel(last,iris,.25,.5,request)+
        travel(reply,teal,.5,.75,page)+travel(back,teal,.75,1,page))+
      marker('Laptop','Your browser sends a request through your home gateway.',[15,120,263,268],144,407,1,145,'Home')+
      marker('Internet','Your provider passes packets to other networks until they reach the website.',[267,13,186,185],360,226,2,192,web?'Internet':step?'ISP networks':'Your ISP')+
      marker('Server','The server sends the requested content back to the browser.',[448,159,258,221],571,407,3,181,'Web server')+
      (offline?g(360,312,bubble('#b41d3c','Offline')):'');
  }
  function handover(step) {
    const a='M151 208Q262 183 335 275',b='M384 275Q464 184 570 208';
    const old=step===0,change=step===1;
    return artwork('cellular')+
      path(a,'white',4,'none','6 10')+path(b,'white',4,'none','6 10')+
      (old||change?lane(a)+travel(a,iris,0,change?.5:1):'')+
      (!old?lane(b,'#008373')+travel(b,teal,change?.5:0,1):'')+
      marker('Cell A',descriptions.tower,[34,171,219,204],142,403,1,128)+
      marker('Phone','The network uses measurements from your phone to decide when to change cells.',[307,245,106,111],360,405,2,134)+
      marker('Cell B',descriptions.tower,[461,171,228,214],571,403,3,128)+
      phase(0,3,pill(360,194,'Using cell A',paper,19))+
      phase(1,3,path(b,teal,5,'none','7 8')+pill(360,194,'Measure B',mint,19))+
      phase(2,3,path(b,teal,5,'none','7 8')+pill(360,194,'Report to A',peach,19))+
      travel('M570 208Q464 184 384 275',teal,1/3,2/3,dot(0,0,9,teal))+
      travel('M335 275Q262 183 151 208',iris,2/3,1,pill(0,0,'A, B',peach,16));
  }
  function accessLink() {
    return node(102,186,'laptop','Laptop',183)+node(359,186,'router','Gateway',181)+
      node(616,186,'globe','ISP',184,'Your internet service provider connects your gateway to other networks.')+
      send(188,185,282,185,iris,0,.47,true)+send(446,185,535,185,teal,.48,1)+
      pill(221,86,'Wi-Fi',lavender,21)+pill(497,86,'Fiber',mint,21)+
      repeat(3,i=>g(140+i*31,384,path(`M0 -${16+i*12}q${23+i*13} ${16+i*12} 0 ${32+i*24}`,iris,6)))+
      rect(438,365,184,36,'#82ced4',14)+rect(425,376,210,14,'#20577b',7)+
      travel('M429 383H632',teal,0,1,rect(-13,-4,26,8,'#fbfc93',4))+
      text(183,458,'Radio waves',21)+text(530,458,'Pulses of light',21);
  }
  function links() {
    return node(97,205,'phone','Phone',170)+node(360,196,'router','Gateway',187)+node(620,197,'desktop','Desktop',182)+
      send(149,205,265,205,iris,0,.48,true)+send(454,205,534,205,teal,.49,.99)+
      pill(208,106,'Wi-Fi',lavender)+pill(519,106,'Ethernet',mint)+
      repeat(3,i=>g(156+i*30,395,path(`M0 -${16+i*12}q${23+i*13} ${16+i*12} 0 ${32+i*24}`,iris,6)))+
      g(531,395,rect(-69,-9,87,18,'#65758c')+rect(0,-18,51,36,'#a0b8c4',5)+repeat(6,i=>rect(27,-14+i*5,23,3,'#ffca69',1)));
  }
  function photoPackets() {
    const picture=(x,y)=>g(x,y,rect(-7,-7,114,74,'white',6,line)+photo(),'scale(1.35)');
    const chunk=i=>rect(-47,-25,94,50,palette[i])+rect(-44,-22,24,44,'white',6)+
      text(-32,7,i+1,18,'#182443')+`<svg x="-15" y="-18" width="56" height="36" viewBox="0 ${i*20} 100 20" preserveAspectRatio="none" overflow="hidden">${photo()}</svg>`;
    return picture(47,105)+picture(538,105)+text(115,72,'One photo',23)+text(604,72,'Reassembled',23)+
      repeat(3,i=>{
        const y=84+i*68;
        return arrow(203,144,297,y)+arrow(423,y,515,144,teal)+g(360,y,chunk(i));
      })+node(95,360,'laptop','Sender',153)+node(625,360,'server','Receiver',152)+
      arrow(176,352,544,352)+repeat(3,i=>travel('M202 352H516',iris,i*.31,i*.31+.32,chunk(i)))+
      text(360,427,'Packet number + photo data',21);
  }
  // Arrows encode the sender explicitly. A dot represents a local action.
  const exchanges={
    clients:['> May I have this page?','< Here is the page'],
    http:['> GET /photo.jpg','< 200 OK + image','· Cache the image'],
    cache:['> GET + If-None-Match','< 304 Not Modified','· Use cached copy'],
    programming:['> Send “hello”','< Echo “hello”'],
    udp:['> DNS query over UDP','< DNS answer over UDP'],
    retry:['> Query 1','· Timeout','> Query 2'],
    handshake:['> SYN','< SYN + ACK','> ACK'],
    close:['> FIN · done sending','< ACK','< More data','< FIN + ACK','> Final ACK'],
    reliability:['> Data #1','< ACK #1','> Data #2'],
    resend:['> Data #1','! Lost ACK','> Retry data #1','< ACK #1'],
    authentication:['> Request access','< Fresh challenge','> Signed response','< Access granted'],
    tls:['> ClientHello','< ServerHello','< Certificate + proof','< Server Finished','> Client Finished'],
    ethernet:['> Who has 192.168.1.1?','< My MAC ends in A4','> Frame to …:A4'],
    wifi:['> Join Wi-Fi','< Associated','> Request IP address','< Address assigned'],
    icmp:['> Echo request','< Echo reply']
  };
  // Inactive rows remain readable, while the cursor, active row and packet
  // use the same time boundaries in both players.
  function phase(index,count,markup) {
    const t=index/count,end=(index+1)/count;
    const times=[0,...(index?[t]:[]),end,...(end<1?[1]:[])];
    const values=times.map(v=>v>=t&&v<end?1:0);
    return `<g pointer-events="none" opacity="0"><animate attributeName="opacity" dur="8s" repeatCount="indefinite" calcMode="discrete" keyTimes="${times.join(';')}" values="${values.join(';')}"/>${markup}</g>`;
  }
  function exchange(name,step,description) {
    const rows=exchanges[name],n=rows.length;
    const left=name==='wifi'?'Station':name==='ethernet'?'Host':['http','cache'].includes(name)?'Browser':'Client';
    const right=name==='wifi'?'Home gateway':name==='ethernet'?'Gateway':['udp','retry'].includes(name)?'DNS server':'Server';
    const titles={clients:'Page request',http:'HTTP',cache:'HTTP cache',programming:'Echo',udp:'DNS over UDP',retry:'Timeout',handshake:'TCP setup',close:'TCP close',reliability:'Stop and wait',resend:'Lost ACK',ethernet:'IPv4 · ARP',authentication:'Sign-in',wifi:'Joining Wi-Fi',icmp:'Ping',tls:'TLS 1.3'};
    return rect(21,20,678,440,paper,26,line)+
      rect(33,31,181,419,'#806bea10',19)+rect(506,31,181,419,'#0ca88d10',19)+
      node(123,91,name==='wifi'?'phone':'laptop',left,164)+node(597,89,right.includes('ateway')?'router':'server',right,160)+
      text(360,92,titles[name],26,ink,800)+text(360,122,'Time flows down ↓',18,muted,550)+
      track('M123 198V443M597 198V443','#a4adc4',true,2)+
      rows.map((row,i)=>{
        const type=row[0],lost=type==='!',reply=lost||type==='<',local=type==='·';
        const y=228+i*198/(n-1),x=reply?597:123,u=lost?198:reply?123:597;
        const c=lost?red:reply?teal:iris;
        const w=Math.max(95,row.length*10.6+13);
        const message=row.slice(2);
        const panel=rect(360-w/2,y-23,w,41,paper,13,line)+
          phase(i,n,rect(360-w/2,y-23,w,41,c+'28',13,c))+
          text(360,y+4,message,19,ink,700);
        const stepBadge=dot(64,y,15,paper)+text(64,y+6,i+1,17,muted)+
          phase(i,n,dot(64,y,16,c)+text(64,y+6,i+1,18,'white'));
        return stepBadge+phase(i,n,dot(x,y,16,c+'29'))+
          (local?track(`M123 ${y}H${360-w/2}`,iris,true):arrow(x,y,u,y,c,lost))+
          dot(x,y,6,c)+(lost?path(`M${u-10} ${y-10}l20 20m0-20-20 20`,red,5):'')+
          panel+(local?'':travel(`M${x} ${y+17}H${u}`,c,i/n,(i+.94)/n));
      }).join('');
  }
  function encapsulate(step) {
    const layers=['Application','Transport','Network','Link','Physical'];
    const headers=['HTTP data','TCP','IP','MAC'];
    const focus=-1;
    return inspect('Layers','Read down the stack. The application data stays inside as each layer adds its own information.',
      repeat(5,i=>{
        const y=85+i*83;
        return phase(i,5,rect(14,y-38,692,76,'#7565df12',18,iris))+tile(124,y,185,59,layers[i],i===focus?peach:palette[i])+
          (i===4?tile(476,y,403,54,'0110 1001 0011 0101 1010',ice):
           repeat(i+1,j=>tile(j===0?538:465-(j-.5)*64,y,j===0?139:60,53,headers[j],palette[j],19))+
           (i===3?tile(645,y,66,53,'FCS',peach,19):''));
      }))+arrow(242,68,242,426)+travel('M242 68V426');
  }
  function switching(step) {
    const patterns=[['AABBAB','ABABAB'],['AAABB·','A·ABAB'],['AAAAAA','A·A·A·']][step];
    return node(101,101,'laptop','User A',162)+node(620,101,'phone','User B',161)+
      send(184,109,263,109,iris,0,.5)+(step===2?track('M555 109H460',muted,true):send(559,109,458,109,teal,.5,1))+
      node(360,104,'switch','Shared link',190)+patterns.map((pattern,j)=>{
        const y=280+j*129;
        return text(360,y-44,j?'Circuit switching · fixed turns':'Packet switching · shared turns',22)+
          repeat(6,i=>phase(i,6,rect(85+92*i,y-32,90,67,'none',14,iris))+tile(130+92*i,y,84,56,pattern[i]==='·'?'Idle':pattern[i],pattern[i]==='A'?lavender:pattern[i]==='B'?mint:'#e8eaf1',23))+
          travel(`M90 ${y+41}H630`,iris,0,1,dot(0,0,6,iris));
      }).join('');
  }
  function queueDiagram(l,k) {
    const many=['router','queues','datacenter'].includes(l.slug);
    const rates=l.slug==='delay'?['1 Gb/s','10 Mb/s']:l.slug==='queues'?['150 Mb/s','100 Mb/s']:['Arrivals','Departures'];
    const ecn=l.slug==='evolution';
    const queue=repeat(5,t=>{
      const length=ecn?Math.min(4,t+2):Math.min(5,t+2);
      const served=ecn?t>=3:t===4;
      return phase(t,5,repeat(5,i=>{
        const index=5-i+(served?1:0);
        return i<5-length+(served?1:0)?'':tile(199+i*80,392,68,52,ecn&&t===2&&index===1?'1 · CE':index,ecn&&t===2&&index===1?peach:many&&index%2===0?mint:lavender,ecn?18:23);
      })+text(360,449,served?ecn?'3 packets waiting':'Packet 1 leaves the queue':length===5?'Buffer full':length===1?'1 packet waiting':length+' packets waiting',19,muted));
    });
    return (many?node(89,79,'server','Input 1',148)+node(89,229,'server','Input 2',148)+
      send(156,77,265,127,iris,0,.2)+send(156,229,265,164,teal,.2,.4)+
      travel('M156 77L265 127',iris,.4,.6)+travel('M156 229L265 164',teal,.6,.8):
      node(98,146,'laptop','Sender',176)+arrow(184,150,262,150)+repeat(ecn?2:3,i=>travel('M184 150H262',iris,i*.2+.05,i*.2+.2)))+
      node(618,142,'server','Receiver',176)+(ecn?
        arrow(460,150,538,150,teal)+travel('M460 150H538',teal,.52,.6,pill(0,0,'CE',peach,16,46)):
        send(460,150,538,150,teal,.8,1))+
      node(360,144,'switch','Router',194)+pill(231,44,rates[0],lavender)+pill(482,44,rates[1],mint)+
      (ecn?phase(0,5,pill(360,279,'ECN enabled',lavender))+
        phase(1,5,pill(360,279,'Output busy',lavender))+
        phase(2,5,pill(360,279,'CE · congestion experienced',peach))+
        phase(3,5,arrow(536,279,178,279,teal,true))+travel('M520 279H200',teal,.6,.8,pill(0,0,'ACK · ECE',mint))+
        phase(4,5,pill(360,279,'Sender reduces its window',mint)):
        path('M360 232V313',line,2,'none','5 8'))+
      inspect('Output queue','Packets wait here until the outgoing link is free. This example serves the oldest packet first.',
        rect(87,311,546,157,paper,23,line)+text(360,344,'Output queue',22,ink,760)+
        repeat(5,i=>rect(165+i*80,366,68,52,'#8783ae11',10,line))+
        arrow(113,392,147,392)+arrow(576,392,611,392,teal)+queue);
  }
  function domain(step) {
    return node(97,249,'laptop','Browser',166)+node(309,244,'server','Resolver',148)+
      send(171,227,238,227,iris,0,.2)+send(238,263,171,263,teal,.8,1)+
      pill(197,117,'www.example.com?',lavender,21)+repeat(4,i=>phase(i,5,pill(194,410,'Address?',paper,21)))+phase(4,5,pill(194,410,'192.0.2.8',mint,21))+
      ['Root','.com','Authority'].map((name,i)=>{
        const y=73+158*i,x=367,v=173+i*63;
        const query=`M${x} ${v}L545 ${y}`,answer=`M545 ${y+16}L${x} ${v+16}`;
        return track(query,iris)+track(answer,teal)+travel(query,iris,.2+i*.2,.3+i*.2)+
          travel(answer,teal,.3+i*.2,.4+i*.2)+node(612,y,'server',name,119)+
          pill(451,[75,174,421][i],['1  Root','2  TLD','3  Zone'][i],paper,17)+phase(i+1,5,pill(451,[75,174,421][i],['1  Root','2  TLD','3  Zone'][i],peach,17));
      }).join('');
  }
  function routes(l,k) {
    const bgp=l.slug==='bgp',compare=['algorithms','routing-lab'].includes(l.slug);
    const first='M211 239L302 146',second='M418 146L506 239',direct='M236 309H488';
    const last=l.slug==='algorithms'?4:3;
    const pin=(x,y,label,info)=>inspect(label,info,rect(x-92,y-158,184,165,'transparent')+pill(x,y,label,'#ffffff',22));
    const route=(d,active)=>active?lane(d,'#007968'):path(d,'#394873',4,'none','6 9');
    const leg=(d,c,a,b)=>travel(d,c,a,b,dot(0,0,15,'#ffffff')+cube(c));
    const frame=via=>route(first,via)+route(second,via)+
      (via?route(direct,false):lane(direct))+
      pill(178,140,bgp?'Customer':'Cost 2',via?mint:paper,20)+
      pill(533,140,bgp?'To AS 3':'Cost '+last,via?mint:paper,20)+
      pill(360,via?309:265,bgp?'Provider':'Cost 8',via?paper:peach,20);
    const decision=bgp?['Prefer customer route','AS 1 → AS 2 → AS 3']:
      [compare?'Direct · cost 8':'A → B · cost 2','Via B · 2 + '+last+' = '+(2+last)];
    return artwork('routes')+
      (compare?phase(0,2,frame(false))+phase(1,2,frame(true))+leg(direct,iris,0,.5):frame(true))+
      pin(143,361,bgp?'AS 1':'A','Traffic starts here. The forwarding table determines the next hop.')+
      pin(360,186,bgp?'AS 2':'B',bgp?'AS 2 is a customer of AS 1.':'This node can relay a packet from A to C.')+
      pin(575,361,bgp?'AS 3':'C','This is the destination of the packet.')+
      leg(first,teal,compare?.5:0,compare?.75:.5)+leg(second,teal,compare?.75:.5,1)+
      repeat(2,i=>phase(i,2,pill(360,437,decision[i],i?mint:paper,20)));
  }
  function radio(l,k) {
    const cell=l.slug==='ran',sharing=l.chapter===6;
    const sensor=l.slug==='other';
    const names=cell?['Phone A','5G radio','Phone B']:sensor?['Sensor','Gateway','Monitor']:['Station A','Wi-Fi','Station B'];
    const physical=l.slug==='physical',slots=cell||sharing;
    const bits=[1,0,1,1,0,0];
    const devices=node(100,211,sensor?'sensor':physical?'laptop':'phone',names[0],184)+
      node(616,211,cell?'phone':'laptop',names[2],183)+node(360,122,cell?'tower':'router',names[1],185);
    const a='M170 173L270 110',b='M550 173L450 110';
    if(slots)return devices+track(a,iris,true)+track(b,teal,true)+
      repeat(6,i=>{
        const left=i%2===0,x=168+i*77;
        return tile(x,399,68,52,left?'A':'B',left?lavender:mint)+
          travel(left?a:b,left?iris:teal,1/3+i/18,1/3+(i+1)/18)+
          phase(6+i,18,rect(x-36,370,72,60,'none',10,iris));
      })+phase(0,3,pill(360,313,cell?'6 radio slots':'Channel idle',paper))+
      phase(1,3,pill(360,313,'One sender per slot',mint))+
      (cell?phase(2,3,pill(360,313,'A · 3 slots     B · 3 slots',mint)):
        travel(a,iris,2/3,.87)+travel(b,teal,2/3,.87)+
        phase(2,3,pill(360,313,'A + B · risk of collision',rose)));
    if(physical)return node(102,123,'laptop','Sender',166)+node(617,123,'router','Receiver',167)+send(186,123,535,123,iris,1/3,2/3,true)+
      repeat(6,i=>{
        const x=90+i*90,bit=bits[i];
        const wave='M'+x+' 382'+repeat(32,j=>'L'+(x+90*(j+1)/32)+' '+(382+(bit?1:-1)*29*Math.sin((j+1)*Math.PI/16)));
        return tile(x+45,324,72,33,bit,bit?lavender:mint,19)+path(wave,bit?iris:teal,3)+
          travel(wave,iris,1/3+i/18,1/3+(i+1)/18,dot(0,0,7,iris))+
          phase(2,3,tile(x+45,441,72,32,bit,ice,18));
      })+phase(0,3,pill(360,265,'1 and 0 · opposite phases',paper))+
      phase(1,3,pill(360,265,'Radio signal',paper))+phase(2,3,pill(360,265,'Decoded bits below',mint));
    return devices+send(170,173,270,110,iris,0,.5,true)+send(450,110,532,173,teal,.5,1,true)+
      (sensor?pill(360,396,'1 reading / hour',mint,22):
        repeat(2,i=>phase(i,2,pill(360,396,i?'Access point → B':'A → access point',i?mint:lavender,22))));
  }
  function streams(l,k) {
    const tcp=l.slug==='tcp',file=l.slug==='transport-choice',video=l.slug==='streaming';
    const devices=node(99,98,'server','Sender',154)+node(621,98,'laptop',video?'Player':'Receiver',167);
    if(tcp){
      const sizes=[1460,1460,1460,620],w=590/5000;
      return devices+arrow(180,116,531,116)+repeat(4,i=>
        phase(i,4,pill(360,63,['Write · 5,000 bytes','1,460 bytes per full segment','3 × 1,460 = 4,380','5,000 − 4,380 = 620'][i],paper,19))+
        travel('M180 116H531',iris,[.25,.5,.625,.75][i],[.49,.625,.75,.99][i]))+
        text(360,235,'One application write',21)+tile(360,277,590,54,'5,000 bytes',lavender,21)+
        text(360,359,'TCP payloads · bytes',21)+repeat(4,i=>{
          const x=65+(1460*i+sizes[i]/2)*w;
          return tile(x,405,sizes[i]*w-5,52,sizes[i].toLocaleString('en-US'),i<3?mint:peach,20)+
            (i===0?phase(1,4,rect(65,375,sizes[i]*w,63,'none',11,iris)):'')+
            phase(i===3?3:2,4,rect(x-sizes[i]*w/2,375,sizes[i]*w,63,'none',11,iris));
        });
    }
    const rows=file?['Live audio','File']:video?['High quality · 6 Mb/s','Lower quality · 3 Mb/s']:['Stream A · photo','Stream B · text'];
    return devices+send(180,116,531,116)+
      repeat(3,t=>phase(t,3,pill(360,67,(video?['1 s per box','6 Mb per second','Half the data']:
        file?['Pieces 1 and 2','Piece 3 is late','Skip or recover?']:['Independent streams','A3 missing · B3 ready','Text can display'])[t],paper,19)+
        rows.map((title,j)=>{
          const y=280+132*j;
          return text(360,y-42,!video&&t===2?title+' · '+(file?j?'recover':'skip':j?'ready':'waiting'):title,21)+
            repeat(6,i=>{
              const missing=!video&&i===2&&(file||!j),held=!video&&i>2&&(file?j:!j);
              const pending=!video&&t===0&&i>=2;
              const color=pending?'#e9eaf3':missing?rose:held?peach:video?palette[j]:mint;
              return tile(125+i*94,y,87,52,pending?'…':missing?'×':video?(j?'3':'6')+' Mb':(file?'':j?'B':'A')+(i+1),color,21);
            })+(video&&t===j+1?rect(75,y-32,570,66,'none',12,iris):'');
        }).join('')));
  }
  function addressing(l,k) {
    const ipv4=l.slug==='ipv4',error=l.slug==='errors',local=l.slug==='service';
    const rows=ipv4?[['192','168','10','7'],['255','255','255','0']]:
      error?[['1010','1101','0111','FCS'],['1010','1001','0111','FCS']]:
      local?[['Wi-Fi','IP','Data','FCS'],['Ethernet','IP','Data','FCS']]:
      [['10.0.0.2','51001','Public IP','62001'],['10.0.0.3','51001','Public IP','62002']];
    const titles=ipv4?['IPv4 address','Subnet mask · /24']:error?['Sent bits','Received bits']:local?['First hop','Next hop']:['Client A · address and port','Client B · address and port'];
    const result=ipv4?'Network · 192.168.10.0':error?'FCS mismatch · discard':local?'New link header and FCS':'62002 → 10.0.0.3:51001';
    function fields(stage){
      return rows.map((row,i)=>g(0,270+i*105,text(360,-38,titles[i],21)+row.map((s,j)=>{
        let fill=ice;
        if(ipv4)fill=stage===0?(i?ice:lavender):j<3?mint:peach;
        else if(error)fill=!stage&&!i?lavender:stage&&i&&j===1?rose:j===3&&stage===2?peach:ice;
        else if(local)fill=stage===1?(j===1||j===2?mint:ice):i===stage/2?(j===0||j===3?peach:lavender):ice;
        else fill=stage===2?(i&&j!==2?mint:ice):j<2?(stage===0?lavender:ice):(stage?mint:ice);
        return tile(145+j*143,0,135,48,s,fill,21);
      }).join(''))).join('');
    }
    const reply=!local&&!ipv4&&!error;
    return node(105,99,'laptop',reply?'Clients':'Host',159)+node(360,108,'switch',ipv4?'Router':error?'Link':local?'Gateway':'NAT',165)+
      node(612,98,'server','Server',151)+send(185,106,279,106,iris,0,1/3)+send(440,106,534,106,teal,reply?1/3:2/3,reply?2/3:1)+
      (reply?travel('M534 106H440',teal,2/3,5/6)+travel('M279 106H185',iris,5/6,1):'')+
      repeat(3,i=>phase(i,3,fields(i)))+phase(2,3,pill(360,447,result,error?rose:mint,20));
  }
  const branches={
    'transport-model':['Host','Ports','Browser','Resolver','TCP 443 · web','UDP 53 · DNS'],
    'mail-cdn':['Origin','Storage','Reader','Viewer','Mailbox · later','CDN · nearby'],
    'overview':['Packet','Lookup','Next hop A','Next hop B','/24 → port 1','/16 → port 2'],
    'match-action':['Packet','Filter','Service A','Service B','Allow HTTPS','Drop other traffic'],
    'sdn':['Policy','Controller','Switch A','Switch B','Install rule A','Install rule B'],
    'management':['Network','Agent','Monitor','Operator','Counters','Configuration'],
    'virtualization':['Tenants','Switch','LAN A','LAN B','VLAN 10','VLAN 20'],
    'operations':['Devices','Firewall','Web server','Admin LAN','Guest → web','Guest → admin']
  };
  function branch(l,k) {
    const [a,b,c,d,upper,lower]=branches[l.slug];
    const deny=['operations','match-action'].includes(l.slug),lookup=l.slug==='overview';
    const [first,mid,last]=l.flow.map(f=>f[0]);
    return node(92,229,first,a,150)+node(307,229,mid,b,155)+
      send(163,229,232,229,iris,0,.3)+node(620,100,last,c,152)+node(620,358,last,d,150)+
      send(378,205,546,99,teal,.31,.63)+pill(418,74,upper,mint,18)+
      (deny?arrow(379,254,479,313,red,true)+path('M482 299l27 29m0-29-27 29',red,6):
        lookup?track('M382 254L539 348',muted,true):l.slug==='management'?send(542,348,380,254,iris,.65,.99):send(379,254,541,348,iris,.65,.99))+
      pill(403,404,lower,deny?rose:lavender,18)+(lookup?pill(289,142,'/24 wins',mint,17):'');
  }
  const protection={
    'security-history':['Browser','HTTPS','Website','Plaintext','TLS records','Plaintext'],
    'goals':['User','Access','File','Identity','Signed in','Denied'],
    'crypto':['Signer','Signature','Verifier','Private key','Signature','Public key'],
    'integrity':['Publisher','File','Reader','File digest','Compare','Trusted digest'],
    'email':['Sender','Mailbox','Reader','Message','Encrypted mail','Message'],
    'ipsec':['Site A','IPsec','Site B','IP packet','VPN tunnel','IP packet'],
    'wireless-security':['Phone','Access point','Website','Wi-Fi + HTTPS','HTTPS','Website']
  };
  function secure(l,k) {
    const [a,b,c,left,middle,right]=protection[l.slug],denied=l.slug==='goals';
    const kind=l.slug==='email'?'envelope':l.slug==='wireless-security'?'router':'lock';
    return node(112,192,l.flow[0][0],a,194)+node(604,192,l.slug==='wireless-security'?'server':l.flow[2][0],c,187)+
      node(360,187,kind,b,197)+send(192,195,281,195,iris,0,1/3)+
      (!denied?send(445,195,526,195,teal,2/3,1):phase(2,3,path('M464 175l39 39m0-39-39 39',red,7)))+
      [left,middle,right].map((s,i)=>phase(i,3,rect(15+i*233,345,224,80,'none',15,i===2&&denied?red:iris))+tile(127+i*233,383,213,64,s,denied&&i===2?rose:palette[i])).join('');
  }
  function scene(l,k,web,offline) {
    const s=l.slug;
    if(l.number===1) {
      switch(k) {
        case 0:return web?internet(0,true,offline):homeOffice(offline);
        case 1:return exchange('clients',1,'Clients ask for data. Servers respond.');
        case 2:return links();
        case 3:return photoPackets();
        case 4:return exchange('http',0,'GET asks for a resource. 200 signals success.');
        case 5:return internet(1);
      }
    }
    const title=k===2?l.example:l.captions[k];
    if(s==='access'&&l.chapter===1)return k===2?accessLink():internet(k);
    if(s==='processes')return node(109,121,'laptop','Client A',169)+node(109,354,'laptop','Client B',169)+
      node(588,236,'server','Web server',202)+send(186,122,494,215,iris,0,.5)+send(187,355,494,262,teal,.5,.99)+
      pill(327,88,'51001 → 443',lavender)+pill(327,393,'51002 → 443',mint)+pill(588,90,'Port 443');
    if(s==='switch-lab')return node(103,143,'desktop','Host A',174)+node(360,161,'switch','Switch',175)+
      node(617,143,'server','Host B',167)+send(181,150,276,150,iris,0,.5)+send(449,150,534,150,teal,.5,.99)+
      text(360,308,'Learned MAC table',22)+tile(243,380,196,58,'Port 1 · A',lavender)+tile(477,380,196,58,k?'Port 2 · B':'Unknown',mint);
    if(s==='architecture')return node(106,176,'laptop','Sender',180)+node(360,176,'router','Router',186)+
      node(616,176,'server','Receiver',171)+send(190,181,275,181,iris,0,1/3,true)+send(450,181,531,181,iris,1/3,2/3)+
      pill(224,64,'Wi-Fi retry')+pill(498,64,'Ethernet')+send(125,381,595,381,teal,2/3,1)+
      pill(360,341,'End-to-end file check',mint);
    if(s==='icmp'&&k>0)return node(94,143,'laptop','Source',152)+node(360,143,'switch','Hop 1',161)+node(623,143,'switch','Hop 2',161)+
      send(173,141,277,141,iris,0,.2)+send(443,141,541,141,iris,.5,.7)+pill(237,66,'TTL = 1')+pill(483,66,'TTL = 2')+
      send(360,307,91,307,teal,.21,.49)+pill(226,270,'Time exceeded')+
      send(625,412,91,412,teal,.71,.99)+pill(359,373,'Time exceeded');
    if(s==='journey')return node(110,213,'laptop','Browser',183)+node(602,100,'server','DNS',155)+node(602,359,'server','Website',159)+
      send(184,160,528,82,iris,0,.24)+send(528,118,193,195,teal,.25,.49)+send(201,227,527,328,iris,.5,.74)+send(526,377,184,271,teal,.75,.99)+
      pill(286,73,'1  Name lookup')+pill(413,182,'2  Server IP',mint)+pill(412,250,'3  HTTPS request')+pill(308,383,'4  Page data',mint);
    if(s==='core')return node(97,231,'phone','Phone',178)+node(322,221,'tower','5G radio',191)+
      send(151,221,260,221,iris,0,.32,true)+node(609,104,'server','Control',163)+node(609,354,'switch','UPF',173)+
      send(384,188,529,119,iris,.34,.65,true)+send(384,258,527,345,teal,.66,1)+pill(393,80,'Signaling',lavender)+pill(379,402,'App data',mint);
    if(s==='switching')return switching(k);
    if(s==='layers')return encapsulate(k);
    if(['delay','congestion','queues','evolution','router','datacenter'].includes(s))return queueDiagram(l,k);
    if(s==='dns')return domain(k);
    if((s==='overview'&&l.chapter===5)||['algorithms','routing-lab','ospf','bgp'].includes(s))return routes(l,k);
    if(['quic','tcp','transport-choice','streaming'].includes(s))return streams(l,k);
    if(['errors','ipv4','nat-ipv6','service'].includes(s))return addressing(l,k);
    if(s==='mobility')return handover(k);
    if(['access','wireless','physical','ran','other'].includes(s))return radio(l,k);
    if(branches[s])return branch(l,k);
    if(protection[s])return secure(l,k);
    if(exchanges[s]) {
      const alt={http:'cache',handshake:'close',reliability:'resend',udp:'retry'};
      return exchange(k===2&&alt[s]||s,k,title);
    }
    throw new Error('Missing scene for '+s);
  }
  function render(lesson,step,web=false,offline=false,choice) {
    const live=cutaways.render(lesson,step,web,offline,choice);
    if(live)return live;
    if(step>0||lesson.number===1&&choice) return mechanisms.render(lesson,step,web,offline,choice);
    const cues=lesson.cues;
    const routing=lesson.chapter===5&&['overview','algorithms','routing-lab','ospf','bgp'].includes(lesson.slug);
    const landscape=lesson.number===2||lesson.slug==='mobility'||routing;
    const notes=cues.map(c=>c[1]), steps=cues.map(c=>c[0]);
    const duration=3*steps.length;
    const art=scene(lesson,step,web,offline).replaceAll('dur="8s"',`dur="${duration}s"`);
    const title=lesson.title+'. '+notes.join(' ');
    return `<svg class="concept ${routing?'landscape route-map':landscape?'landscape':'schematic'}" viewBox="0 0 720 480" data-duration="${duration}" data-steps="${escape(steps.join('|'))}" data-notes="${escape(notes.join('|'))}" role="group" aria-label="${escape(title)}" stroke-linejoin="round" stroke-linecap="round">${defs}${art}</svg>`;
  }
  return {render,descriptions};
})();
