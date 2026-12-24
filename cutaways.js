// Reusable cutaway drawings. Six evenly spaced beats share the player's clock.
// All positions, highlights and counters are functions of time, so seeking is reversible.
const cutaways=(()=>{
  'use strict';
  const duration=15, beats=6;
  const paper='var(--card)',ink='var(--ink)',muted='var(--muted)';
  const navy='#202941',purple='#ba552a',teal='#00866d',coral='#ce435a';
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const each=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const group=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
  const shape=(d,fill,stroke='none',width=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const line=(d,c,w=3,dash='none')=>`<path d="${d}" stroke="${c}" fill="none" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
  const round=(x,y,w,h,c,r=8,s='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}" stroke="${s}" stroke-width="${sw}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  function label(x,y,s,size=22,color=ink,max=700,anchor='middle',weight=680){
    const units=[...String(s)].reduce((n,c)=>n+(' .il,:|'.includes(c) ? .31 : 'MW→⇢'.includes(c) ? .94 : .61),0);
    return `<text text-anchor="${anchor}" x="${x}" y="${y}" dy=".34em" fill="${color}" font-size="${Math.min(size,max/Math.max(1,units))}" font-weight="${weight}">${esc(s)}</text>`;
  }
  const inspect=(name,note,body)=>`<g class="device" role="button" tabindex="0" data-device="${esc(name)}" data-note="${esc(note)}" aria-label="Explore ${esc(name)}">${body}</g>`;
  function gradient(id,...stops){
    return `<linearGradient id="${id}" x2="0" y2="1">${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  }
  const defs='<defs>'+gradient('photoSky','#559af2','#addefe','#ffe9ba')+gradient('photoLake','#66dfcf','#328fd4')+gradient('deck','#f8fbff','#dce3f3')+gradient('edge','#4c5573','#222b45')+
    gradient('chip','#fec398','#d37a4c')+gradient('shell','#fff','#f4f6fc')+gradient('screen','#303956','#1e253d')+
    '<pattern id="board-grid" width="42" height="21" patternUnits="userSpaceOnUse"><path d="M0 0H42M0 21 21 0" stroke="#7385be" stroke-opacity=".17" fill="none"/></pattern></defs>';
  const time=t=>+(t/beats).toFixed(6);
  function during(a,z,art){
    if(a===0&&z===beats)return art;
    const times=[0,...(a>0?[a]:[]),...(z<beats?[z]:[]),beats];
    const values=times.map(t=>Number(t>=a&&t<z));
    return `<g opacity="${values[0]}" pointer-events="none"><animate attributeName="opacity" calcMode="discrete" values="${values.join(';')}" keyTimes="${times.map(time).join(';')}" dur="${duration}s" repeatCount="indefinite"/>${art}</g>`;
  }
  const changes=events=>events.map(([at,art],i)=>during(at,events[i+1]?.[0]??beats,art)).join('');
  function slide(art,points,start=points[0][0],end=points.at(-1)[0]){
    const frames=points.slice();
    if(frames[0][0]>0)frames.unshift([0,...frames[0].slice(1)]);
    if(frames.at(-1)[0]<beats)frames.push([beats,...frames.at(-1).slice(1)]);
    return during(start,end,`<g><animateTransform attributeName="transform" type="translate" dur="${duration}s" repeatCount="indefinite" keyTimes="${frames.map(([t])=>time(t)).join(';')}" values="${frames.map(([,x,y])=>x+' '+y).join(';')}"/>${art}</g>`);
  }
  function panel(x,y,w,h,body){
    return group(x,y,round(0,5,w,h,'#35457b1f',16)+round(0,0,w,h,'url(#shell)',16,'#c2cbe0',1.6)+body);
  }
  function display(x,y,w,h,body){
    return group(x,y,round(0,5,w,h,'#121b34',15)+round(0,0,w,h,'url(#screen)',15,'#444f6b',1.7)+body);
  }
  const paint={
    violet:['#ffcea2','#ed935f','#a34122'],mint:['#8ceacf','#15a688','#08725d'],
    gold:['#ffdf97','#eda046','#b05e1d'],blue:['#a6d8ff','#549cef','#295fb9'],
    gray:['#dde5f8','#9faac2','#747f9c'],red:['#ffc1c8','#e8596e','#b33049'],
    metal:['url(#deck)','url(#edge)','#8591b3'],chip:['url(#chip)','#5234b7','#47279c']
  };
  // Cabinet projection. The oblique edges all run in the same direction.
  function solid(x,y,w,d,h,tone){
    const [top,front,side]=paint[tone];
    return group(x,y,shape(`M0 0h${w}l${d} -${d}v${h}l-${d} ${d}H0Z`,side,side,2)+
      shape(`M0 0h${w}v${h}H0Z`,front)+shape(`M0 0l${d} -${d}h${w}L${w} 0Z`,top,'#ffffffb0',1.4));
  }
  function unit(name='',tone='violet',w=40){
    return group(-w/2-6,-5,shape(`M-1 16h${w+5}l16 -16h-${w+5}Z`,'#19347332')+
      solid(0,0,w,13,12,tone)+line('M5 -4l5 -5',paint[tone][2],3)+
      (name?label(w/2+10,-7,name,14,'#1d2442',w-7):line(`M${w-8} 4v4`,'#fff',3)));
  }
  function port(x,y,active=false){
    return group(x,y,round(-23,-14,46,29,'#9ca8c6',4)+round(-20,-11,40,23,'#151c32',3)+
      each(8,i=>round(-15+i*4,-9,2.4,7,'#ffd590',.7))+round(-9,6,18,6,'#050b1c',1)+
      dot(28,-6,3.3,active?'#72ffcb':'#8992ac')+dot(28,5,3.3,active?'#ffdf96':'#8992ac'));
  }
  function deck(y=343,x=23,w=579,d=132){
    return group(x,y,shape(`M-4 51h${w+15}l${d} -${d}v-13H48Z`,'#1c2b5519')+
      solid(0,0,w,d,45,'metal')+shape(`M0 0l${d} -${d}h${w}L${w} 0Z`,'url(#board-grid)')+
      each(2,i=>dot(i?w-15:15,21,5,'#151c31')+line(`M${i?w-18:12} 21h6`,'#8995b5',2))+
      each(8,i=>line(`M${w+14+i*14} ${15-i*14}v11`,'#596587',5)));
  }
  function processor(x,y,title,active){
    return group(x,y,shape('M-69 32h99l47 -47h-99Z','#34427a35')+
      each(8,i=>line(`M${-55+i*11} 16v15m46 -46v-10`,'#b28951',5))+
      each(4,i=>line(`M${-62+i*10} ${19-i*10}h-11m100 0h10`,'#ac8857',4))+
      solid(-65,10,95,43,13,'chip')+
      during(active[0],active[1],shape('M-65 10l43 -43h95L30 10Z','#a084ff40','#bca5ff',4))+
      label(3,-10,title,20,'white',87)+dot(-55,16,3,'#81ffd6'));
  }
  function metric(x,y,key,events,width=124){
    return group(x,y,label(0,0,key,16,'#c0cbe8',width,'start',700)+
      changes(events.map(([t,v,c])=>[t,label(width,0,v,22,c||'#8affda',68,'end',740)])));
  }
  function wire(d,c,a,z){
    return line(d,'#a8b5d2',8)+line(d,'#f5f8ff',3)+(z>a?during(a,z,line(d,c,6)):'');
  }
  function packetInfo(top,rows,focus){
    return panel(25,13,275,163,
      round(15,15,8,22,purple,4)+label(34,26,top,20,navy,228,'start')+
      rows.map(([key,values],i)=>{
        const y=65+36*i;
        return (focus?.[i]?during(...focus[i],round(10,y-16,255,32,'#e3ddff',7)):'')+
          label(19,y,key,19,'#586480',102,'start')+
          changes(values.map(([t,s,c])=>[t,label(254,y,s,22,c||navy,143,'end')]));
      }).join(''));
  }
  function screen(title,columns,rows){
    return display(319,13,416,163,
      dot(21,24,5,'#7af0cf')+label(36,24,title,19,'#ebefff',250,'start')+
      label(398,24,columns,17,'#b9c6e5',136,'end')+line('M16 44H400','#515b78',1.5)+
      rows.map(([left,right,states],i)=>{
        const y=65+i*36;
        return changes(states.map(([t,tone,status,l=left,r=right])=>{
          const bg={win:'#127363',test:'#6654c7',fail:'#812d48',ok:'#384969'}[tone];
          return [t,(bg?round(10,y-16,396,32,bg,7):'')+
            label(23,y,l,21,tone==='skip'?'#a9b7d9':'#f4f7ff',183,'start')+
            label(242,y,status,17,tone==='win'?'#adffdb':'#e5ebff',79)+label(389,y,r,20,'#fff',105,'end')];
        }));
      }).join(''));
  }
  const record=(options,steps,notes,art,result=notes.at(-1))=>({options,steps,notes,art,result});
  function lanes(selected,lights){
    return each(3,i=>{
      const y=226+43*i,x=491-i*43;
      const d=`M317 271H352L${x-38} ${y}H${x+161}`;
      return wire(d,teal,...(i===selected?lights:[0,0]))+
        each(3,j=>group(x+j*54,y,shape('M-27 11H6L27 -10H-6Z','#b6c4da','#8393b4',1.6)))+
        group(x+172,y,round(-30,-15,60,30,navy,8)+
          (i===selected?during(...lights,round(-30,-15,60,30,teal,8)):'')+label(0,0,'P'+(i+1),20,'white'));
    });
  }
  function lookup(address){
    const routes=[['0.0.0.0',0],['10.1.0.0',16],['10.1.2.0',24]];
    const ip=s=>s.split('.').reduce((x,y)=>x*256+Number(y),0);
    const rows=routes.map(([network,bits],i)=>({
      prefix:network+'/'+bits,bits,port:i+1,
      matches:Math.floor(ip(address)/2**(32-bits))===Math.floor(ip(network)/2**(32-bits))
    }));
    const winner=rows.filter(r=>r.matches).reduce((best,row)=>best.bits>row.bits?best:row);
    return {rows,winner};
  }
  function router(n,k,b){
    const expiry=n===35;
    const alternate=n===22&&k===0?'192.0.2.7':'10.1.8.7';
    const address=b&&!expiry?alternate:'10.1.2.7';
    const ttl=expiry?b?2:1:64,expired=ttl<=1;
    const {rows,winner}=lookup(address),p=winner.port-1;
    const x=491-p*43,y=226+p*43;
    const queue=n===23,waits=queue&&p===2;
    const input=packetInfo('IPv4 packet',[
      ['Destination',[[0,address,purple]]],['TTL',[[0,ttl],[3.12,ttl+' → '+(ttl-1),expired?coral:teal]]],
      ['Payload',[[0,'1,200 B']]]],[[.66,3],[3,4]]);
    const memory=screen('Forwarding table','Output',rows.map(({prefix,port,matches},i)=>{
      const t=1+i*.38;
      return [prefix,'Port '+port,[[0,'',''],[t,'test','Check'],[t+.32,matches?'ok':'skip',matches?'Match':'Miss'],
        [2.24,port===winner.port?'win':matches?'ok':'skip',port===winner.port?'Best':matches?'Match':'Miss']]];
    }));
    const motion=slide(unit('IP'),[[0,25,288],[.72,140,288],[2.88,140,288],[3.25,224,288],[3.46,282,271]],0,3.46)+
      during(.74,2.88,line('M126 269V190l17 -14',purple,3,'5 6')+dot(126,269,5,purple))+
      during(1,3.48,line('M268 239L325 182',purple,3,'5 6'));
    const end=expired?during(3.45,6,round(365,239,255,62,'#fff1ef',10,'#da6372',2)+label(492,270,'TTL 0   ·   Discard',23,coral)):
      (queue?slide(unit('A','gold'),[[0,513,312],[4.54,513,312],[4.74,577,312],[4.93,634,312]]):'')+
      slide(unit('IP','mint'),[[3.48,294,271],[3.7,352,271],[4,x-38,y],[4.18,x+54,y],[queue&&!waits?4.24:4.75,x+54,y],[queue&&!waits?4.45:5.03,x+108,y],[queue&&!waits?4.74:5.38,x+172,y],[queue&&!waits?4.97:5.67,x+224,y]])+
      during(queue&&!waits?5:5.7,6,dot(x+224,y,14,teal)+label(x+224,y,'✓',19,'white'));
    const hardware=deck()+wire('M36 288H215L258 271',purple,0,3.48)+
      lanes(expired?-1:p,[3.45,6])+
      inspect('Input port','The port checks the received frame and extracts the IP packet.',
        solid(79,305,91,35,12,'gray')+label(120,327,'Input',19,navy))+
      inspect('Switching fabric','The forwarding lookup picks the output. The fabric connects this input to that output.',processor(275,272,'',[2.6,4]))+
      label(261,324,'Fabric',19,navy)+
      metric(61,365,'QUEUE',queue?[[0,1],[4.15,2],[4.69,1],[waits?5.39:4.74,0]]:expired?[[0,0]]:[[0,0],[4.15,1],[5.39,0]],103)+
      metric(196,365,'SENT',queue?[[0,0],[4.69,1],[waits?5.39:4.74,2]]:expired?[[0,0]]:[[0,0],[5.39,1]],82)+
      metric(308,365,'DROP',expired?[[0,0],[3.45,1,'#ff9cae']]:[[0,0]],83)+
      each(3,i=>group(448+53*i,365,port(0,0)+(p===i&&!expired?during(3.45,6,port(0,0,true)):'')));
    const steps=['Receive','Inspect','Choose','Switch','Queue','Send'];
    const notes=['Read the destination IP in the frame at the input.',
      'Test the installed network prefixes against '+address+'.',
      '/'+winner.bits+' wins. It matches the most leading bits.',
      'Reduce TTL to '+(ttl-1)+'. Connect the input to port '+winner.port+'.',
      queue?waits?'Both need port 3. The new packet waits behind A.':'A uses port 3. Port 2 can send at the same time.':'The packet waits in the queue for port '+winner.port+'.',
      'Port '+winner.port+' sends a new link frame to the next hop.'];
    if(expired){
      steps.splice(3,3,'Expire','Discard','Report');
      notes.splice(3,3,'TTL falls to zero before forwarding.','Discard the packet. No output queue receives it.','The router can report expiry with ICMP Time Exceeded.');
    }
    return record(expiry?['TTL 1','TTL 2']:['10.1.2.7',alternate],steps,notes,
      hardware+motion+end+inspect('IP header','Only the header is needed to select this route. The payload stays intact.',input)+
      inspect('Longest prefix match','Among all matching routes, the largest prefix length wins. Real hardware may compare them in parallel.',memory),
      expired?notes[4]:address+' matches /'+winner.bits+'. Port '+winner.port+' is the outgoing interface.');
  }
  function contention(b){
    const lines=['M80 236H190L245 275H331','M38 304H182L245 275H331'];
    const output=b?0:2;
    const y=b?226:312,x=b?491:405;
    const art=deck()+
      lines.map((d,i)=>wire(d,i?teal:purple,0,2.6)).join('')+
      lanes(2,[2,5.7])+(b?during(2,5.7,line('M317 248H352L453 226H629',purple,6)):'')+
      processor(268,275,'',[1.5,3.2])+label(248,325,'Fabric',18,navy)+
      slide(unit('A','mint'),[[0,79,236],[.76,175,236],[1.9,175,236],[2.28,260,275],[2.54,352,271],[2.86,367,312],[3.29,513,312],[3.95,513,312],[4.42,629,312]])+
      slide(unit('B'),[[0,34,304],[.76,128,304],[b?1.9:2.3,128,304],[b?2.28:2.6,258,b?243:275],[b?2.54:2.8,352,b?238:271],[b?2.88:3.1,x-38,y],[3.54,x+(b?108:54),y],[3.95,x+(b?108:54),y],[4.42,x+(b?229:108),y],...(b?[]:[[5.12,x+108,y],[5.59,x+229,y]])])+
      metric(60,365,'QUEUED',[[0,0],[3.18,1],[3.44,2],[4.2,b?0:1],[5.4,0]],127)+
      metric(232,365,'SENT',[[0,0],[4.2,b?2:1],[5.4,2]],91)+
      port(404,365,b)+port(477,365)+port(550,365,true)+
      packetInfo('Two input ports',[['A',[[0,'10.1.2.7',purple]]],['B',[[0,b?'192.0.2.1':'10.1.2.8',teal]]],['Arrive',[[0,'Together']]]],[[0,1],[0,1]])+
      screen('Fabric arbitration','Action',[
        ['A   →   P3','Send',[[0,'',''],[1,'test','Ready'],[2,'win','Grant'],[4.2,'ok','Sent']]],
        ['B   →   P'+(output+1),b?'Send':'Wait',[[0,'',''],[1.4,'test','Ready'],[2,b?'win':'fail',b?'Grant':'Busy'],[b?4.2:4.35,'win',b?'Sent':'Grant','B   →   P'+(output+1),'Send']]],
        ['Send turns',b?'1':'2',[[0,'','','Send turns','—'],[4,'ok','']]]]);
    return record(['Same output','Split outputs'],['Arrive','Lookup','Connect','Buffer','Transmit','Count'],[
      'A and B arrive on two different input links.',b?'The destinations select ports 3 and 1.':'Both destination addresses select port 3.',
      b?'The fabric can connect two separate outputs.':'Port 3 can send only one packet at a time.',
      b?'Each port gets one packet.':'A wins the tie. B waits in the same output queue.',
      b?'Both outputs transmit in the same turn.':'A leaves. B moves to the head of the queue.',
      b?'Two packets leave in one turn using two ports.':'B leaves next. One port needed two turns.'
    ],art);
  }
  function buffer(n,k,b){
    const workers=n===43,rate=workers?(b?80:160):b?80:150;
    const excess=Math.max(0,rate-100),capacity=100;
    const state=i=>({queued:Math.min(i*excess,capacity),dropped:Math.max(0,i*excess-capacity),sent:i*Math.min(rate,100)});
    const starts=[0,1.32,2.64],sample=i=>starts[i]+1.27;
    const fillTime=i=>starts[Math.floor(i*10/excess)]+.48+(i*10%excess)/excess*.7;
    const readings=name=>{
      if(name==='queued')return [[0,0],...Array.from({length:state(3).queued/10},(_,i)=>[fillTime(i),10*(i+1)])];
      return Array.from({length:4},(_,i)=>[i?sample(i-1):0,state(i)[name],name==='dropped'&&state(i)[name]?'#ff9baa':undefined]);
    };
    const timeline=Array.from({length:3},(_,i)=>{
      const start=starts[i];
      return slide(unit('In'),[[start,38,273],[start+.38,164,273],[start+.56,222,273]])+
        slide(unit('Out','mint'),[[start+.57,456,273],[start+1.12,617,273],[start+1.4,721,273]])+
        (state(i+1).dropped>state(i).dropped?slide(unit('×','red'),[[start+1.13,198,273],[start+1.45,147,318],[start+1.8,46,318]]):'');
    }).join('');
    const art=deck()+wire('M42 273H638',teal,0,4.5)+
      solid(184,298,320,49,17,'gray')+each(10,i=>{
        const x=193+i*30;
        const first=excess?Math.ceil((100-i*10)/excess):4;
        return group(x,293,shape('M0 0h25l36 -36H36Z','#737f9d')+
          (first<4?during(fillTime(9-i),6,solid(0,-6,25,36,9,first===1?'violet':'gold')):''));
      })+label(379,229,'Output buffer   ·   10 Mb per slot',21,navy)+
      label(345,324,'Capacity   100 Mb',19,navy)+timeline+
      metric(59,365,'HELD',readings('queued'),104)+metric(207,365,'SENT',readings('sent'),115)+metric(364,365,'LOST',readings('dropped'),103)+port(544,365,true)+
      packetInfo(workers?'Simultaneous replies':'Traffic rates',[
        [workers?(b?'2 × 40':'4 × 40'):'Arrivals',[[0,rate+' Mb/s',purple]]],['Service',[[0,'100 Mb/s',teal]]],['Excess',[[0,'+'+excess+' Mb/s',excess?coral:teal]]]],[[0,1],[1,2],[2,3]])+
      screen('Buffered by second','Lost',Array.from({length:3},(_,i)=>{
        const {queued,dropped}=state(i+1);
        return [(i+1)+' s  →  '+queued+' Mb',dropped+' Mb',[[0,'skip','',(i+1)+' s  →  —','—'],[sample(i),dropped?'fail':'win',dropped?'Full':'']]];
      }));
    return record(workers?['4 workers','2 workers']:['150 Mb/s','80 Mb/s'],['Arrivals','1 second','2 seconds','3 seconds','Loss','Result'],[
      rate+' Mb/s arrives at a 100 Mb/s output.',
      excess?excess+' Mb stays in the buffer after one second.':'All 80 Mb fits within one second of service.',
      excess?'After 2 s the buffer holds '+state(2).queued+' Mb.':'After 2 s there is still no backlog.',
      excess?'The full buffer cannot store the new excess.':'The output keeps up through the third second.',
      excess?state(3).dropped+' Mb lost over three seconds.':'No drops. There is still room for more traffic.',
      excess?'A larger buffer delays loss but cannot fix overload.':'The spare 20 Mb/s can absorb other traffic.'
    ],art,excess?'The queue grows by '+excess+' Mb in the first second. After 3 seconds, '+state(3).dropped+' Mb have been lost.':
      'The link carries all 80 Mb/s with 20 Mb/s to spare.');
  }
  function ethernet(k,b){
    const reply=k===2&&b,src=reply?'B':'A',dst=reply?'A':'B',inputPort=reply?2:1;
    const known=reply||k===0&&b;
    const out=reply?1:2;
    const recipients=known?[out]:[2,3];
    const prefix='Frame   '+src+' → '+dst;
    const art=deck()+wire('M31 279H287',purple,0,3)+
      lanes(out-1,[3,5.45])+
      (!known?during(3,5.45,line('M352 271L367 312H566',teal,6)):'')+
      processor(266,278,'',[1,3.5])+label(260,324,'Lookup',19,navy)+
      label(127,317,'Ingress P'+inputPort,20,navy)+
      slide(unit(src),[[0,35,279],[.75,145,279],[1.35,145,279],[2,268,267]])+
      recipients.map((target,j)=>{
        const i=target-1,x=491-43*i,y=226+43*i;
        return slide(unit(dst,j?'gold':'mint'),[[3,302,271],[3.32,352,271],[3.67,x-38,y],[4,x+58,y],[4.65,x+58,y],[5.16,x+116,y]])+during(5.16,6,dot(x+224,y,13,teal)+label(x+224,y,'✓',18,'white'));
      }).join('')+
      metric(60,365,'LEARNED',[[0,known?1:0],[1.32,known?2:1]],128)+
      metric(210,365,'COPIES',[[0,0],[3.45,recipients.length]],110)+
      each(3,i=>group(397+i*73,365,port(0,0)+(recipients.includes(i+1)?during(3,6,port(0,0,true)):'')))+
      packetInfo(prefix,[['Source',[[0,src,purple]]],['Target',[[0,dst,teal]]],['Input',[[0,'Port '+inputPort]]]],[[0,2],[2,3.5],[0,1]])+
      screen('MAC table','Port',[
        ['MAC '+src,'P'+inputPort,[[0,'skip','','MAC '+src,'—'],[1.32,'win','Learn'],[2.2,'ok','Saved']]],
        ['MAC '+dst,known?'P'+out:'—',[[0,'',''],[2.2,'test','Find'],[2.83,known?'win':'fail',known?'Hit':'Miss']]],
        ['Action',known?'P'+out:'P2 + P3',[[0,'skip','','Action','—'],[3.25,'win',known?'Unicast':'Flood']]]]);
    return record(k===0?['Empty table','B known']:['A sends to B','B replies'],['Receive','Learn','Find','Decide','Copy','Forward'],[
      'Port '+inputPort+' receives a frame from '+src+' for '+dst+'.',
      'Learn the source. Store '+src+' on port '+inputPort+'.',
      'Look up the destination '+dst+' in the MAC table.',
      known?dst+' is already mapped to port '+out+'.':'No entry for B. Exclude incoming port 1.',
      known?'Only the matching output receives a copy.':'Make one copy for each other eligible VLAN port.',
      known?'Send only on port '+out+'. Port 3 gets nothing.':'Flood to ports 2 and 3. B can now reply.'
    ],art);
  }
  function fabric(b){
    const j=b?0:2;
    // Three input buses cross three output buses. One gate closes to select the path.
    const x=294+j*100,y=269;
    const grid=each(3,i=>{
      const sy=231+i*38,sx=294+i*100;
      return wire('M170 '+sy+'H565',purple,...(i===1?[.35,2.25]:[0,0]))+
        label(138,sy,'In '+(i+1),20,navy)+line('M'+sx+' 212V324','#a4b3d2',9)+
        line('M'+sx+' 212V324','#f5f7fd',3)+
        group(sx,366,port(-10,0)+(j===i?during(2.5,6,port(-10,0,true)):'')+label(32,0,'P'+(i+1),18,'white'));
    })+each(3,i=>each(3,k=>dot(294+i*100,231+k*38,10,'#647397')+dot(294+i*100,231+k*38,5,'#d7dfec')));
    const art=deck()+grid+
      during(2.25,5.52,line('M170 269H'+x+'V334',teal,7)+dot(x,y,15,teal)+during(2.25,3.16,label(x,y,'✓',20,'white')))+
      slide(unit('IP'),[[0,165,y],[1,200,y],[2.59,200,y],[3.45,x,y],[4.32,x,315],[5.18,x,337]])+
      metric(61,366,'GATES',[[0,0],[2.25,1],[5.52,0]],111)+
      packetInfo('Crossbar switch',[
        ['Input',[[0,'2',purple]]],['Output',[[0,'Lookup'],[1.3,j+1,teal]]],['Gate',[[0,'Open'],[2.25,'Connected',teal],[5.52,'Released']]]],[[0,1],[1,2],[2,4]])+
      screen('Connection map','Output',eachRow());
    function eachRow(){
      return [0,1,2].map(i=>['Input '+(i+1),'—',i===1?[[0,'test','Ready'],[1.3,'ok','Request','Input 2','P'+(j+1)],[2.25,'win','Active','Input 2','P'+(j+1)],[5.52,'','Idle']]:[[0,'skip','Idle']]]);
    }
    return record(['To port 3','To port 1'],['Arrive','Select','Connect','Cross','Queue','Release'],[
      'The frame arrives on input 2, the middle row.',
      'The lookup requests the column for output '+(j+1)+'.',
      'Close the gate where row 2 meets column '+(j+1)+'.',
      'Data follows the connected row and column.',
      'The packet enters the selected output buffer.',
      'Release the gate. Another transfer can use it.'
    ],art);
  }
  function burst(b){
    const total=b?2:4,capacity=3;
    const accepted=Math.min(capacity,total),lost=total-accepted;
    const positions=Array.from({length:total},(_,i)=>[i*.41,1.86+i*1.28]);
    const labels=positions.map(([start,end],i)=>{
      const x=503-100*i;
      if(i>=capacity)return slide(unit('D','red',50),[[start,54,272],[start+.43,172,272],[start+.72,175,308],[start+.98,87,324]]);
      const points=[[start,58,272],[start+.37,205,272],[start+.7,x,272]];
      for(let j=0;j<i;j++)points.push([2.28+j*1.28,x+100*j,272],[2.62+j*1.28,x+100*(j+1),272]);
      points.push([end+.04,503,272],[end+.57,640,272]);
      return slide(unit('ABC'[i],['violet','gold','blue'][i],59),points);
    }).join('');
    const counters=[[0,0]];
    for(let i=0;i<accepted;i++)counters.push([positions[i][0]+.7,i+1]);
    for(let i=0;i<accepted;i++)counters.push([positions[i][1]+.46,accepted-i-1]);
    const art=deck()+wire('M51 272H634',purple,0,1.8)+
      each(3,i=>group(303+100*i,272,shape('M-47 15H13L47 -19H-13Z','#bcc8df','#8294b6',2)))+
      label(405,231,'First in, first out',21,navy)+label(305,316,'Tail',19,navy)+label(503,316,'Head',19,navy)+labels+
      metric(64,365,'WAITING',counters,124)+
      metric(236,365,'SENT',[[0,0],...positions.slice(0,accepted).map(([,end],i)=>[end+.46,i+1])],90)+
      metric(374,365,'LOST',lost?[[0,0],[1.69,1,'#ffa2b4']]:[[0,0]],98)+port(540,365,true)+
      packetInfo('Output queue',[['Capacity',[[0,'3 packets']]],['Burst',[[0,total+' packets',purple]]],['Service',[[0,'Busy'],[1.9,'Draining',teal],[positions[accepted-1][1]+.46,'Idle']]]])+
      screen('Slot contents','State',Array.from({length:3},(_,i)=>{
        const name='ABC'[i];
        return ['Packet '+name,'—',i<accepted?[[0,'skip',''],[positions[i][0]+.7,'test','','Packet '+name,'Queued'],[positions[i][1]+.46,'win','','Packet '+name,'Sent']]:[[0,'skip','','Free slot','—']]];
      }));
    return record(['4 arrivals','2 arrivals'],['Burst','Admit','Serve A','Serve B','Drain','Count'],[
      total+' packets arrive while the output is busy.',
      lost?'Three slots are full. D is discarded.':'There is still space for another packet.',
      'The oldest packet, A, leaves first.',
      'B moves to the head and gets the next turn.',
      lost?'C leaves last. All three slots are free.':'The queue is empty again.',
      accepted+' sent, '+lost+' lost. Compare the two burst sizes.'
    ],art);
  }
  function reliability(b){
    // One application delivery, even if two identical copies reach the receiver.
    const endpoint=(x,title)=>group(x,300,solid(0,0,207,61,53,'metal')+
      label(title==='Receiver'?152:111,-37,title,21,navy)+port(171,26,true));
    const arrow=(right,y,c)=>line(right?'M267 '+y+'H498l-10 -8m10 8-10 8':'M498 '+y+'H267l10 -8m-10 8 10 8',c,3,'6 7');
    const art=endpoint(21,'Sender')+endpoint(462,'Receiver')+
      arrow(true,239,purple)+arrow(false,304,teal)+
      slide(unit('#7','violet',51),[[0,194,265],[.2,268,239],[.87,494,239],[1.17,534,268]])+
      slide(unit('ACK','mint',56),[[1.4,554,296],[1.58,487,304],[1.99,377,304],...(b?[[2.54,183,304]]:[])])+
      (b?'':during(1.99,3.4,dot(377,304,19,coral)+label(377,304,'×',26,'white'))+
        slide(unit('#7','gold',51),[[3,184,271],[3.21,268,239],[3.92,490,239],[4.13,534,268]])+
        slide(unit('ACK','mint',56),[[4.46,554,296],[4.64,484,304],[5.43,177,304]]))+
      label(378,207,'Data #7',20)+changes(b?[[0,label(378,338,'ACK #7',19,teal)]]:[
        [0,label(378,338,'ACK #7',19,teal)],[1.99,label(378,338,'Lost ACK',19,coral)],[4.35,label(378,338,'ACK #7 again',19,teal)]])+
      metric(43,327,'TRIES',b?[[0,1]]:[[0,1],[3,2]],92)+metric(485,327,'COPIES',b?[[0,0],[1,1]]:[[0,0],[1,1],[4,2]],110)+
      packetInfo('Sender state',[
        ['Waiting for',[[0,'ACK #7'],[b?2.54:5.43,'—']]],
        ['Timer',b?[[0,'Running'],[2.54,'Stopped',teal]]:[[0,'Running'],[2.64,'Expired',coral],[3.06,'Restart'],[5.43,'Stopped',teal]]],
        ['Action',b?[[0,'Send #7'],[2.54,'Advance',teal]]:[[0,'Send #7'],[2.93,'Retry data',purple],[5.43,'Advance',teal]]]],[[0,1],[2,3],[3,4]])+
      screen('Receiver state','Value',[
        ['Expected next','#7',[[0,'',''],[1,'win','','Expected next','#8']]],
        ['Packet #7','—',[[0,'',''],[1,'ok','','Packet #7','Accept'],...(b?[]:[[4,'fail','','Packet #7','Duplicate']])]],
        ['App deliveries','0',[[0,'',''],[1.16,'win','','App deliveries','1']]]
      ])+round(50,370,660,12,'#bfc7dc',6)+
      slide(round(-9,-8,18,16,purple,6),b?[[0,59,376],[2.54,647,376]]:[[0,59,376],[2.64,701,376],[2.9,701,376],[3,59,376],[5.43,629,376]])+
      label(380,391,'Retransmission timer',17,muted);
    return record(['Lost ACK','ACK arrives'],['Send','Deliver','Wait',b?'Advance':'Retry','Check','Confirm'],[
      'Start a timer for data #7.',
      'Deliver #7 once. The receiver now expects #8.',
      b?'ACK #7 arrives before the deadline.':'The acknowledgment is lost. The timer expires.',
      b?'No retry is needed. The sender can advance.':'Retry data #7 with the same sequence number.',
      b?'The receiver still expects #8.':'A second #7 is a duplicate. Send another ACK.',
      b?'One copy arrived and the app received one item.':'Two copies arrived. The app received only one.'
    ],art);
  }
  function homeGateway(web,offline){
    const dst=web?'203.0.113.8':'192.168.1.42',out=web?1:2;
    const ready=!web||!offline;
    const title=web?'Other network → gateway':'Same network → printer';
    const art=deck()+wire('M35 280H277',purple,0,3)+lanes(ready?out:-1,[3,6])+
      processor(267,278,'',[2,4.5])+label(260,324,web?'Route':'Bridge',19,navy)+
      label(132,321,'Wi-Fi in',20,navy)+
      slide(unit('IP'),[[0,34,280],[1.46,141,280],[2.43,141,280],[3,268,269]])+
      (ready?slide(unit('IP','mint'),[[3.1,304,271],[3.4,352,271],[3.96,448-out*43,226+out*43],[4.65,586-43*out,226+out*43],[5.35,717-43*out,226+out*43]]):
        during(3,6,round(392,246,249,51,'#ffe0e4',10,'#dc6076',2)+label(517,271,'ISP link down',23,coral)))+
      metric(60,365,'LOCAL',[[0,0],[5.08,web?0:1]],103)+metric(200,365,'TO ISP',[[0,0],[5.08,web&&ready?1:0]],100)+
      metric(351,365,'ISP',[[0,offline?'OFF':'ON',offline?'#ffb0bc':'#95ffce']],92)+port(541,365,ready)+
      packetInfo('Laptop   ·   home /24',[
        ['My IP',[[0,'192.168.1.7']]],['Target',[[0,dst,purple]]],['First 24 bits',[[0,'Compare'],[1.2,web?'Different':'Match',web?coral:teal]]]],[[0,1],[.8,2],[1.2,2.6]])+
      screen('Home gateway','Interface',[
        ['Wired LAN','P1',[[0,'skip','']]],
        ['Provider','P2',[[0,offline?'fail':'',offline?'Down':'Up'],[2.8,web?offline?'fail':'win':'skip',offline?'Down':web?'Route':'Up']]],
        ['Wi-Fi printer','P3',[[0,'',''],[2.8,web?'skip':'win',web?'':'Bridge']]]]);
    return record(['Live view','Inside'],['Read','Compare','Choose','Process','Output','Result'],[
      'The laptop checks the target before using Wi-Fi.',
      'With this /24 mask, compare the first three numbers.',title+'.',
      web?'The gateway needs a route beyond the home LAN.':'The access point bridges the local Wi-Fi frame.',
      web?offline?'The gateway has no working link to the ISP.':'Port 2 reaches the provider.':'Port 3 represents the printer’s Wi-Fi link.',
      ready?web?'The request leaves the home network.':'The printer receives the job without using the ISP.':'The website is unreachable. Local Wi-Fi still works.'
    ],art);
  }
  function rack(x,y,name,active,end,tone='gray'){
    return group(x,y,shape('M-56 7h82l33 -33H-23Z','#19234227')+
      each(3,i=>group(-53,-20-26*i,solid(0,0,76,34,23,tone)+
        round(6,6,46,10,navy,3)+dot(64,11,4,'#414a67')+(end>active?during(active,end,dot(64,11,5,'#65ffb6')):'')))+
      label(0,25,name,21,ink,150));
  }
  function dns(b){
    const hosts=['Root','.com','Authority'];
    // Every upstream question and its reply fit inside the same caption.
    const ask=i=>2+i, reply=i=>ask(i)+.88;
    const mapping=['.com servers','Zone servers','192.0.2.8'];
    const art=panel(24,12,712,74,label(19,22,'Browser asks for an IPv4 address',18,'#515c75',394,'start')+
      label(19,50,'www.example.com',25,navy,388,'start')+changes([[0,label(685,39,'A record',23,purple,253,'end')],
        [5,label(685,39,'192.0.2.8',25,teal,250,'end')]]))+
      each(3,i=>{
        const x=118+i*262,start=ask(i);
        const d='M380 317L'+x+' 213';
        return line(d,'#9ca7c3',3,'6 7')+
          (!b?during(start,reply(i),line(d,purple,4))+
          slide(dot(0,0,9,purple),[[start,380,317],[start+.36,x,213]])+
          slide(dot(0,0,9,teal),[[start+.42,x,213],[reply(i),380,317]]):'')+
          rack(x,209,'',start,b?start:reply(i))+round(x-68,216,136,29,paper,8)+label(x,231,hosts[i],20,ink,123)+
          (b?during(start,6,round(x-77,249,154,34,'#e5eaf4',9)+label(x,266,'Skipped',18,navy)):during(start+.42,6,round(x-94,249,188,34,'#d0f7e6',9)+label(x,266,mapping[i],18,teal,174)));
      })+
      display(149,302,462,82,label(18,23,'Resolver cache',19,'#c9d5f9',200,'start')+
        changes([[0,label(442,23,b?'42 s left':'Expired',20,b?'#86f4ca':'#ffc186',180,'end')],[b?1:reply(2),label(442,23,b?'Cache hit':'TTL 60 s',20,'#86f4ca',180,'end')]])+
        changes((b?[[0,'www.example.com   →   192.0.2.8']]:[[0,'No usable address'],[reply(0),'Next   →   .com'],[reply(1),'Next   →   example.com'],[reply(2),'Stored   →   192.0.2.8']]).map(([t,s])=>[t,label(231,55,s,23,'white',430)])))+
      (b?slide(round(-18,-16,36,32,'#96fadc38',6,'#87f0c6',2),[[0,194,357],[.99,550,357]]):'')+
      metricOnPaper(52,'Queries',b?[[0,0]]:[[0,0],[ask(0),1],[ask(1),2],[ask(2),3]])+
      metricOnPaper(706,'Replies',b?[[0,0]]:[[0,0],[reply(0),1],[reply(1),2],[reply(2),3]]);
    function metricOnPaper(x,title,events){
      return label(x,330,title,18,muted)+changes(events.map(([t,v])=>[t,label(x,364,v,31,ink)]));
    }
    return record(['Expired','Cached'],['Ask','Cache','Root','.com','Answer','Return'],[
      'The browser needs the site’s IP address.',
      b?'The saved A record has 42 seconds left.':'No cached answer or referral is usable. Ask the root.',
      b?'Skip external queries. No root lookup is needed.':'The root refers the resolver to .com.',
      b?'The resolver also skips the .com servers.':'The .com reply names the servers for example.com.',
      b?'Read the saved A record from the cache.':'The authoritative answer goes into the cache.',
      b?'The same address returns with zero DNS queries upstream.':'Three upstream queries. The answer lasts 60 seconds.'
    ],art);
  }
  function shortest(b){
    const cost=b?9:3,total=2+cost,via=total<8;
    const nodes=[[104,274,'A'],[381,127,'B'],[656,274,'C']];
    const edge=(i,j,w,x,y,start,win)=>{
      const d='M'+nodes[i][0]+' '+nodes[i][1]+'L'+nodes[j][0]+' '+nodes[j][1];
      return line(d,'#aebad0',10)+during(start,4,line(d,purple,7))+
        (win?during(4,6,line(d,teal,8)):'')+round(x-52,y-21,104,42,'#e6eaff',10,'#a7a6e0')+label(x,y,'Cost '+w,21,navy);
    };
    const art=edge(0,1,2,207,144,.55,via)+edge(1,2,cost,547,144,2.23,via)+edge(0,2,8,380,220,1,!via)+
      nodes.map(([x,y,name],i)=>group(x,y,solid(-68,0,98,40,32,'metal')+processor(0,-23,name,[i===2?4:i*1.66,6])+
        port(-15,16,true)+changes((i===0?[[0,'Start   0']]:i===1?[[0,'Unknown'],[.88,'Best   2']]:[[0,'Unknown'],[1.4,'Best   8'],[3.6,'Best   '+Math.min(8,total)]]).map(([t,v])=>[t,label(0,-84,v,22,ink)])))).join('')+
      during(2,4,slide(dot(0,0,10,purple),[[2,143,249],[2.55,341,148],[2.82,423,150],[3.42,612,249],[4,612,249]]))+
      slide(unit('IP','mint'),via?[[4.48,106,268],[5.14,380,123],[5.8,652,266]]:[[4.48,106,268],[5.8,652,268]])+
      display(24,337,712,49,label(18,25,'A → C',23,'white',103,'start')+
        changes([[0,'Initialize A to zero'],[1,'Direct   =   8'],[2,'Via B   =   2 + '+cost],[3,'Compare   '+total+' and 8'],[4,via?'Next hop B   ·   Total cost = 5':'Next hop C   ·   Total cost = 8']].map(([t,s])=>[t,label(687,25,s,22,'#99ffdb',547,'end')])));
    return record(['B–C costs 3','B–C costs 9'],['Start','Discover','Settle B','Compare','Install','Forward'],[
      'Start at A with distance zero. Inspect its links.',
      'Direct distances from A are 2 to B and 8 to C.',
      'B is closer. Settle B and inspect the edge to C.',
      'The candidate via B costs 2 + '+cost+' = '+total+'.',
      via?'Replace 8 with 5. Install B as the next hop.':'Keep 8. The path through B costs 11.',
      via?'The two-hop route costs less than the direct link.':'The direct link wins after the cost increase.'
    ],art);
  }
  function wifi(b){
    const waves=each(4,i=>during(.13+i*.17,6,line('M'+(171+i*23)+' 103q38 44 0 88',i%2?purple:'#9482ef',6)));
    const art=group(47,102,solid(-4,85,91,21,13,'metal')+round(0,-60,97,145,navy,16)+round(6,-53,85,130,'#eeeafe',11)+
        label(49,-23,'Wi-Fi',21,navy)+changes([[0,label(49,17,'…',28,purple)],[.86,dot(49,17,18,teal)+label(49,17,'✓',24,'white')]])+label(49,59,'Phone',17,navy))+
      waves+group(295,159,solid(0,0,127,42,40,'metal')+port(33,21,true)+port(93,21,true)+
        line('M36 -28V-99M143 -28V-99',navy,8)+label(84,-21,'AP',22,navy))+
      rack(636,186,'DHCP server',2.2,b?5.7:2.36,'blue')+
      line('M465 160H574','#8f99b2',5)+
      slide(unit('Find','violet',60),[[1.45,144,115],[1.84,377,115],[2.32,617,154]])+
      (b?slide(unit('Offer','mint',63),[[2.37,617,154],[2.78,377,115],[3.22,149,115]])+
        slide(unit('Ask','violet',56),[[3.26,149,115],[3.64,377,115],[4.08,617,154]])+
        slide(unit('ACK','mint',56),[[4.16,617,154],[4.54,377,115],[4.88,150,115]]):
        during(2.4,6,dot(520,159,20,coral)+label(520,158,'×',28,'white')))+
      display(25,248,710,134,label(19,26,'Phone settings',21,'#eaf0ff',230,'start')+
        line('M15 47H692','#546181',1.4)+
        [['Wi-Fi',.86,'Associated'],['IPv4 address',4.88,'192.0.2.17'],['Gateway',4.88,'192.0.2.1']].map(([s,t,r],i)=>
          label(117+236*i,71,s,18,'#c4cee9')+changes([[0,label(117+236*i,105,'—',22,'white')],
          [t,label(117+236*i,105,b||!i?r:'Missing',23,b||!i?'#89f7d2':'#ffadbe')]])).join(''));
    return record(['No lease','Lease OK'],['Associate','Discover','Offer','Request','ACK','Ready'],[
      'The phone associates with the access point.','DHCP Discover asks for network settings.',
      b?'The server offers an address.':'No reply. The Wi-Fi link is still active.',
      b?'The phone requests the offered address.':'No offer means there is no address to request.',
      b?'DHCP ACK confirms the lease and gateway.':'Without a lease the IPv4 settings stay empty.',
      b?'Lease valid. The phone can now use this IPv4 route.':'No lease. Wi-Fi alone does not configure IPv4.'
    ],art);
  }
  function identity(b){
    const dns=b?'news.example':'mail.example';
    const art=panel(37,32,326,299,round(0,0,326,43,'#dee4f6',14)+each(3,i=>dot(24+19*i,21,5,['#ff8396','#f5be4d','#2ebb9a'][i]))+
      label(169,22,'Browser',18,navy)+label(163,82,'Requested site',20,'#55617b')+
      round(19,105,288,51,'#ebe6ff',9)+label(163,130,'news.example',26,purple)+
      changes([[0,label(163,226,'Checking identity…',21,navy)],[4,dot(163,212,27,b?teal:coral)+label(163,212,b?'✓':'×',32,'white')+
        label(163,267,b?'Name matches':'Name mismatch',22,b?teal:coral)]]))+
      panel(410,32,313,299,label(156,31,'Server certificate',22,navy)+line('M18 58H294','#c5cce1')+
        label(157,83,'DNS name',20,'#55617b')+round(16,105,281,51,b?'#ddf7ee':'#ffe4ea',9)+label(156,130,dns,26,b?teal:coral)+
        label(156,195,'Issuer chain',19,'#55617b')+changes([[0,label(156,243,'Checking…',22,navy)],
          [1.49,round(60,223,191,43,'#c5f5df',8)+label(156,244,'✓ Trusted',23,teal)]]))+
      during(2,6,line('M345 162H426',b?teal:coral,4,'4 6')+dot(385,162,20,b?teal:coral)+label(385,162,b?'=':'≠',26,'white'))+
      slide(round(-17,-23,34,46,'#ac94ff42',5,purple,2),[[2.1,460,162],[3.25,672,162]])+
      changes([[0,label(380,368,'Service identity check',22)],[4.62,label(380,368,b?'Continue the handshake':'Stop before sending HTTP data',23,b?teal:coral)]]);
    return record(['Wrong name','Right name'],['Request','Trust','Read','Compare','Verify','Decide'],[
      'The browser wants to connect to news.example.',
      'The certificate chains to a trusted issuer.',
      'Read the DNS identity from the certificate.',
      'Compare the requested name with '+dns+'.',
      b?'The name matches the requested service.':'A trusted certificate for another site fails here.',
      b?'Continue with the remaining handshake checks.':'Stop the connection because of the name mismatch.'
    ],art);
  }
  const studio=createStudio({each,group,line,round,dot,shape,label,inspect,gradient,during,changes,slide,record,solid,unit,port,paint,navy,ink,muted,paper,purple,teal,coral});
  function build(n,k,web,offline,b){
    let model;
    if(n===1&&k===0)model=b?homeGateway(web,offline):studio.home(web,offline);
    else if(n===1&&k===1)model=studio.resource(b);
    else if(n===1&&k===4)model=studio.httpMessage(b);
    else if(n===1&&k===5)model=studio.internetRoute(b);
    else if(n===1&&k===2)model=studio.physical(b);
    else if(n===1&&k===3)model=studio.sharing(b);
    else if(k===0&&[20,21,43].includes(n))model=studio.pressure(n,b);
    else if(k===0&&[30,31,32].includes(n))model=studio.routeCost(n,b);
    else if(n===10&&k===0)model=studio.demo.multiplex(b);
    else if(n===26&&k===0)model=studio.demo.translate(b);
    else if(n===42&&k===0)model=studio.demo.teams(b);
    else if(n===4&&k===1)model=studio.demo.delay(b);
    else if(n===18&&k===1)model=studio.demo.bytes(b);
    else if(n===19&&k===1)model=studio.demo.handshake(b);
    else if(n===20&&k===1)model=studio.demo.recovery(b);
    else if(n===21&&k===1)model=studio.demo.feedback(b);
    else if(n===11&&k===2)model=dns(b);
    else if(n===31&&k===2)model=shortest(b);
    else if(n===47&&k===2)model=wifi(b);
    else if(n===57&&k===2)model=identity(b);
    else if(n===17&&k===2)model=reliability(b);
    else if(n===23&&k===1)model=fabric(b);
    else if(n===24&&k===0)model=burst(b);
    else if(n===23&&k===2)model=contention(b);
    else if(n===23||n===22&&k<2||n===35&&k===1)model=router(n,k,b);
    else if(n===24&&k===2||n===43&&k===2)model=buffer(n,k,b);
    else if(n===41&&k!==1)model=ethernet(k,b);
    else if(k===2&&n!==1)model=studio.example(n,b);
    return model;
  }
  function outcomes(lesson){
    return [false,true].map(b=>{
      const {options,result}=build(lesson.number,2,false,false,b);
      return '<p><b>'+esc(options[+b])+'</b> '+esc(result)+'</p>';
    }).join('');
  }
  function render(lesson,k,web,offline,choice){
    const n=lesson.number;
    const b=choice??(k===2&&[3,13,32,38,41,46,50,59].includes(n));
    const model=build(n,k,web,offline,b);
    if(!model)return null;
    const {options,steps,notes,art,result}=model;
    const offsets={Queue:.36,Choose:.79,Drain:.88,Transmit:.76,Confirm:.82,Count:.82,Send:.84,'2 seconds':.78,'3 seconds':.94,ACK:.95,Decide:.84};
    const stops=steps.map((name,i)=>((i+(offsets[name]??.56))*duration/beats).toFixed(2));
    const description=lesson.title+'. '+options[+b]+'. '+notes.join(' ');
    return `<svg class="mechanism cutaway" viewBox="0 0 760 ${model.height||405}" data-notes="${esc(notes.join('|'))}" data-duration="${duration}" data-stops="${stops.join(',')}" data-steps="${esc(steps.join('|'))}" data-options="${esc(options.join('|'))}" data-choice="${+b}" data-result="${esc(result)}" role="group" aria-label="${esc(description)}" stroke-linecap="round" stroke-linejoin="round">${defs}${art}</svg>`;
  }
  return {render,lookup,outcomes,picture:studio.picture};
})();
