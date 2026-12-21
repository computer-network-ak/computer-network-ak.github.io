// Eight small, deterministic network experiments. All times and addresses are local examples.
const networkLabs = (() => {
  'use strict';
  const lab = (id,lesson,title,ask,challenge,assumptions,source,link,initial,controls,compute,scene) =>
    ({id,lesson,title,ask,challenge,assumptions,source,link,initial,controls,compute,scene});
  const slider = (key,label,min,max,step,unit) => ({key,label,min,max,step,unit});
  const options = (key,label,...items) => ({key,label,items});
  const rfc = id => 'https://www.rfc-editor.org/rfc/rfc'+id+'.html';
  const fmt = n => String(Math.round(n*1000)/1000);
  const loop = (n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const colors = {ink:'var(--ink)',muted:'var(--muted)',violet:'var(--brand)',green:'var(--ok)',red:'var(--bad)',gold:'var(--gold)',
    paper:'var(--card)',soft:'var(--soft)',line:'var(--line)',tint:'var(--active)',mint:'var(--okbg)',pink:'var(--badbg)',sand:'var(--warm)'};
  const c = key => colors[key]||key;
  const text = (x,y,value,size=20,color='ink',anchor='middle',weight=680) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" dy=".33em" fill="${c(color)}" font-size="${size}" font-weight="${weight}">${value}</text>`;
  const rect = (x,y,w,h,fill='soft',r=10,stroke='none',width=1.6) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c(fill)}" stroke="${c(stroke)}" stroke-width="${width}"/>`;
  const path = (d,color='line',width=3,dash='') =>
    `<path d="${d}" fill="none" stroke="${c(color)}" stroke-width="${width}" stroke-dasharray="${dash||'none'}"/>`;
  const circle=(x,y,r,fill,stroke='none',sw=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c(fill)}" stroke="${c(stroke)}" stroke-width="${sw}"/>`;
  const badge = (x,y,value,w,fg='violet',bg='tint',size=20) =>
    rect(x-w/2,y-18,w,36,bg,10)+text(x,y,value,size,fg);
  const device=(x,y,kind,width)=>`<image x="${x-width/2}" y="${y-width*.45}" width="${width}" height="${width*.9}" href="art/${kind}.webp"/>`;
  const shade = (ok)=>ok?['green','mint']:['red','pink'];
  const ticks=(n,x,y,width,tint='line')=>loop(n+1,i=>path('M'+(x+i*width/n)+' '+y+'v8',tint,2));
  const show=(art,headline,explanation,math,buttons=[],negative=false)=>({art,headline,explanation,math,buttons,negative});
  const action=(key,label,disabled=false)=>({key,label,disabled});

  // One store-and-forward link with a constant serialization rate and propagation speed.
  function linkDelay({bytes,rate,distance,percent}){
    const tx=bytes*8/(rate*1000),prop=distance/200,total=tx+prop;
    const now=total*percent/100;
    const clamp=x=>Math.max(0,Math.min(1,x));
    return {tx,prop,total,now,first:clamp(now/prop),last:clamp((now-tx)/prop),
      sent:clamp(now/tx),received:clamp((now-prop)/tx)};
  }
  function linkView(s,m){
    const start=88,end=532,width=end-start;
    const lineMeter=(y,label,value,fg,bg)=>
      text(30,y,label,19,'muted','start')+rect(159,y-9,328,18,bg,7)+
      rect(159,y-9,328*value,18,fg,7)+text(590,y,Math.round(value*100)+'%',19,fg,'end');
    const first=start+width*m.first,last=start+width*m.last;
    const label=s.percent===0?'Ready to transmit':s.percent===100?'Last bit received':Math.abs(m.now-m.prop)<.000001?'First bit arrives':m.received>0?'Receiving data':m.sent>=1?'All bits in transit':'Putting bits on the link';
    const art=device(67,58,'laptop',110)+device(550,58,'server',104)+
      text(310,39,s.distance+' km of fiber',23)+text(310,76,fmt(m.now)+' ms elapsed',20,'violet')+
      path('M88 147H532','line',14)+ticks(8,start,159,width)+
      (first>last?path('M'+last+' 147H'+first,'violet',13):'')+
      circle(first,147,9,'green','paper')+circle(last,147,8,'violet','paper')+
      circle(154,196,7,'violet')+text(171,196,'Last bit',18,'muted','start')+
      circle(362,196,7,'green')+text(379,196,'First bit',18,'muted','start')+
      lineMeter(245,'Sent',m.sent,'violet','tint')+lineMeter(293,'Received',m.received,'green','mint');
    return show(art,label,
      'It takes '+fmt(m.tx)+' ms to send all '+s.bytes+' bytes. Each bit takes '+fmt(m.prop)+' ms to cross the fiber.',
      fmt(m.tx)+' ms + '+fmt(m.prop)+' ms = '+fmt(m.total)+' ms until the last bit arrives',
      [action('run',s.running?'Pause':'Play trip'),action('arrival','First bit arrives')]);
  }
  function streamTime({rate,quality,reserve}){
    const size=quality*2,arrival=size/rate,stall=Math.max(0,arrival-reserve),left=Math.max(0,reserve-arrival);
    return {size,arrival,stall,left,after:left+2};
  }
  function streamView(s,m){
    const end=m.arrival+1;
    const x=t=>70+t/end*507,y=t=>254-200*t/Math.max(s.reserve,m.after,3);
    const a=x(m.arrival),b=x(s.reserve),corner=Math.min(a,b);
    const art=loop(4,i=>path('M70 '+(54+66.66*i)+'H577','line',1.7))+
      path('M70 54V254H577','muted',2)+text(70,25,'Ready to play (seconds)',19,'muted','start')+
      text(54,y(s.reserve),s.reserve,19,'ink','end')+text(54,254,0,19,'ink','end')+
      (m.stall?rect(b,55,a-b,198,'pink',0)+path('M'+b+' 254H'+a,'red',6):'')+
      path('M70 '+y(s.reserve)+'L'+corner+' '+y(m.left),'violet',5)+
      path('M'+a+' '+y(m.left)+'V'+y(m.after),'green',5)+
      path('M'+a+' '+y(m.after)+'L'+x(m.arrival+Math.min(1,m.after))+' '+y(m.after-Math.min(1,m.after)),'violet',5)+
      circle(a,y(m.after),7,'green','paper')+circle(a,y(m.left),7,'green','paper')+
      text(a+(a<400?14:-14),y(m.after-1),'+2 s',21,'green',a<400?'start':'end')+
      text(a,277,fmt(m.arrival)+' s',18,'green')+
      text(310,312,'Elapsed time · green marks the download finishing',18,'muted')+
      badge(498,25,m.stall?'Stall · '+fmt(m.stall)+' s':'No stall',192,...shade(!m.stall),18);
    return show(art,m.stall?'Playback stops for '+fmt(m.stall)+' s':'Playback continues',
      m.stall?'The player runs out at '+s.reserve+' s. The download finishes at '+fmt(m.arrival)+' s.':
      'At arrival, '+fmt(m.left)+' s remain. The new segment brings the buffer to '+fmt(m.after)+' s.',
      '2 s × '+s.quality+' Mb/s = '+m.size+' Mb. Download time is '+m.size+' Mb ÷ '+s.rate+' Mb/s = '+fmt(m.arrival)+' s.',[],!!m.stall);
  }
  function allowance({window,flight,stored}){
    const rwnd=8-stored,limit=Math.min(rwnd,window);
    return {rwnd,limit,space:Math.max(0,limit-flight)};
  }
  function tcpView(s,m){
    const row=(y,title,subtitle,n,filled,color,bg,unit)=>{
      const dx=47;
      return text(21,y-13,title,20,'ink','start')+text(21,y+14,subtitle,17,'muted','start')+
        loop(8,i=>{
          const x=207+i*dx;
          return rect(x,y-22,42,44,i<n?(i<filled?bg:'paper'):'soft',8,i<n?color:'line')+
            text(x+21,y,i<n?(i<filled?unit:'·'):'–',18,i<n?color:'muted');
        });
    };
    const art=badge(153,33,'cwnd = '+s.window,240)+badge(467,33,'rwnd = '+m.rwnd,240,'green','mint')+
      row(103,'Sender limit',m.limit+' segments',m.limit,Math.min(s.flight,m.limit),'violet','tint','')+
      row(185,'In flight',s.flight+' awaiting ACK',8,s.flight,'violet','tint','→')+
      row(267,'Receiver',s.stored+' unread',8,s.stored,'green','mint','✓')+
      text(393,314,'One box represents one equal-sized segment',16,'muted');
    const why=m.space?'The sender can use the smaller window, minus data already in flight.':
      !m.rwnd?'The receiver is full. Let its application read one segment to reopen the window.':
      'All available space is committed. Deliver a segment and return its ACK.';
    return show(art,m.space?'Room for '+m.space+' more segment'+(m.space===1?'':'s'):'Sender must wait',why,
      'max(0, min('+s.window+', '+m.rwnd+') − '+s.flight+') = '+m.space,
      [action('send','Send one',!m.space),action('ack','Deliver + ACK',!s.flight),action('read','App reads',!s.stored)]);
  }
  function subnet({host,prefix,peer}){
    const block=2**(32-prefix),net=Math.floor(host/block)*block,last=net+block-1,mask=256-block;
    const local=peer>=net&&peer<=last;
    return {block,net,last,mask,local,peerNet:peer&mask,hostValid:host>net&&host<last,
      peerValid:peer%block!==0&&peer%block!==block-1};
  }
  function subnetView(s,m){
    const bits=(y,name,v)=>text(18,y,name,19,'muted','start')+
      loop(8,i=>{
        const network=i<s.prefix-24;
        return rect(156+i*54,y-21,48,42,network?'tint':'sand',8)+
          text(180+i*54,y,(v>>(7-i))&1,22,network?'violet':'gold');
      });
    const x=153+54*(s.prefix-24);
    const art=text(310,26,'192.168.10.'+s.host+' /'+s.prefix+'  ·  last octet',23)+
      bits(85,'Address',s.host)+bits(142,'Mask',m.mask)+bits(199,'Network',m.net)+
      path('M'+x+' 57V228','violet',2.5,'4 4')+
      badge(156,263,'Network bits · '+s.prefix,246)+badge(465,263,'Host bits · '+(32-s.prefix),246,'gold','sand')+
      text(310,306,'Usable hosts   .'+(m.net+1)+' to .'+(m.last-1)+'   ·   Broadcast   .'+m.last,19);
    const same=s.host===s.peer,valid=m.hostValid&&m.peerValid;
    return show(art,!valid?'Reserved address':same?'Same host':m.local?'Send directly':'Use the gateway',
      !valid?'One address is a network or broadcast address. Pick a usable host address.':
      same?'Both addresses identify the same interface. No other host is involved.':
      'The two network addresses end in .'+m.net+' and .'+m.peerNet+'. '+(m.local?'Both hosts are on the same subnet.':'The destination belongs to another subnet.'),
      'Last octet   '+s.host+' AND '+m.mask+' = '+m.net+'   ·   '+(m.block-2)+' usable addresses',[],!valid);
  }
  // The graph is undirected. Ties retain the first equally cheap path found.
  const cities='ABCDE', positions=[[66,155],[218,53],[218,257],[402,53],[554,155]];
  function shortest({ab,bd,ce,online,round}){
    const edges=[[0,1,ab],[0,2,4],[1,2,2],[1,3,bd],[2,3,3],[2,4,ce],[3,4,online?2:Infinity]];
    const costs=[0,Infinity,Infinity,Infinity,Infinity],prev=[],order=[],history=[];
    function save(){
      const route=[];
      for(let i=4;i!==undefined;i=prev[i])route.unshift(i);
      history.push({costs:[...costs],order:[...order],route:route[0]===0?route:[]});
    }
    save();
    while(order.length<5){
      const u=costs.reduce((best,v,i)=>!order.includes(i)&&(best===-1||v<costs[best])?i:best,-1);
      order.push(u);
      for(const [i,j,cost] of edges){
        if(i!==u&&j!==u)continue;
        const v=i===u?j:i;
        if(costs[u]+cost<costs[v]){costs[v]=costs[u]+cost;prev[v]=u;}
      }
      save();
    }
    return {...history[round],edges,history,final:costs[4]};
  }
  function routeView(s,m){
    const settled=m.order.includes(4),current=m.order.at(-1);
    const updates=s.round?m.costs.flatMap((value,i)=>value<m.history[s.round-1].costs[i]?[cities[i]+' = '+value]:[]):[];
    const art=m.edges.map(([a,b,cost])=>{
      const [x,y]=positions[a],[u,v]=positions[b];
      const highlight=m.route.some((r,i)=>i&&((r===a&&m.route[i-1]===b)||(r===b&&m.route[i-1]===a)));
      const active=highlight?(settled?'green':'violet'):'muted';
      return path('M'+x+' '+y+'L'+u+' '+v,cost===Infinity?'red':active,highlight?7:2.4,cost===Infinity?'6 8':'')+
        badge((x+u)/2,(y+v)/2,cost===Infinity?'×':cost,41,cost===Infinity?'red':active,cost===Infinity?'pink':'paper',22);
    }).join('')+positions.map(([x,y],i)=>{
      const done=m.order.includes(i),color=done?'green':'violet';
      return circle(x,y,34,done?'mint':'tint',color,i===current?5:2)+text(x,y-9,cities[i],21,color)+
          text(x,y+13,m.costs[i]===Infinity?'∞':m.costs[i],18,color);
    }).join('')+badge(458,276,m.order.length+' / 5 settled',202,'green','mint',18);
    const best=m.route.map(i=>cities[i]).join(' → ');
    return show(art,!s.round?'Start at A':settled?'Best cost to E is '+m.costs[4]:'Settle '+cities[current],
      !s.round?'Only A has a known cost. At each step, settle the closest unsettled router and update its neighbors.':
      (updates.length?'Through '+cities[current]+', update '+updates.join(', ')+'. ':'No shorter route through '+cities[current]+'. ')+
      (settled?'E is settled. Its cost is final.':'The cost to E can still change.'),
      best?(settled?'Final':'Tentative')+' path   '+best+'   ·   Cost '+m.costs[4]:'No route to E discovered yet',
      [action('back','Previous',!s.round),action('forward','Step',s.round===5),action('solve','Solve',s.round===5)]);
  }
  const macs=['A','B','C'];
  function learning(s){
    const [from,to]=s.pair.split('');
    const table={...s.table,[from]:macs.indexOf(from)+1};
    const known=!!table[to];
    const outputs=known?[to]:macs.filter(n=>n!==from);
    return {table,known,outputs,from,to};
  }
  function ethernetView(s,m){
    const {from,to,known,outputs}=s.last||{};
    const art=macs.map((id,i)=>{
      const x=104+i*206,match=outputs?.includes(id);
      const color=id===from?'violet':match?'green':'line';
      const target=270+i*40;
      return path('M'+x+' 104L'+target+' 162',color,id===from||match?5:2.5)+
        device(x,52,'laptop',98)+badge(x,100,id+' · P'+(i+1),106,id===from?'violet':match?'green':'muted',id===from?'tint':match?'mint':'soft',18)+
        (match||id===from?circle((target+x)/2,133,8,color,'paper'):'')+
        badge(x,291,id+'   →   '+(s.table[id]?'P'+s.table[id]:'?'),166,s.table[id]?'green':'muted',s.table[id]?'mint':'soft');
    }).join('')+device(310,178,'switch',172)+text(310,244,'Learned MAC table',19,'muted')+
      (from?badge(91,197,from+' → '+to,123)+badge(530,197,known?'Unicast':'Flood',137,'green','mint'):'');
    return show(art,!from?'No addresses learned':known?'One output port':'Unknown destination',
      !from?'Send a frame. Watch the switch learn its source port before looking up the destination.':
      'The switch records '+from+' on P'+s.table[from]+'. '+(known?'It already knows '+to+' on P'+s.table[to]+'.':
        'It floods the other ports. Only '+to+' accepts the frame.'),
      from?'Frame '+s.count+'   ·   '+from+' → '+to+'   ·   Output '+outputs.map(id=>'P'+(macs.indexOf(id)+1)).join(' and '):'Each host has a different MAC address.',
      [action('frame','Send '+m.from+' → '+m.to),action('reply','Send reply',!from),action('clear','Clear table',!from)]);
  }
  function contention({a,b,slot}){
    const first=Math.min(a,b),tie=a===b,winner=a<b?'A':'B';
    const events=Array.from({length:first},(_,i)=>['Idle',a-i,b-i]);
    events.push([tie?'Both':winner,Math.max(0,a-first),Math.max(0,b-first)]);
    if(!tie){
      for(let i=first;i<Math.max(a,b);i++)events.push(['Idle',a>b?a-i:null,b>a?b-i:null]);
      events.push([a>b?'A':'B',a>b?0:null,b>a?0:null]);
    }
    const index=Math.min(slot,events.length-1);
    return {first,tie,winner,events,index,now:events[index]};
  }
  function wifiView(s,m){
    const [kind,a,b]=m.now,active=kind!=='Idle',collision=kind==='Both',end=m.index===m.events.length-1;
    const art=device(310,65,'router',118)+
      [a,b].map((remaining,i)=>{
        const x=i?507:113,name=i?'B':'A',tx=kind===name||collision;
        return path(i?'M435 59H374':'M185 59H246',tx?(collision?'red':'green'):'muted',tx?5:2,tx?'':'4 6')+
          badge(x,58,name+' · '+(remaining===null?'Done':remaining),130,...(tx?shade(!collision):['violet','tint']))+
          text(x,120,remaining===null?'Sent':tx?'Transmit':active?'Frozen':'Count down',18,tx?'ink':'muted');
      }).join('')+text(310,160,'Channel events',19,'muted')+
      m.events.map(([state],i)=>{
        const x=22+i*576/m.events.length,w=576/m.events.length;
        const color=state==='Idle'?'muted':state==='Both'?'red':'green';
        return rect(x+3,187,w-6,58,state==='Idle'?'soft':state==='Both'?'pink':'mint',8,i===m.index?'violet':'line',i===m.index?3:1.5)+
          text(x+w/2,216,state,19,color)+text(x+w/2,269,i+1,17,'muted');
      }).join('')+text(310,308,'One idle slot or one complete exchange per box',17,'muted');
    return show(art,collision?'Collision':active?kind+' sends':'Idle slot',
      collision?'Both counters reached zero. Neither frame is acknowledged here. Try different starting counters.':
      active?end?'Both stations have now sent a frame.':'The other station freezes its counter while the channel is busy.':
      'The numbers show the counters at the start of this slot. Each waiting station subtracts one after the idle slot.',
      collision?'Equal counters → simultaneous attempts':active?'Busy channel → no countdown':'Idle channel → subtract 1',
      [action('back','Previous',!m.index),action('forward','Next event',end),action('solve','Jump to end',end)],collision);
  }
  function identity({host,day,root}){
    const checks=[!!root,day>=5&&day<=25,host===0];
    return {checks,ok:checks.every(Boolean),name:host?'mail.example':'learn.example'};
  }
  function trustView(s,m){
    const labels=['Trusted path','Valid today','Name matches'];
    const notes=[s.root?'Trusted root':'Unknown root','Day '+s.day+' of 30',m.name];
    const art=rect(18,16,584,106,'soft',15,'line')+device(78,69,'lock',83)+
      text(146,47,'Certificate   ·   learn.example',22,'ink','start')+
      text(146,88,'Valid from day 5 through day 25',18,'muted','start')+
      labels.map((label,i)=>{
        const good=m.checks[i];
        return badge(56,163+i*62,good?'✓':'×',46,...shade(good),24)+
          text(103,163+i*62,label,20,'ink','start')+
          text(585,163+i*62,notes[i],20,good?'green':'red','end');
      }).join('');
    return show(art,m.ok?'All three checks pass':'Certificate rejected',
      m.ok?'The certificate chains to a trusted root, is current and names the requested site. The handshake can continue.':
        ['The browser cannot build a path to a trusted root.',s.day<5?'The certificate is not valid yet.':'The certificate has expired.',
          'The requested hostname differs from the certificate’s DNS name.'].filter((_,i)=>!m.checks[i]).join(' '),
      m.checks.filter(Boolean).length+' of 3 checks pass. All three are required.',[],!m.ok);
  }
  const labs=[
    lab('flight',4,'How long does one packet take?','Move the time slider or play the trip. Watch the first and last bits separately.',
      'Double the link rate. Which part of the delay stays the same?',
      'One link, no queuing or processing. Fiber carries each bit at 200,000 km/s. Transmission takes packet bits divided by link rate. Propagation takes distance divided by signal speed.',
      'UMass · End-to-end delay','https://gaia.cs.umass.edu/kurose_ross/interactive/end-end-delay.php?id=100904',
      {bytes:1500,rate:10,distance:300,percent:48,running:false},
      [slider('bytes','Packet size',250,3000,250,'B'),slider('rate','Link rate',1,100,1,'Mb/s'),slider('distance','Distance',50,2000,50,'km'),slider('percent','Trip progress',0,100,1,'%')],linkDelay,linkView),
    lab('stream',13,'Can you prevent a video stall?','A player needs the next two seconds of video. Change the quality, link speed or buffer.',
      'Keep a 4 Mb/s link and a 2 s buffer. Find the highest rate that avoids a stall for this segment.',
      'The player needs one whole segment before adding it to the buffer. Both rates are constant. The model ignores startup and protocol overhead. A single successful download may still deplete the buffer over time.',
      'RFC 8216 · HTTP Live Streaming',rfc(8216),
      {quality:6,rate:4,reserve:2},[slider('quality','Video rate',1,9,1,'Mb/s'),slider('rate','Link speed',1,12,1,'Mb/s'),slider('reserve','Initial buffer',1,6,1,'s')],streamTime,streamView),
    lab('window',20,'When must TCP stop sending?','Send data, deliver a segment with its acknowledgment, then let the receiving app read it.',
      'Fill the receiver. Can a larger congestion window alone let the sender continue?',
      'TCP counts bytes. Here all segments are equal. The congestion window (cwnd) stays at your setting. The advertised receive window (rwnd) tracks free slots in an eight-segment buffer. Delivery includes the returning ACK. Reads report free space immediately.',
      'RFC 5681 · TCP congestion control',rfc(5681)+'#section-2',
      {window:5,flight:2,stored:1},[slider('window','Congestion window',1,8,1,'segments')],allowance,tcpView),
    lab('mask',25,'Is the destination on this subnet?','Both addresses start with 192.168.10. Change the final octets and move the network boundary.',
      'Use host 70 and destination 130. At which prefix length do they first fall into different subnets?',
      'Two hosts share a prefix length. The first 24 bits always match. A bitwise AND keeps each network bit and clears the host bits. Ordinary IPv4 LANs in this range reserve the lowest and highest address in each block.',
      'RFC 1878 · IPv4 subnet tables',rfc(1878),
      {host:70,peer:130,prefix:26},[slider('prefix','Prefix length',24,30,1,'bits'),slider('host','Source octet',1,254,1,''),slider('peer','Destination octet',1,254,1,'')],subnet,subnetView),
    lab('paths',31,'Find the cheapest route to E','Change a link cost, then step through Dijkstra’s algorithm. Each circle shows the current cost from A. Green means final.',
      'Disconnect D–E. Can you find a route from A to E that costs less than 8?',
      'All links are bidirectional with positive costs. Each step finalizes the cheapest unsettled router, then tests routes through it. Equal-cost routes keep the first path found. Real routers may use several.',
      'RFC 2328 · Shortest-path calculation',rfc(2328)+'#section-16.1',
      {ab:2,bd:2,ce:6,online:1,round:0},[slider('ab','Link A–B',1,10,1,''),slider('bd','Link B–D',1,10,1,''),slider('ce','Link C–E',1,10,1,''),options('online','Link D–E','Down','Up')],shortest,routeView),
    lab('learn',41,'Teach a switch where hosts live','Choose a source and destination, then send a frame. Send the reply to learn the other direction.',
      'Send A → B twice without replying. Does the switch learn where B is?',
      'A, B and C each have one MAC address. All three ports forward in a single VLAN. The switch learns from source addresses only. Entries remain until you clear the table.',
      'Cisco · Unicast flooding','https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6000-series-switches/23563-143.html',
      {pair:'AB',table:{},last:null,count:0},[options('pair','Next frame','A → B','A → C','B → A','B → C','C → A','C → B')],learning,ethernetView),
    lab('wifi',47,'Who gets the next Wi-Fi turn?','Set the backoff counters for two stations. Step through idle slots and busy exchanges.',
      'Give A and B the same starting counter. Why does listening first still allow a collision?',
      'Two stations can hear each other. The timeline starts after the required idle wait. Busy exchanges include the response and subsequent waiting interval. Real stations choose random counters. Here a simultaneous attempt loses both frames and the example stops before retries.',
      'University of Alabama · IEEE 802.11 model','https://yangxiao.cs.ua.edu/IEEE_TVT_New_802.11Model.pdf#page=2',
      {a:2,b:4,slot:0},[slider('a','Station A',0,5,1,'slots'),slider('b','Station B',0,5,1,'slots')],contention,wifiView),
    lab('trust',57,'Should the browser trust this site?','The server presents a certificate for learn.example. Change the requested name, date and trust path.',
      'Keep the name and dates correct. What happens if the root is unknown?',
      'These are three checks in a simplified TLS connection with one exact DNS name and no wildcard. The model assumes valid signatures and otherwise valid certificates. Real clients also verify server proof, certificate constraints and other policy requirements.',
      'RFC 9525 · Service identity',rfc(9525),
      {host:1,day:15,root:1},[options('host','Requested name','learn.example','mail.example'),slider('day','Day of the month',1,30,1,''),options('root','Root certificate','Unknown','Trusted')],identity,trustView)
  ];
  function change(spec,s,key,value){
    const next={...s};
    if(key==='reset')return {...spec.initial};
    if(value!==undefined){
      next[key]=value;
      if(spec.id==='wifi')next.slot=0;
      if(spec.id==='flight')next.running=false;
    }else if(spec.id==='window'){
      const {space}=allowance(s);
      if(key==='send'&&space)next.flight++;
      if(key==='ack'&&s.flight){next.flight--;next.stored++;}
      if(key==='read'&&s.stored)next.stored--;
    }else if(spec.id==='learn'){
      if(key==='clear')return {...spec.initial,pair:s.pair};
      if(key==='reply'&&s.last)next.pair=s.last.to+s.last.from;
      next.last=learning(next);next.table=next.last.table;next.count++;
    }else if(spec.id==='flight'){
      next.running=key==='run'&&!s.running;
      if(key==='arrival'){
        const {prop,total}=linkDelay(s);
        next.percent=100*prop/total;
      }else if(next.running&&s.percent>=100)next.percent=0;
    }else if(spec.id==='paths'||spec.id==='wifi'){
      const prop=spec.id==='paths'?'round':'slot',limit=spec.id==='paths'?5:contention(s).events.length-1;
      next[prop]=key==='solve'?limit:Math.max(0,Math.min(limit,s[prop]+(key==='back'?-1:1)));
    }
    return next;
  }
  const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const valueFor=(label,key,i)=>key==='pair'?label.replace(' → ',''):i;
  const solutions={
    flight:'Only transmission time halves. Each bit still crosses the same fiber at the same speed.',
    stream:'4 Mb/s. The segment contains 8 Mb and arrives in exactly 2 s. There is no room for a slowdown.',
    window:'No. When rwnd is zero, the receiver must make space and advertise it before ordinary sending resumes.',
    mask:'At /25 the boundary splits .0–.127 from .128–.255. The two hosts fall on opposite sides.',
    paths:'One solution is C–E = 3. With A–C = 4, A → C → E costs 7. Select Solve to check your route.',
    learn:'No. Two frames from A teach the same entry. Send a reply from B to add B’s port.',
    wifi:'They both count down while the channel is idle. Equal counters expire together, so neither hears the other before starting.',
    trust:'The browser rejects the certificate. A matching name and valid dates cannot establish a chain of trust.'
  };
  function controls(spec){
    return spec.controls.map(({key,label,items,min,max,step})=>items?
      '<div role="group" aria-label="'+label+'" class="lab-set"><strong>'+label+'</strong><div class="lab-options">'+items.map((name,i)=>
        '<button type="button" data-field="'+key+'" data-value="'+valueFor(name,key,i)+'">'+name+'</button>').join('')+'</div></div>':
      '<div class="lab-set"><label for="lab-'+key+'">'+label+'<output for="lab-'+key+'"></output></label>'+
      '<input type="range" id="lab-'+key+'" data-field="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'"></div>').join('');
  }
  const find=lesson=>labs.find(l=>l.lesson===lesson.number);
  function mount(dialog,spec,chapter,icon){
    const q=selector=>dialog.querySelector(selector);
    let state={...spec.initial},frame=0,started=0;
    dialog.innerHTML=`<header><div><strong>${icon('play')} Playground · ${chapter}</strong><h2 id="lab-title">${spec.title}</h2></div>
        <button data-act="reset" title="Reset experiment" aria-label="Reset experiment">${icon('replay')}<span>Reset</span></button>
        <button autofocus data-act="close" aria-label="Close experiment">${icon('close')}</button></header>
      <p class="lab-ask">${spec.ask}</p>
      <div class="lab-layout"><div class="lab-output">
        <div class="lab-scene"></div><div class="lab-actions"></div>
        <div class="lab-result" role="status" aria-atomic="true"></div>
      </div><div class="lab-control">${controls(spec)}
        <div class="lab-task"><strong>${icon('target')} Try this</strong><p>${spec.challenge}</p><details><summary>Check your answer</summary><p>${solutions[spec.id]}</p></details></div>
      </div></div>
      <details class="lab-details"><summary>How this model works</summary><p>${spec.assumptions}</p>
       <a href="${spec.link}" target="_blank" rel="noopener noreferrer">${spec.source} ↗</a>
       ${spec.id==='trust'?'<a href="'+rfc(5280)+'#section-4.1.2.5" target="_blank" rel="noopener noreferrer">RFC 5280 · Validity ↗</a>':''}</details>`;
    const update=()=>{
      const model=spec.compute(state);
      const {art,headline,explanation,math,buttons,negative}=spec.scene(state,model);
      q('.lab-scene').innerHTML='<svg viewBox="0 0 620 330" role="img" aria-label="'+escape(headline+'. '+explanation+' '+math)+'" stroke-linecap="round" stroke-linejoin="round">'+art+'</svg>';
      const status=q('.lab-result');
      status.classList.toggle('lab-negative',negative);
      const content='<strong>'+headline+'</strong><p>'+explanation+'</p><div>'+math+'</div>';
      if(status.innerHTML!==content)status.innerHTML=content;
      const actions=q('.lab-actions');
      actions.hidden=!buttons.length;
      buttons.forEach(({key,label,disabled},i)=>{
        let button=actions.children[i];
        if(!button){button=document.createElement('button');button.dataset.act=key;actions.append(button);}
        button.disabled=disabled;button.textContent=label;
      });
      dialog.querySelectorAll('[data-field]').forEach(el=>{
        const {field,value}=el.dataset;
        if(value!==undefined)el.setAttribute('aria-pressed',String(state[field])===value);
        else{
          const unit=spec.controls.find(c=>c.key===field).unit;
          const val=Math.round(state[field]);
          el.value=val;
          const label=val===1&&['bits','slots','segments'].includes(unit)?unit.slice(0,-1):unit;
          const formatted=val+(unit&&unit!=='%'?' ':'')+label;
          el.parentElement.querySelector('output').value=formatted;
          el.setAttribute('aria-valuetext',formatted);
          el.style.setProperty('--pct',(val-el.min)*100/(el.max-el.min)+'%');
        }
      });
    };
    const stop=()=>{cancelAnimationFrame(frame);frame=0;};
    function run(now){
      if(!dialog.open)return;
      const percent=Math.max(0,Math.min(100,(now-started)/80));
      state={...state,percent,running:percent<100};
      update();
      if(state.running)frame=requestAnimationFrame(run);
    }
    const apply=(key,value)=>{
      stop();
      if(key==='reset')q('.lab-task details').open=false;
      state=change(spec,state,key,value);
      update();
      if(state.running){started=performance.now()-80*state.percent;frame=requestAnimationFrame(run);}
    };
    dialog.oninput=e=>{if(e.target.matches('input[data-field]'))apply(e.target.dataset.field,+e.target.value);};
    dialog.onclick=e=>{
      const btn=e.target.closest('button');
      if(!btn)return;
      const {act,field,value}=btn.dataset;
      if(act==='close'){dialog.close();return;}
      if(field)apply(field,field==='pair'?value:+value);
      else if(act)apply(act);
    };
    update();
    dialog.scrollTop=0;
    return stop;
  }
  return {labs,find,change,mount};
})();
