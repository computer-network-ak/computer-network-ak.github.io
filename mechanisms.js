// Three inspectable states per experiment. The same model drives both players.
const mechanisms = (() => {
  'use strict';
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const ink='var(--ink)', muted='var(--muted)',line='var(--line)',paper='var(--card)';
  const purple='#6552d9',green='#07836f',red='#c63653',gray='#8895ae';
  const colors={
    p:['#e7e2ff','#4934b1'],g:['#cff5e8','#00654e'],r:['#ffe0e6','#a32140'],
    b:['#d7ebff','#15518f'],o:['#ffebc6','#854603'],s:['#e9edf5','#485878'],
    w:[paper,ink],d:['#232947','#fff']
  };
  const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
  const rect=(x,y,w,h,c,r=10,b='none',sw=1.6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${b}" stroke-width="${sw}"/>`;
  const path=(d,c=gray,w=3,dash='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-dasharray="${dash||'none'}"/>`;
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const text=(x,y,s,size=22,c=ink,max=636,weight=680)=>{
    const unit=[...String(s)].reduce((w,a)=>w+(' il.,:!|'.includes(a) ? .32 : 'MW@%→✓×'.includes(a) ? .94 : .615),0);
    return `<text x="${x}" y="${y}" dy=".34em" text-anchor="middle" font-size="${Math.min(size,max/Math.max(1,unit))}" font-weight="${weight}" fill="${c}">${esc(s)}</text>`;
  };
  const image=(kind,x,y,w)=>`<image href="art/${kind}.webp" x="${x-w/2}" y="${y-w*.45}" width="${w}" height="${w*.9}"/>`;
  function box(x,y,w,h,s,t='w',focus=false,size=22) {
    const [bg,fg]=colors[t];
    return rect(x-w/2,y-h/2,w,h,bg,10,focus?purple:t==='w'?line:'none',focus?3:1.5)+text(x,y,s,size,fg,w-13);
  }
  const down=(x,y)=>path(`M${x} ${y-10}v18m-6-6 6 6 6-6`,gray,3);
  const heading=s=>text(340,36,s,28);
  const row=(y,labs,tones=[],focus=-1,x=24,w=632,h=51)=>{
    const dx=w/labs.length;
    return labs.map((s,i)=>box(x+dx*(i+.5),y,dx-6,h,s,tones[i]||'w',focus===i,23)).join('');
  };
  function table(head,rows,active,tones=[]) {
    const dx=628/head.length;
    const cells=(values,y,c,size)=>values.map((v,i)=>text(26+(i+.5)*dx,y,v,size,c,dx-15)).join('');
    return rect(22,70,636,238,paper,16,line)+cells(head,99,muted,20)+
      rows.map((values,i)=>{
        const dy=176/rows.length,y=124+(i+.5)*dy;
        const [bg,fg]=colors[tones[i]||'w'];
        return rect(30,y-dy/2+3,620,dy-6,bg,9,active===i?purple:line,active===i?3:1)+cells(values,y,fg,23);
      }).join('');
  }
  // Horizontal counters with a common scale, usable capacity shown by a tick.
  function bars(title,items,limit,f,threshold=0) {
    return heading(title)+items.map(([label,value,unit,t],i)=>{
      const y=106+i*80;
      return text(99,y,label,22,ink,152)+rect(190,y-20,325,40,'#adb7cc38',8)+
        rect(190,y-20,325*value/limit,40,colors[t][0],8,f===i?purple:gray,f===i?3:1)+
        (threshold?path(`M${190+325*threshold/limit} ${y-26}v52`,red,2,'4 5'):'')+
        text(586,y,value+' '+unit,23,f===i?ink:muted,126);
    }).join('');
  }
  function ledger(title,headers,rows,tones) {
    return f=>heading(title)+table(headers,rows,Math.min(rows.length-1,f),tones);
  }
  // Three checkpoints with explicit evidence, a condition and a verdict.
  function checks(title,kind,steps) {
    return f=>heading(title)+image(kind,111,159,171)+
      box(111,270,171,50,['Inspect','Evaluate','Result'][f],'p',true)+
      path('M228 104V269',gray,3)+steps.map(([label,result,t],i)=>{
        const y=104+82*i;
        return dot(228,y,18,i===f?purple:gray)+text(228,y,i+1,20,'white')+
          rect(261,y-33,398,66,paper,12,i===f?purple:line,i===f?3:1.5)+
          text(362,y,label,22,ink,180)+box(554,y,188,46,i>f?'…':result,i>f?'s':t);
      }).join('');
  }
  // Sequence charts keep endpoint state, time and failed transmissions visible together.
  function sequence(title,left,right,events) {
    return f=>heading(title)+box(102,88,170,44,left,'p')+box(578,88,170,44,right,'b')+
      path('M102 111V309M578 111V309',gray,2,'4 6')+
      events.map(([label,dir,at,failed],i)=>{
        const y=137+i*159/(events.length-1),x=dir?102:578,end=failed?(dir?502:178):(680-x);
        const c=failed?red:at===f?purple:gray;
        return `<g opacity="${at>f ? .42 : 1}">`+dot(x,y,6,c)+path(`M${x} ${y}H${end}`,c,at===f?4:2,failed?'7 6':'')+
          path(failed?`M${end-8} ${y-8}l16 16m-16 0 16-16`:`M${end+(dir?-12:12)} ${y-8}L${end} ${y}l${dir?-12:12} 8`,c)+
          box(340,y,Math.min(303,26+label.length*13),38,label,failed?'r':at===f?'p':'w',false,21)+'</g>';
      }).join('');
  }
  function experiment(options,draw,...notes) {return {options,draw,notes};}
  function model(n,k,b,web,offline) {
    const ex=k===2;
    if(k===1){
      const guided=walkthrough(n,b);
      if(guided)return guided;
    }
    switch(n) {
      case 1: return intro(k,b,web,offline);
      case 2: {
        const a=b?12:100,z=50;
        if(!ex)return experiment(['Direct peer','Via transit'],f=>heading('Which networks have an agreement?')+
          image('router',100,140,116)+image('globe',340,107,97)+image('server',580,140,116)+
          path('M160 138L281 105M399 105L520 138',b?green:gray,b?6:2)+path('M112 206Q340 330 568 206',b?gray:green,b?2:6,b?'7 9':'')+
          box(100,202,144,40,'Home ISP','p',!f)+box(340,175,160,40,'Transit ISP',b?'g':'s',f===1&&b)+
          box(580,202,157,40,'Content ISP','b',f===2)+box(340,267,218,44,b?'No direct link':'Direct peering',b?'s':'g',f===1&&!b),
          'Your provider needs a route to the site.',b?'A transit provider sells access to other networks.':'The two networks exchange traffic directly.',b?'The selected route crosses three networks.':'This route skips the transit provider.');
        return experiment(['Fast Wi-Fi','Weak Wi-Fi'],f=>bars('One download across two access links',[
          ['Wi-Fi',a,'Mb/s','p'],['Fiber',z,'Mb/s','b'],['Path limit',Math.min(a,z),'Mb/s','g']],100,f),
          'The laptop shares radio time with nearby devices.','The home gateway uses a separate fiber link.',b?'Wi-Fi now limits the download to 12 Mb/s.':'Fiber limits this path to 50 Mb/s.');
      }
      case 3: {
        const busy=!b,slots=Array.from({length:6},(_,i)=>i%2?'B':'A');
        const fixed=slots.map(s=>s==='B'&&!busy?'Idle':s);
        const dynamic=slots.map(s=>s==='B'&&!busy?'A':s);
        const tones=a=>a.map(v=>v==='A'?'p':v==='B'?'g':'s');
        return experiment(['Both busy','B silent'],f=>heading('Six equal turns on one link')+
          text(340,85,'Circuit switching   ·   reserved turns',22)+row(137,fixed,tones(fixed),[0,1,5][f])+
          text(340,207,'Packet switching   ·   next waiting user',22)+row(259,dynamic,tones(dynamic),[0,1,5][f])+
          text(340,310,'Time   →',18,muted),
          'A has data ready whenever the link is free.',busy?'B uses every other turn in this example.':'B has no data. Its three reserved turns go idle.',
          busy?'Both links use 6 of 6 turns.':'A uses 6 turns instead of 3 on the shared link.');
      }
      case 4: {
        const rate=b?100:10,ms=12000/(1000*rate);
        return ex?experiment(['10 Mb/s','100 Mb/s'],f=>bars('What limits a 100 Mb/s transfer?',[
          ['Demand',100,'Mb/s','p'],['Narrow link',rate,'Mb/s','b'],['Excess',100-rate,'Mb/s',b?'g':'r']],100,f),
          'The sender has a fast local connection.','The narrow link serves '+rate+' megabits each second.',
          b?'Demand fits. Propagation still takes time.':'90 Mb/s must wait, be dropped or be avoided.'):
          experiment(['10 Mb/s','100 Mb/s'],f=>bars('One 1,500-byte packet   ·   12,000 bits',[
            ['Send bits',ms,'ms','p'],['Propagation',5,'ms','b'],['Total',Number((5+ms).toFixed(2)),'ms','g']],7,f),
            'Send time = 12,000 bits ÷ '+rate+' million bits/s.','The signal still takes 5 ms to cross this link.','Here we ignore processing and queueing time.');
      }
      case 5:case 37: {
        const wifi=n===37&&!b;
        const frame=wifi?'Wi-Fi':b?'Ethernet · next hop':'Ethernet · first hop';
        const layers=[b?'MAC B':wifi?'Wi-Fi MAC':'MAC A','IP','TCP','HTTP data','FCS'];
        return experiment(n===37?['Wi-Fi','Ethernet']:['First hop','Next hop'],f=>heading(frame+'   ·   inside the frame')+
          row(98,['TCP','HTTP data'],['b','g'],f===0?0:-1,230,330)+down(395,142)+
          row(186,['IP','TCP','HTTP data'],['p','b','g'],f===1?0:-1,118,442)+down(340,230)+
          row(274,layers,['o','p','b','g','o'],f===2?0:-1)+
          text(340,317,b?'New frame   ·   next link':'Local frame   ·   first link',19,muted),
          'TCP adds ports so the host can select a socket.','IP adds the destination host’s address.',
          b?'New local addresses and FCS wrap the IP packet.':'The link adds local addressing and an error check.');
      }
      case 7:case 15: {
        const dns=n===15;
        const port=b?51002:51001;
        const selected=dns&&b?'UDP':'TCP';
        return experiment(dns?['Web reply','DNS reply']:['Client A','Client B'],f=>
          heading(dns?'Incoming '+selected+'   ·   destination '+port:'Server TCP port 443   ·   source '+port)+
          table(['Protocol',dns?'Local port':'Client port',dns?'Owner':'Connection'],[
            ['TCP','51001',dns?'Browser':'Socket A'],[dns?'UDP':'TCP','51002',dns?'Resolver':'Socket B'],
            [selected,port,'→ '+(dns?b?'Resolver':'Browser':b?'Socket B':'Socket A')]],f===2?2:Number(b),[b?'s':'p',b?'p':'s',f===2?'g':'w']),
          dns?'IP delivers a reply to this host.':'Both clients contact the same server address.',
          dns?'The OS checks the protocol and local port.':'The server also checks the client IP and port.',
          'Only the matching socket receives these bytes.');
      }
      case 8:case 10:case 18: return streams(n,ex,b);
      case 9: {
        if(!ex)return intro(4,b);
        return experiment(['Unchanged','New image'],f=>heading('Revalidate a cached image')+
          row(103,['Browser   ·   “v1”',b?'Server   ·   “v2”':'Server   ·   “v1”'],['p','b'],!f?0:1)+
          down(340,148)+box(340,192,550,54,'If-None-Match: “v1”   '+(b?'≠ “v2”':'= “v1”'),b?'o':'g',f===1)+
          down(340,237)+box(340,282,443,53,b?'200 + new image':'304 · no body','p',f===2),
          'The browser sends its stored tag for comparison.',b?'The server now has a different version.':'The stored tag still matches the current image.',
          b?'Replace the old copy with the response body.':'Reuse the local bytes. No image is downloaded.');
      }
      case 11: {
        const ttl=b?42:0;
        return experiment(['Expired','Cached'],f=>heading('A record   ·   www.example.com')+
          box(340,92,470,49,'Resolver cache   ·   '+ttl+' s remaining',ttl?'g':'o',!f)+
          (ttl?down(340,139)+box(340,182,368,53,'Skip external queries','g',f===1):
          row(182,['Root → .com','.com → zone','Authority'],['p','b','g'],f))+
          down(340,228)+box(340,274,554,56,'www.example.com   →   192.0.2.8','g',f===2),
          ttl?'A fresh record is already in the resolver.':'An expired answer cannot be reused here.',
          ttl?'The resolver can answer from its cache.':'Root and .com refer the resolver to the zone.',
          'The result is an IPv4 address, not a web page.');
      }
      case 12: return ex?experiment(['Cache hit','Cache miss'],checks('Video segment 24   ·   edge cache','server',[
        ['Local copy',b?'Missing':'Fresh',b?'o':'g'],['Origin reads',b?'1 request':'0 requests','p'],['Served by',b?'Edge after fill':'Local edge','g']]),
        'The edge checks for a usable copy.',b?'Fetch a copy from the origin and store it.':'A fresh copy avoids an origin request.','The edge returns the requested segment.'):
        experiment(['Offline','Online'],checks('A message for Lia','envelope',[
          ['Mail transfer','Accepted','g'],['Mailbox','1 message','p'],['Lia’s device',b?'Synced':'Offline',b?'g':'o']]),
          'SMTP transfers mail to the receiving service.','The service stores a copy in Lia’s mailbox.',b?'The mail app can now fetch the message.':'The mailbox keeps the message until Lia returns.');
      case 13: {
        const rate=b?3:6,time=rate*2/4;
        return experiment(['6 Mb/s','3 Mb/s'],f=>bars('2 seconds of video   ·   4 Mb/s link',[
          ['Buffer',2,'s','b'],['Download',time,'s',time>2?'r':'g'],['Stall',Math.max(0,time-2),'s','r']],3,f,2),
          'Playback starts with two seconds in reserve.',rate*2+' Mb ÷ 4 Mb/s = '+time+' s to fetch the next part.',
          time>2?'The buffer empties one second too soon.':'The segment arrives with 0.5 s left to play.');
      }
      case 14: {
        const chunks=b?['HELLO']:['HE','LLO'];
        if(!ex)return experiment(['Listen','Connect'],checks('TCP echo server','server',[
          ['bind()','Port 5050','p'],['listen()','Ready','g'],['accept()',b?'New socket':'Waiting',b?'g':'o']]),
          'Bind the server to its local port.','Listen for incoming connections.',b?'Use the accepted socket for this client.':'Accept waits until a connection is available.');
        return experiment(['Split read','One read'],f=>heading('Echo service   ·   expected length = 5')+
          row(96,['H','E','L','L','O'],Array(5).fill('p'))+down(340,139)+
          row(184,chunks.map(x=>'recv()  →  '+x),['b','b'],!f?0:chunks.length-1)+down(340,229)+
          box(340,275,496,57,!f&&!b?'HE  ·  2 of 5 bytes':'HELLO  ·  5 of 5 bytes',!f&&!b?'o':'g',f===2),
          'One write can arrive in several reads.',b?'The first read supplied all five bytes.':'Read again and append the remaining bytes.','Only echo the complete five-byte message.');
      }
      case 16: {
        if(!ex)return experiment(['Intact','Damaged'],f=>heading('UDP   ·   8-byte header + 32-byte request')+
          row(99,['Source 51002','Destination 53'],['p','p'],!f?1:-1)+row(166,['Length 40',b?'Checksum mismatch':'Checksum valid'],['b',b?'r':'g'],f===1?1:-1)+
          row(241,['DNS question   ·   32 bytes'],['s'])+text(340,302,b?'Discard damaged datagram':'Deliver to DNS socket',23,ink),
          'Ports identify the endpoints.','The receiver checks the header and data.',b?'This checksum fails. UDP does not retry.':'Pass the payload to the listening socket.');
        return experiment(['Reply lost','Reply arrives'],sequence('DNS over UDP','Resolver','Server',[
          ['Query 41',1,0],[b?'Answer 41':'No reply',0,1,!b],b?['Next query 42',1,2]:['App retries 41',1,2]]),
          'The resolver sets a timer for this query.',b?'The reply matches the outstanding query.':'The resolver times out waiting for an answer.',
          b?'The resolver can move on to a new query.':'The application chooses to retry. UDP does not.');
      }
      case 17: {
        if(!ex)return experiment(['Go-Back-N','Selective repeat'],f=>heading('Frame 2 is lost   ·   window of 4')+
          row(97,['1','× 2','3','4'],['g','r','p','p'],1)+text(340,157,'Receiver after the gap',21,muted)+
          row(198,['Kept','Missing',...Array(2).fill(b?'Buffered':'Discarded')],['g','r',b?'b':'s',b?'b':'s'],f===1?2:-1)+
          box(340,282,520,57,b?'Retry 2 only':'Retry 2, 3 and 4','p',f===2),
          'Frame 1 arrives. Frame 2 goes missing.',b?'The receiver keeps 3 and 4 for later.':'The receiver discards out-of-order frames.',b?'Filling the gap unlocks both buffered frames.':'The sender repeats the outstanding range.');
        return experiment(['Lost ACK','ACK arrives'],sequence('Stop-and-wait   ·   copies of #7 delivered = 1','Sender','Receiver',[
          ['Data #7',1,0],[b?'ACK #7':'Lost ACK #7',0,1,!b],[b?'Data #8':'Retry data #7',1,2],[b?'ACK #8':'ACK #7 again',0,2]]),
          'The receiver delivers #7 and now expects #8.',b?'ACK #7 tells the sender it can advance.':'No ACK arrives before the timer expires.',
          b?'The sender starts the next item.':'The receiver discards duplicate #7 and ACKs it.');
      }
      case 19: return ex?experiment(['Half-close','Abort'],sequence('After sending the request','Client','Server',[
        ['Request bytes',1,0],[b?'RST':'FIN',1,1],[b?'Connection reset':'Reply bytes',0,2,b]]),
        'The client has sent all request bytes.',b?'A reset aborts the connection.':'FIN ends only the client’s sending direction.',b?'The server cannot reply on this connection.':'The client can still read the server’s reply.'):
        experiment(['Confirmed','Final ACK lost'],sequence('Opening TCP   ·   initial numbers 10 and 50','Client','Server',[
          ['SYN 10',1,0],['SYN 50 · ACK 11',0,1],['ACK 51',1,2,b]]),
          'The client uses sequence number 10 for SYN.','ACK 11 confirms SYN 10. The server sends SYN 50.',b?'ACK 51 is lost. The server still awaits confirmation.':'ACK 51 confirms SYN 50. The connection is open.');
      case 20: {
        const cwnd=b?80:20,rwnd=64,flight=12,limit=Math.min(cwnd,rwnd);
        return experiment(['Busy path','Clear path'],f=>bars('Already in flight   ·   12 KB',[
          ['Network',cwnd,'KB','p'],['Receiver',rwnd,'KB','b'],['May send',limit-flight,'KB','g']],80,f),
          'The congestion window limits bytes in flight.','The receive window allows up to 64 KB.',
          'Smaller limit − outstanding = '+limit+' − 12 = '+(limit-flight)+' KB.');
      }
      case 21: return experiment(['ECN mark','No mark'],sequence('Explicit congestion notification','TCP sender','Receiver',[
        [b?'ECT · unmarked':'Router sets CE',1,0],[b?'ACK':'ACK with ECE',0,1],[b?'Usual sending':'Reduce window · CWR',1,2]]),
        b?'The router forwards without marking.':'The router marks an ECN-capable packet.',
        b?'The receiver acknowledges the bytes.':'The receiver echoes congestion to the sender.',
        b?'This ACK carries no congestion signal.':'CWR tells the receiver the sender reduced its window.');
      default:return network(n,ex,b);
    }
  }
  function intro(k,b,web,offline) {
    if(!k){
      const dst=web?'203.0.113.8':'192.168.1.42',local=dst.startsWith('192.168.1.');
      return experiment(['Room view','Inside'],f=>heading('How the laptop chooses a next hop')+
        text(340,83,'Home /24   ·   compare the first 3 numbers',21,muted)+
        ['192.168.1.7',dst].map((ip,i)=>box(103,143+i*67,150,52,i?web?'Website':'Printer':'Laptop','w')+
          row(143+i*67,ip.split('.'),[...Array(3).fill(i&&!local?'r':'g'),'s'],f===i?2:-1,188,467)).join('')+
        down(340,255)+box(340,299,550,48,local?'Same network  →  printer':'Other network  →  gateway',local?'g':'p',f===2),
        'The laptop uses its address and network mask.',local?'The printer matches the home prefix.':'The server is outside the home prefix.',
        local?'Wi-Fi can reach the printer without an ISP.':offline?'The gateway has no working link to the ISP.':'The gateway forwards the request to the ISP.');
    }
    if(k===1||k===4)return experiment(k===1?['Page exists','Page missing']:['Photo found','Missing photo'],
      f=>heading(k===1?'Inside the web server':'How a GET request is handled')+
        image('server',120,170,168)+box(120,275,191,49,b?'404 Not Found':'200 OK',b?'r':'g',f===2)+
        box(440,101,414,53,'GET '+(k===1?'/index.html':'/photo.jpg'),'p',!f)+down(440,148)+
        box(440,193,414,51,b?'No matching file':'Found in site directory',b?'o':'g',f===1)+down(440,236)+
        box(440,281,414,51,b?'Return error page':k===1?'Return HTML':'Return JPEG bytes',b?'r':'b',f===2),
      'The client names the resource it wants.',b?'The server finds no resource at this path.':'The server finds the requested file.',
      b?'404 means the server replied but found no file.':'200 OK includes the requested content here.');
    if(k===2)return experiment(['Radio','Light'],f=>heading('Same bits   ·   different physical signals')+
      row(93,['1','0','1','1','0','0'],['p','s','p','p','s','s'],2*f)+
      repeat(6,i=>{
        const bit=[1,0,1,1,0,0][i],x=27+i*104;
        return path('M'+x+' 140v84',gray,1,'3 6')+path(repeat(101,j=>(j?'L':'M')+(x+j)+' '+(b?208-bit*50:181+Math.sin(j*Math.PI/25)*(bit?1:-1)*31)),i<2*f+2?purple:gray,4);
      })+text(340,258,b?'Light intensity   ·   bright or dim':'Radio wave   ·   opposite phases',23)+
      text(340,302,'Decoded   '+['10','10 11','10 11 00'][f],24,muted),
      'In this simplified code each symbol holds one bit.',b?'A detector measures the light level.':'The receiver compares the wave to a reference.','The decoder recovers the same six bits.');
    if(k===3)return experiment(['Photo only','Add a call'],f=>heading('How a photo shares a link')+
      box(340,91,590,48,'Photo   ·   3,000 bytes','p',!f)+down(340,133)+row(176,['1,000 B','1,000 B','1,000 B'],['p','p','p'],f===1?1:-1)+
      text(340,227,'Transmission order   →',20,muted)+
      (b?row(276,['Photo 1','Audio','Photo 2','Audio','Photo 3'],['p','g','p','g','p'],f===2?3:-1):row(276,['Photo 1','Photo 2','Photo 3'],['p','p','p'],f===2?2:-1)),
      'A long file could occupy the link for many turns.','Split the data and add a header to each part.',
      b?'A short audio packet can go between photo parts.':'With no call, all three turns carry photo data.');
    return experiment(['Remote site','Local site'],ledger('Which network takes the next turn?',['Device','Destination','Next hop'],[
      ['Laptop',b?'Local':'Remote',b?'Site':'Gateway'],['Gateway',b?'—':'Remote',b?'—':'Provider'],['Provider',b?'—':'Site network',b?'—':'Site ISP']],['p',b?'s':'b',b?'s':'g']),
      b?'The destination is directly reachable.':'The laptop selects its default gateway.',
      b?'No routing beyond the LAN is necessary.':'The home gateway selects a provider route.',
      b?'The provider never carries this request.':'Each network chooses its own next hop.');
  }
  function streams(n,ex,b){
    if(n===18&&ex){
      const size=b?1000:1250,count=5000/size;
      return experiment(['1,250 B','1,000 B'],f=>heading('TCP   ·   split a 5,000-byte write')+
        box(340,90,625,50,'Byte offsets 0 – 4,999','p',!f)+down(340,132)+
        row(178,Array.from({length:count},(_,i)=>(i*size)+'–'+((i+1)*size-1)),Array(count).fill('b'),f===1?1:-1)+
        text(340,225,count+' segments × '+size+' data bytes',21,muted)+
        row(279,['Read 2,000 bytes','Read 3,000 bytes'],['g','g'],f===2?1:-1),
        'The application writes one block of bytes.','Each offset marks the start of a segment.','Reads can cross the original segment boundaries.');
    }
    const multi=n===10,call=n===8,drop=!b;
    const options=multi?['QUIC','TCP stream']:call?['File','Live call']:['Gap','Repaired'];
    const free=multi?drop:b;
    return experiment(options,f=>heading(multi?'Two resources   ·   one loss':call?'When item 2 is late':'TCP   ·   next expected byte')+
      row(94,['1',!multi&&!call&&b?'2':'× 2','3','4'],['g',!multi&&!call&&b?'g':'r','p','p'],1)+
      text(340,151,multi?'1–2 belong to A   ·   3–4 belong to B':call?'Item 3 has arrived before its deadline':'Receiver buffer   ·   one byte per box',21,muted)+
      (multi?row(204,['A   ·   incomplete',free?'B   ·   ready':'B   ·   waiting'],['o',free?'g':'s'],f===1?1:-1):
      row(204,['Ready',call||drop?'Gap':'Ready',free?'Ready':'Waiting',free?'Ready':'Waiting'],['g',call||drop?'o':'g',free?'g':'s',free?'g':'s'],f===1?2:-1))+
      box(340,283,572,54,multi?free?'Deliver B independently':'Wait for the gap in TCP':call?free?'Play 3 and 4 on time':'Wait for missing file data':b?'ACK 5   ·   bytes 1–4 in order':'ACK 2   ·   still missing byte 2','p',f===2),
      !multi&&!call&&b?'The retry supplies missing byte 2.':'The second item has not arrived.',
      multi?free?'B has its own ordered QUIC stream.':'Both resources share one ordered byte stream.':call?free?'The player can skip expired audio.':'The file needs every byte.':b?'The receiver joins the contiguous bytes.':'Later bytes wait behind the gap.',
      multi?free?'B can finish before A recovers.':'TCP holds later bytes until the gap is filled.':call?free?'Keep playing instead of delaying later speech.':'Recover the missing data before finishing.':'The ACK names the next byte needed.');
  }
  function route(n,ex,b){
    const failed=n===29,neighbor=n===30;
    const ab=2,bc=neighbor?4:3,direct=8;
    const changed=failed?!b:b;
    const broken=failed&&changed;
    const weight=broken?null:changed?9:bc;
    const via=broken?null:ab+weight;
    const useB=!broken&&via<direct;
    if(n===22&&ex){
      return experiment(['Installed','Link failed'],f=>heading('Installed route   ·   10.1.2.0/24')+
        table(['Destination','Next hop','Output'],[['10.1.2.7','B','Port 3'],['10.1.2.8','B',b?'Down':'Port 3'],['10.1.2.9',b?'C':'B',b?'Port 2':'Port 3']],f,['p',b?'r':'p','g']),
        'The first address matches the installed /24.',b?'The link to B fails before routes are updated.':'Another address reuses the same route.',
        b?'After convergence the prefix now points to C.':'All three lookups use the same output.');
    }
    if(n===22){
      const specific=!b;
      return experiment(['10.1.2.7','10.1.8.7'],f=>heading('Destination   ·   '+(specific?'10.1.2.7':'10.1.8.7'))+
        table(['Prefix','Matches?','Output'],[['0.0.0.0/0','Yes','1'],['10.1.0.0/16','Yes','2'],['10.1.2.0/24',specific?'Yes':'No','3']],Math.min(f,specific?2:1),['s',specific?'b':'g',specific?'g':'s']),
        'The default route matches every address.','A more specific /16 also matches here.',specific?'The /24 matches the most bits. Use port 3.':'The /24 misses. The /16 wins on port 2.');
    }
    if(neighbor)return experiment(['Neighbor 4','Neighbor 9'],f=>heading('Distance vector   ·   router A')+
      box(165,96,272,52,'A to B   ·   2','b',!f)+box(514,96,280,52,'B advertises   '+weight,'p',!f)+
      path('M165 125v20H514v-20M340 145v25',gray)+
      box(340,191,412,54,'Via B   ·   2 + '+weight+' = '+via,'p',f===1)+down(340,244)+
      row(290,['Via B   '+via,'Direct   8'],[useB?'g':'s',useB?'s':'g'],f===2?Number(!useB):-1),
      'B reports its current estimate for reaching C.','Add A’s cost to reach B to the advertised cost.',
      'Keep the cheaper estimate. Use '+(useB?'B.':'the direct route.'));
    if(n===32)return experiment(['B–C costs 3','B–C costs 9'],f=>heading('OSPF   ·   update at router A')+
      table(['State','Via B','Direct'],[['Old map','2 + 3 = 5','8'],['New map','2 + '+weight+' = '+via,'8'],['Next hop',useB?'Use B':'—',useB?'—':'Use C']],f,['s','p','g']),
      'The old map favors B at cost 5.',b?'B advertises a new cost of 9 for its link to C.':'The advertised cost is unchanged.',
      useB?'Keep B as the next hop.':'Recalculate the route. Direct cost 8 beats 11.');
    const options=failed?['Failed','Restored']:['B–C costs 3','B–C costs 9'];
    return experiment(options,f=>{
      const through=f>0&&useB?green:gray;
      const straight=f===2&&!useB?green:gray;
      return heading(failed?'Link state   ·   '+(broken?'B–C failed':'B–C restored'):'Which path from A to C costs less?')+
        path('M89 229L340 91',through,6)+path('M340 91L591 229',broken?red:through,6,broken?'8 12':'')+
        path('M89 229H591',straight,6)+
        [[89,229,'A'],[340,91,'B'],[591,229,'C']].map(([x,y,v],i)=>dot(x,y,33,[purple,green,'#306cb0'][i])+text(x,y,v,27,'white')).join('')+
        box(192,137,102,42,'Cost 2','w',!f)+box(488,137,128,42,broken?'Down':'Cost '+weight,broken?'r':'w',f===1)+box(340,229,105,42,'Cost 8','w',f===2)+
        row(299,[broken?'Via B   ×':('Via B   2 + '+weight+' = '+via),'Direct   8'],[useB?'g':'s',!useB?'g':'s'],f===2?Number(!useB):-1,25,630,46);
    },broken?'B loses its link to C. The old path fails.':'A knows its direct link to C costs 8.',
    broken?'The failed link is removed from the map.':'Add the cost to B and the cost from B to C.',
    useB?'Install B as the next hop. Total cost = '+via+'.':'Install the direct link to C. Total cost = 8.');
  }
  function queue(n,ex,b){
    const incast=n===43,router=n===23;
    if(router||(!ex&&n===24)){
      const fair=n===24;
      return experiment(fair?['FIFO','Round robin']:['One output','Split outputs'],f=>heading(fair?'Scheduler   ·   two flows':'Switch fabric   ·   two simultaneous inputs')+
        row(92,fair?['A1','A2','B1','B2']:['Input A','Input B'],fair?['p','p','b','b']:['p','b'],!f?0:-1)+
        (fair?down(340,139)+row(186,b?['A1','B1','A2','B2']:['A1','A2','B1','B2'],b?['p','b','p','b']:['p','p','b','b'],f===1?1:-1)+
          text(340,268,'Service order   →   one item per turn',24):
          path('M182 121V211',purple,6)+path(b?'M498 121V211':'M498 121Q498 163 340 163T209 211',green,6)+
          row(241,[b?'Port 1   ·   A':'Port 1   ·   A, B',b?'Port 2   ·   B':'Port 2   ·   idle'],['p',b?'g':'s'],f===1?0:-1)+
          text(340,302,b?'0 waiting':'B waits one turn',22)),
        fair?'A1 and A2 arrive before B1 and B2.':'Both inputs have a packet ready.',
        fair?b?'Alternate between nonempty flow queues.':'Take packets in arrival order.':b?'Each output can serve its own packet.':'Both inputs request the same output.',
        fair?'Four packets still require four turns.':b?'Both outputs transmit in the same turn.':'One output serves A first and queues B.');
    }
    const demand=incast?(b?80:160):b?80:150;
    const backlog=Math.max(0,demand-100),capacity=100;
    return experiment(incast?['4 workers','2 workers']:['150 Mb/s','80 Mb/s'],f=>
      heading(incast?'Incast   ·   '+(b?2:4)+' workers × 40 Mb/s':'One output   ·   100 Mb/s service rate')+
      repeat(3,i=>{
        const y=101+74*i,total=(i+1)*backlog,held=Math.min(capacity,total),dropped=total-held;
        return text(75,y,(i+1)+' s',23)+rect(131,y-24,330,48,'#aebad238')+
          rect(131,y-24,330*held/capacity,48,dropped?'#fcbccc':'#b5aaff')+
          rect(131,y-24,330,48,'none',10,f===i?purple:gray,f===i?3:1)+
          text(296,y,held+' Mb queued',21,held?'#271f55':muted)+text(558,y,dropped?dropped+' Mb lost':'No loss',22,dropped?'var(--red, #c63653)':muted,170);
      })+text(340,307,'Buffer capacity   ·   100 megabits',20,muted),
      demand+' Mb/s arrives. '+Math.min(100,demand)+' Mb/s leaves.',backlog?'The queue grows by '+backlog+' megabits per second.':'The output keeps up. The queue stays empty.',
      backlog?'Once full, the buffer drops the excess.':'The spare 20 Mb/s can absorb other traffic.');
  }
  function network(n,ex,b){
    switch(n){
      case 22:case 29:case 30:case 31:case 32:return route(n,ex,b);
      case 23:case 24:case 43:return queue(n,ex,b);
      case 25:{
        const bits=b?16:24;
        const ip=[192,168,10,7],mask=ip.map((v,i)=>i<bits/8?255:0);
        const address=ip.map((v,i)=>v&mask[i]);
        const tones=mask.map(m=>m?'p':'o');
        return experiment(['/24','/16'],f=>heading('Find the network   ·   '+ip.join('.')+'/'+bits)+
          [ip,mask,address].map((data,i)=>text(93,96+72*i,['Address','Mask','Network'][i],22)+
          row(96+72*i,data,tones,f===i?bits/8-1:-1,164,493)).join('')+
          row(303,[bits+' network bits',32-bits+' host bits'],['p','o'],-1,64,552,44),
          'Each box represents eight bits.','Keep bits under mask ones. Clear the rest.',
          'This address belongs to '+address.join('.')+'/'+bits+'.');
      }
      case 26:{
        const port=40001+Number(b);
        if(!ex)return experiment(['Outbound','Reply'],ledger('NAT   ·   one translation entry',['Field','Before','After'],[
          ['Direction',b?'Internet':'LAN',b?'LAN':'Internet'],[b?'Target IP':'Source IP',b?'192.0.2.1':'10.0.0.7',b?'10.0.0.7':'192.0.2.1'],
          [b?'Target port':'Source port',b?'40001':'5100',b?'5100':'40001']],['s','p','g']),
          b?'A reply targets the public address.':'A client uses its private address.',
          b?'The gateway looks up the saved mapping.':'The gateway substitutes its public address.',
          b?'Restore the internal address and port.':'Use a translated port to identify the return flow.');
        return experiment(['Port 40001','Port 40002'],f=>heading('TCP reply to 192.0.2.1:'+port)+
          table(['Public port','Private address','Client port'],[['40001','10.0.0.7','5100'],['40002','10.0.0.8','5100']],Number(b),b?['s','g']:['g','s']),
          'Both clients share one public address.','Match the public TCP port in the NAT table.',
          'Forward the reply to 10.0.0.'+(b?8:7)+':5100.');
      }
      case 34:if(ex)return experiment(['Permit web','Isolate guest'],f=>heading('One policy   ·   two switch tables')+
        box(340,90,418,50,b?'Controller   ·   isolate':'Controller   ·   allow web','p',!f)+
        path('M340 116V148H174V170M340 148H506V170',gray)+
        image('switch',174,195,150)+image('switch',506,195,150)+
        row(289,[b?'S1   ·   drop':'S1   ·   out 3',b?'S2   ·   drop':'S2   ·   out 4'],b?['r','r']:['g','g'],f-1),
        'The controller reads the requested policy.','It installs a matching rule on switch 1.',
        'Switch 2 gets a local rule for the same policy.');
      // The guided step lists the matching fields at each switch.
      case 27:case 60:{
        const sdn=n===34,guest=n===60;
        const port=b?443:22;
        const dst=guest?(b?'Public web':'Admin'):('TCP '+port);
        if(sdn&&!ex)return experiment(['Allow','Isolate'],ledger('Controller   ·   guest policy',['Stage','Match','Action'],[
          ['Intent','Guest','Web '+(b?'off':'on')],['Switch 1','Guest VLAN',b?'Drop':'Port 3'],['Switch 2','Guest VLAN',b?'Drop':'Port 4']],['p',b?'r':'g',b?'r':'g']),
          'An operator sets a guest access policy.','The controller computes a rule for switch 1.',
          'Each switch applies its own installed action.');
        return experiment(guest?['Admin','Public web']:['SSH · 22','Web · 443'],f=>heading('Guest traffic   ·   '+dst)+
          table(['Rule in order','Action','Counter'],[
            [guest?'Admin':'TCP 22','Drop',b?'7 → 7':'7 → 8'],[guest?'Public web':'TCP 443','Allow',b?'2 → 3':'2 → 2'],['Other','Drop','0 → 0']],Number(b),b?['s','g','s']:['r','s','s']),
          sdn?'The controller has installed these rules.':'Read the incoming destination.',
          'Stop at the first matching rule. Increment its count.',
          b?'The web rule allows this traffic through.':'The first rule blocks administrative access.');
      }
      case 28: return experiment(['Last part lost','Complete'],f=>heading('A local ACK versus a complete file')+
        text(340,81,'First link   ·   acknowledged chunks',21,muted)+row(131,['1 ✓','2 ✓','3 ✓','4 ✓'],['p','p','p','p'],!f?3:-1)+
        text(340,188,'Destination   ·   received chunks',21,muted)+row(237,['1 ✓','2 ✓','3 ✓',b?'4 ✓':'Missing'],['g','g','g',b?'g':'r'],f===1?3:-1)+
        box(340,304,371,43,b?'4 of 4   ·   check file':'3 of 4   ·   recover chunk 4',b?'g':'o',f===2),
        'All chunks crossed the first link.',b?'All four chunks reached the destination.':'Chunk 4 was lost on a later link.',
        b?'The receiving app can now verify the full file.':'A local ACK cannot prove end-to-end delivery.');
      case 33:{
        const customer=b?100:200;
        return experiment(['Prefer customer','Equal priority'],f=>heading('BGP   ·   same destination prefix')+
          table(['Learned from','Local pref.','AS path'],[['Customer',customer,'A B C'],['Provider',100,'D C']],f===0?0:Number(b),b?['s','g']:['g','s']),
          'Two valid routes advertise the same prefix.',b?'Local preference ties. Compare path lengths.':'Higher local preference wins before path length.',
          b?'With other factors equal, two AS hops win.':'The customer wins despite the longer AS path.');
      }
      case 35:return experiment(['All reply','Silent hop'],f=>heading('Traceroute   ·   increasing the TTL')+
        table(['Probe','TTL after hop 1','Observed reply'],[['TTL 1','0','Router 1'],['TTL 2','1',b?'* timeout':'Router 2'],['TTL 3','2','Destination']],f,['p',b?'o':'b','g']),
        'Router 1 decrements TTL to 0 and reports expiry.',b?'Router 2 gives no reply to the second probe.':'The second probe expires at router 2.',
        'Probe 3 arrives. Silence alone cannot prove a break.');
      case 36:{
        const after=b?123:168;
        return experiment(['Overloaded','After fix'],f=>bars('Output drops   ·   samples 10 seconds apart',[
          ['Before',120,'drops','b'],['After',after,'drops','p'],['Change',after-120,'drops',b?'g':'r']],175,f),
          'Read the initial cumulative counter.','Read the same counter again after 10 seconds.',
          (after-120)+' new drops. Check application performance too.');
      }
      case 38:{
        const bits=[1,1,0,0,1,0,1,0],received=bits.slice();
        if(b)received[3]^=1;
        const parity=a=>a.reduce((p,x)=>p^x,0);
        // Compare Ethernet FCS values on a sample 60-byte frame, with one payload byte shown.
        function fcs(byte){
          const frame=new Uint8Array(60);
          frame.set([2,0,0,0,0,1,2,0,0,0,0,2,0x88,0xb5,byte]);
          let crc=0xffffffff;
          for(const value of frame){
            crc^=value;
            for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
          }
          return ((~crc)>>>0).toString(16).padStart(8,'0').toUpperCase();
        }
        const sent=fcs(parseInt(bits.join(''),2)),actual=fcs(parseInt(received.join(''),2));
        const bad=ex?sent!==actual:parity(bits)!==parity(received);
        return experiment(['Intact','Flip bit 4'],f=>heading(ex?'Ethernet   ·   compare frame checks':'Even parity   ·   count the ones')+
          text(340,82,'Sent data   ·   '+(ex?'FCS '+sent:'parity bit '+parity(bits)),21,muted)+row(126,bits,bits.map(()=>'p'),!f?3:-1)+
          text(340,183,ex?'Received   ·   recalculated '+actual:'Received data',21,muted)+row(227,received,received.map((x,i)=>x!==bits[i]?'r':'b'),f===1?3:-1)+
          box(340,299,512,47,ex?bad?'FCS mismatch   →   discard':'FCS matches   →   accept':bad?'5 ones   →   parity error':'4 ones   →   even parity',bad?'r':'g',f===2),
          ex?'The sender appends a check based on the frame.':'The extra bit makes the total count even.',
          b?'The fourth bit changes from 0 to 1.':'The received bits match the original bits.',
          bad?'Detection flags the error. It does not repair it.':ex?'This frame passes the link check.':'The received word passes the parity check.');
      }
      case 39:return contention(b);
      case 40:{
        const ip=b?'192.168.1.8':'203.0.113.7',hop=b?ip:'192.168.1.1';
        return experiment(['Remote','Local'],ledger('ARP   ·   sending to '+ip,['Step','Address','Meaning'],[
          ['IP target',ip,b?'On LAN':'Off LAN'],['ARP asks for',hop,b?'Peer':'Gateway'],['Frame target',b?'MAC B':'MAC G','Local hop']],['b','p','g']),
          'Check the destination against the local prefix.',b?'Resolve the local peer directly.':'Resolve the gateway’s IP on this LAN.',
          'Only the frame uses this MAC. IP keeps its target.');
      }
      case 41:{
        const known=b,src=known?'B':'A',dst=known?'A':'B',port=known?2:1;
        return experiment(['A sends to B','B replies'],f=>heading('Inside the switch   ·   '+src+' → '+dst)+
          image('switch',160,144,196)+box(160,241,226,44,'In on port '+port,'p',!f)+
          text(463,83,'Learned MAC table',21,muted)+
          row(129,['A','Port 1'],['p','p'],!known&&!f?1:-1,289,356,47)+
          row(186,['B',known?'Port 2':'Unknown'],['b',known?'b':'o'],known&&!f?1:-1,289,356,47)+
          text(467,240,'Look up '+dst,22)+row(301,['Port 1','Port 2','Port 3'],known?['g','s','s']:['s','g','g'],f===2?(known?0:1):-1),
          'Learn '+src+' on incoming port '+port+'.',known?'A is already mapped to port 1.':'B has no entry yet. Exclude the incoming port.',
          known?'Send only on port 1. Port 3 gets nothing.':'Flood to ports 2 and 3 in this VLAN.');
      }
      case 42:return experiment(['VLAN 10','VLAN 20'],f=>heading('Broadcast   ·   VLAN '+(b?20:10))+
        image('switch',340,110,136)+path('M340 156v23M113 223v-44H567v44M340 179v44',gray,3)+
        row(234,['Port A · 10','Port B · 20','Port C · 10'],b?['s','g','s']:['g','s','g'],!f?-1:b?1:0)+
        row(297,b?['Blocked','Forward','Blocked']:['Forward','Blocked','Forward'],b?['s','g','s']:['g','s','g'],-1,24,632,43),
        'Read the tag on the incoming trunk frame.','Filter the outgoing ports by VLAN membership.',
        b?'Only B belongs to VLAN 20.':'A and C share the broadcast. B is isolated.');
      case 44:case 47:{
        const wifi=n===47;
        return experiment(wifi?['No lease','Lease OK']:['DNS fails','DNS works'],checks(wifi?'Connected to Wi-Fi   ·   what next?':'Loading a page   ·   first failed check','laptop',[
          ['Wi-Fi','Associated','g'],[wifi?'DHCP':'DNS',b?wifi?'Lease valid':'Address found':'No reply',b?'g':'r'],
          [wifi?'IPv4 setup':'HTTPS',b?wifi?'Configured':'Page loads':'Blocked',b?'g':'s']]),
          'Joining the access point establishes a local link.',
          wifi?b?'DHCP supplies IP settings.':'No lease arrives from the DHCP service.':b?'DNS supplies the server’s address.':'The host has no cached address or DNS answer.',
          b?'The next stage can proceed.':'Fix the first failed step before testing later ones.');
      }
      default:return wireless(n,ex,b);
    }
  }
  function contention(b){
    const slots=b?['Wait','Wait','Send','Done']:['Wait','Send','×','Retry'];
    return experiment(['Same slot','Different slots'],f=>heading('Shared radio   ·   backoff countdown')+
      text(340,82,'Station A   ·   starts at 1',21,muted)+row(127,['Wait','Send',b?'Done':'×',b?'Idle':'Retry'],['s','p',b?'g':'r','s'],f)+
      text(340,181,'Station B   ·   starts at '+(b?2:1),21,muted)+row(227,slots,['s',b?'s':'b',b?'b':'r',b?'g':'s'],f)+
      box(340,302,550,46,b?'B freezes until A finishes':'Collision   →   no ACK   →   back off',b?'g':'r',f===2),
      'Both stations hear an idle medium.',b?'A reaches zero first. B defers while A sends.':'The counters reach zero together.',
      b?'B resumes its countdown after the channel clears.':'After missing ACKs, each picks a new backoff.');
  }
  function wireless(n,ex,b){
    switch(n){
      case 45:return experiment(['Clear room','Obstacle'],f=>heading('Same position   ·   different Wi-Fi signal')+
        image('router',112,140,154)+image('laptop',566,142,158)+
        repeat(3,i=>path('M'+(193+i*27)+' 98q40 43 0 86',purple,4))+
        (b?rect(294,64,43,151,'#d5b795',5)+text(316,234,'Wall',19):'')+
        repeat(b?1:3,i=>path('M'+(368+i*30)+' 105q32 36 0 72',b?gray:green,4,b?'4 8':''))+
        row(290,['Distance   5 m',b?'Signal   −80 dBm':'Signal   −51 dBm'],['b',b?'o':'g'],f?1:0),
        'The laptop stays five meters from the router.',b?'The wall attenuates the radio signal.':'The radio path is unobstructed.',
        'Signal quality can change without any handover.');
      case 50:{

        return experiment(['Stay with A','Move to B'],f=>{
          const x=b?176+164*f:176,change=x>420;
          return heading('Attachment   ·   '+(change?'cell B':'cell A'))+
            '<ellipse cx="208" cy="172" rx="180" ry="106" fill="#8875ee30"/><ellipse cx="472" cy="172" rx="180" ry="106" fill="#37b69d30"/>'+
            image('tower',112,151,104)+image('tower',568,151,104)+
            path('M'+(change?543:137)+' 127L'+x+' 207',change?green:purple,4,'6 6')+
            image('phone',x,217,100)+
            box(156,295,260,45,'A   ·   '+(b?[-55,-73,-92][f]:-55)+' dBm',change?'s':'p')+
            box(524,295,260,45,'B   ·   '+(b?[-92,-73,-55][f]:-92)+' dBm',change?'g':'s');
        },'A has the stronger signal. The device uses A.',
        b?'At the overlap, both readings are similar.':'Signal conditions here stay roughly constant.',
        b?'B is now stronger. This model hands over to B.':'Radio access alone does not require handover.');
      }
      case 46:return experiment(['Near','Far'],f=>heading('Can the receiver tell symbols apart?')+
        repeat(2,i=>{
          const y=130+i*123,count=i?2:4;
          return text(126,y-13,count+' levels',21)+text(126,y+15,(i?'1 bit':'2 bits')+' / symbol',19,muted)+
            path('M241 '+y+'H616',gray,2)+repeat(count,j=>{
              const x=263+j*(330/(count-1)),r=b?64:24;
              return rect(x-r,y-24,r*2,48,i?'#13977552':'#7660dd4d',21,f===i?purple:gray)+dot(x,y,7,i?green:purple)+
                text(x,y-44,j.toString(2).padStart(i?1:2,'0'),20);
            });
        })+text(340,312,b?'Wide noise bands overlap at four levels':'Narrow noise bands stay separate',21),
        'The dots mark possible signal levels.',b?'More uncertainty makes close levels ambiguous.':'Four levels carry two bits in one symbol.',
        b?'Two widely spaced levels trade speed for margin.':'The receiver can distinguish all four levels.');
      case 48:{
        const a=b?4:3,z=6-a;
        return experiment(['Equal time','More for A'],f=>heading('Base station   ·   six resource blocks')+
          row(101,Array.from({length:6},(_,i)=>i<a?'A':'B'),Array(a).fill('p').concat(Array(z).fill('g')),f===0?a-1:-1)+
          text(340,161,'Useful bits per block depend on radio quality',20,muted)+
          row(213,['A   ·   '+a+' × 4 bits','B   ·   '+z+' × 2 bits'],['p','g'],f===1?0:-1)+
          row(286,[a*4+' bits',z*2+' bits'],['p','g'],f===2?1:-1),
          'The scheduler allocates six equal blocks.','A carries more bits per block in this example.',
          'Multiply blocks by bits per block for each phone.');
      }
      case 49:return experiment(['Authorized','Denied'],checks('Cellular session   ·   control before data','tower',[
        ['Subscription',b?'Denied':'Valid',b?'r':'g'],['Session rule',b?'Not installed':'Installed','p'],
        ['User plane',b?'No session':'Forward',b?'s':'g']]),
        'Control functions check access to the service.',b?'The request cannot create forwarding state.':'Control signaling sets up a user-plane rule.',
        b?'App traffic needs a valid session.':'The user-plane function carries the app data.');
      case 51:return experiment(['Sensor','Headset'],f=>heading('Radio activity   ·   one reporting interval')+
        image(b?'phone':'sensor',340,129,152)+row(227,Array.from({length:8},(_,i)=>b||i===0?'On':'–'),Array.from({length:8},(_,i)=>b||i===0?'g':'s'),f*3)+
        text(340,294,b?'Frequent audio frames   ·   little idle time':'One short report   ·   sleep between readings',23),
        b?'Audio has a steady stream of deadlines.':'The sensor wakes to send one measurement.',
        b?'Frequent wakeups keep delay low.':'Sleep reduces time spent powering the radio.',
        b?'Long sleeps could interrupt the sound.':'Long sleeps can delay incoming commands.');
      default:return security(n,ex,b);
    }
  }
  function security(n,ex,b){
    // These depict protection boundaries and policy decisions, not cryptographic operations.
    if([6,56,58,59].includes(n)){
      const [opts,stops,bands,notes]=({
        6:[['On the wire','On laptop'],['Browser','Network','Website'],[['HTTPS',0,2]],
          ['The browser has the original text.','TLS protects the data between endpoints.',b?'Local software may see text before encryption.':'On the wire the message body is encrypted.']],
        56:[['Mail TLS','Encrypted mail'],['Author','Mail store','Reader'],[['TLS hop',0,1],...(b?[['Content',0,2]]:[])],
          ['The author writes the message.','Transport TLS ends at the mail server.',b?'Only recipients with a key can open the body.':'This server can store a readable message.']],
        58:[['Tunnel','Add HTTPS'],['Host','Gateway','Gateway','Site'],[['IPsec',1,2],...(b?[['HTTPS',0,3]]:[])],
          ['The gateway wraps the inner IP packet.','The tunnel protects the packet between gateways.',b?'HTTPS still protects the content after the tunnel.':'The tunnel ends before the final host.']],
        59:[['Wi-Fi only','Add HTTPS'],['Phone','Access point','Website'],[['Wi-Fi',0,1],...(b?[['HTTPS',0,2]]:[])],
          ['Wi-Fi protects the radio hop.','The access point removes that link protection.',b?'HTTPS still covers the rest of the connection.':'Wi-Fi protection stops at the access point.']]
      })[n];
      return experiment(opts,f=>{
        const dx=492/(stops.length-1),x=i=>94+dx*i;
        return heading('Where does protection end?')+path('M94 130H586',gray,3,'5 7')+
          stops.map((s,i)=>image(i===0?'laptop':i===stops.length-1?'server':n===56?'envelope':'router',x(i),113,108)+
          text(x(i),182,s,21,ink,148)).join('')+
          bands.map(([label,a,z],i)=>box((x(a)+x(z))/2,232+i*60,x(z)-x(a)+32,47,'▣  '+label,i?'g':'p',f===i+1)).join('')+
          (n===6?box(b?110:340,291,202,42,b?'Plaintext':'Encrypted',b?'o':'g',f===2):'');
      },...notes);
    }
    const data={
      52:[['Student','Teacher'],'Read the answer key','lock',[['Signed in','Yes','g'],['Role',b?'Teacher':'Student','p'],['File access',b?'Allowed':'Denied',b?'g':'r']],
        'Sign-in establishes who made the request.','The file policy grants access to teachers.',b?'Both identity and permission checks pass.':'A valid identity alone does not grant access.'],
      53:[['Verify','Sign'],'What can the public key do?','lock',[['Available key','Public','p'],['Operation',b?'Create signature':'Verify signature','b'],['Key fits?',b?'No':'Yes',b?'r':'g']],
        'The verifier has a trusted public key.',b?'Signing requires the corresponding private key.':'Use the message, signature and public key.',
        b?'The public key cannot create that signature.':'A valid signature passes verification.'],
      54:[['Digest only','Trusted key'],'Download   ·   what supports the claim?','server',[['File digest','Matches','g'],['Evidence',b?'Valid signature':'Same website','p'],['Origin',b?'Verified':'Unproven',b?'g':'o']],
        'The file matches the published digest.',b?'A trusted publisher key verifies the signature.':'Both the file and digest came from one site.',
        b?'The signed file is linked to the trusted key.':'A matching digest alone cannot establish origin.'],
      55:[['Old response','Fresh response'],'Sign-in   ·   expected challenge R2','lock',[['Current request','R2','p'],['Bound reply',b?'R2':'R1',b?'g':'o'],['Freshness',b?'Matches':'Reject',b?'g':'r']],
        'The service issues a fresh random challenge.','Check the authenticated reply in this session.',
        b?'This valid reply is bound to the current request.':'Yesterday’s reply does not match today’s challenge.'],
      57:[['Wrong name','Right name'],'TLS   ·   connecting to news.example','lock',[['Trust chain','Valid','g'],['DNS name',b?'news.example':'mail.example',b?'g':'r'],['Name check',b?'Matches':'Stop',b?'g':'r']],
        'The certificate chains to a trusted issuer.','Compare its DNS identity with news.example.',
        b?'The name matches. Continue the handshake.':'A valid chain cannot fix a name mismatch.']
    }[n];
    const [opts,title,kind,steps,...notes]=data;
    return experiment(opts,checks(title,kind,steps),...notes);
  }
  // The middle lesson step isolates a rule. The last step applies it to a specific case.
  function walkthrough(n,b){
    const trace=(opts,title,cols,rows,notes,tones=['p','b','g'])=>
      experiment(opts,f=>heading(title)+table(cols,rows.map((r,i)=>i>f?[r[0],'…','…']:r),f,tones.map((t,i)=>i>f?'w':t)),...notes);
    const test=(opts,title,kind,states,...notes)=>experiment(opts,checks(title,kind,states),...notes);
    switch(n){
      case 3:return experiment(['Both ready','B idle'],f=>heading('Who gets the next free turn?')+
        text(97,104,'A waits',22)+row(104,['A1','A2','A3'],['p','p','p'],b?f:f===1?-1:f/2,180,445)+
        text(97,176,'B waits',22)+box(254,176,143,51,b?'Empty':'B1',b?'s':'g',f===1&&!b)+
        text(97,269,'Sent',22)+row(269,(b?['A1','A2','A3']:['A1','B1','A2']).map((s,i)=>i>f?'–':s),['p',b?'p':'g','p'],f,180,445),
        'Take one packet from A first.',b?'Skip empty B and serve A again.':'Give waiting B the second turn.','The link stays busy as long as data is waiting.');
      case 5:case 37:{
        const link=n===37;
        const layers=link?['MAC','IP packet','FCS']:['IP','TCP','Data'];
        const grow=link?[['IP packet'],['MAC','IP packet'],layers]:[['Data'],['TCP','Data'],layers];
        return experiment(['Send','Receive'],f=>heading(link?'Build or remove a link frame':'Inside the host protocol stack')+
          repeat(3,i=>{
            const items=grow[b?2-i:i];
            return row(98+i*90,items,items.map(s=>({MAC:'o',FCS:'o',TCP:'b',IP:'p'})[s]||'g'),f===i?0:-1,65,550)+
              (i<2?down(340,143+i*90):'');
          }),b?link?'Check the frame for damage.':'Use the IP protocol field to find TCP.':link?'Start with a network-layer packet.':'Start with the application bytes.',
          link?'The MAC header addresses one local hop.':'TCP ports identify the application endpoints.',
          b?link?'Pass the IP packet up to the network layer.':'Deliver the ordered bytes to the application.':link?'Append an error check before transmission.':'IP adds the source and destination addresses.');
      }
      case 6:return test(['Web traffic','Unknown app'],'Which defense applies?','laptop',[
        ['Exposure',b?'Endpoint':'Network','p'],['Control',b?'App policy':'HTTPS','b'],['Effect',b?'Block launch':'Hide content','g']],
        b?'A local program asks to run.':'A browser submits private information.',
        b?'The device checks its list of allowed apps.':'TLS protects the connection to the service.',
        b?'The device refuses an unapproved program.':'Observers on the link cannot read the form.');
      case 7:case 15:{
        const local=n===15;
        return trace(['Port 443','Port 80'],local?'Demultiplexing at a server':'How a browser identifies a service',
          ['Field','Value','Selects'],[['IP','192.0.2.8','Server'],['Protocol','TCP','Transport'],['Local port',b?'80':'443',b?'HTTP':'HTTPS']],
          ['IP chooses the destination host.','The IP protocol field selects TCP.',local?'A listening socket matches this service port.':'One address can host several services.']);
      }
      case 8:case 10:{
        const quic=n===10;
        return experiment(quic?['Gap','Retry arrives']:['UDP','TCP'],f=>heading(quic?'Ordered bytes within one QUIC stream':'One missing message   ·   delivery order')+
          text(340,85,quic?'Offsets in stream A':'Arrival order at the receiver',21,muted)+
          row(133,['1',quic&&b?'2':'Missing','3'],['p',quic&&b?'p':'r','p'],!f?1:-1)+down(340,180)+
          box(340,221,460,48,quic||b?'Wait for contiguous data':'Deliver each datagram separately','b',f===1)+
          box(340,292,460,48,'App gets   '+(quic?b?'1, 2, 3':'1 only':b?'1 only':'1 and 3'),'g',f===2),
          quic&&b?'A retry fills the gap at offset 2.':'Item 3 has arrived after a gap.',
          quic?'QUIC tracks offsets for this stream.':b?'TCP buffers data behind the missing bytes.':'UDP does not reorder datagrams.',
          quic?'Other streams keep their own delivery state.':b?'Later bytes wait until recovery.':'The app decides how to handle the gap.');
      }
      case 11:return trace(['Cold lookup','Zone cached'],'DNS   ·   find www.example.com',['Ask','Question','Learn'],[
        ['Root',b?'Skip':'Who has .com?',b?'Cached':'.com servers'],['.com',b?'Skip':'example.com?',b?'Cached':'Zone servers'],['Zone server','A record?','192.0.2.8']],
        [b?'The resolver already knows the zone servers.':'The root refers the resolver to .com.',b?'A fresh delegation also saves a .com query.':'The registry refers it to example.com.','Ask the authoritative server for the address.']);
      case 13:{
        const incoming=b?1:3;
        return experiment(['Fast link','Slow link'],f=>bars('Start with 3 s buffered   ·   play 2 s per turn',
          [1,2,3].map(t=>['Turn '+t,3+t*(incoming-2),'s left',b?'o':'g']),6,f),
          'Add '+incoming+' s of video and play 2 s.',b?'The buffer shrinks by 1 s every turn.':'The buffer grows by 1 s every turn.',
          b?'At zero the player needs another segment.':'The player now has 6 s in reserve.');
      }
      case 20:case 21:{
        const ecn=n===21;
        const values=b?[4,5,6]:[4,2,3];
        return experiment(ecn?['Marked','Unmarked']:['Loss','No loss'],f=>heading('Illustrative congestion window   ·   segments')+
          path('M80 75V270H623',gray,2)+repeat(3,i=>{
            const x=154+i*195,h=values[i]*26;
            return rect(x-51,270-h,102,h,colors[i===1&&!b?'o':'p'][0],8,f===i?purple:gray,f===i?3:1)+
              text(x,245-h,values[i],24)+text(x,302,['Start',b?'ACK':ecn?'ECN':'Loss','Next round'][i],21);
          }),'The sender allows four segments in flight.',b?'ACKs allow a small increase.':'This example halves the window on congestion.',
          'With successful delivery the window grows again.');
      }
      case 23:return trace(['Network A','Network B'],'Inside the router',['Stage','Read','Select'],[
        ['Input','Destination',b?'B':'A'],['Lookup',b?'B → 2':'A → 1',b?'Output 2':'Output 1'],['Fabric','Transfer',b?'Queue 2':'Queue 1']],
        ['Remove the incoming frame. Read the IP header.','Use the installed table to select an output.','The internal fabric connects input to output.']);
      case 25:return experiment(['/24','/26'],f=>heading('Inside the last address byte   ·   130')+
        text(340,84,'Address bits',20,muted)+row(129,['1','0','0','0','0','0','1','0'],['b','b'],!f?0:-1)+
        text(340,180,'Mask bits   ·   keep only positions marked 1',20,muted)+row(225,(b?'11000000':'00000000').split(''),b?['p','p']:[],f===1?0:-1)+
        box(340,300,510,45,b?'10000000   =   128':'00000000   =   0','g',f===2),
        'The first 24 bits belong to the network.','A /26 keeps two more bits than a /24.',
        'Network address   192.168.10.'+(b?128:0));
      case 27:return trace(['Match','Miss'],'Inside a match–action rule',['Stage','Input','Result'],[
        ['Compare',b?'UDP':'TCP','TCP only'],['Match',b?'No':'Yes',b?'Continue':'Take action'],['Counter','12',b?'12':'13']],
        ['Compare the protocol against the rule.',b?'Try a lower-priority rule.':'Apply the action for this rule.','Only matches increment this counter.']);
      case 28:return test(['Radio error','Clean link'],'Local recovery   ·   one Wi-Fi hop','router',[
        ['First frame',b?'Valid':'Bad FCS',b?'g':'r'],['Retry',b?'Unneeded':'Success','p'],['Local ACK','Received','g']],
        'The receiver checks the frame.',b?'The receiver accepts the first transmission.':'Missing link feedback triggers a retry.',
        'This confirms one hop only.');
      case 32:return experiment(['Newer update','Older update'],f=>heading('OSPF   ·   distributing link state')+
        row(98,['B advertises',b?'Version 6':'Version 8','Cost 9'],['b','p','p'],f===0?1:-1)+
        down(340,143)+row(189,['A has','Version 7','Cost 3'],['s','s','s'],f===1?1:-1)+
        down(340,234)+row(279,['A keeps',b?'Version 7':'Version 8',b?'Cost 3':'Cost 9'],['g','g','g'],f===2?1:-1),
        'B describes a link with a numbered update.','Compare the update with A’s current entry.',
        b?'Ignore the stale copy. Keep the newer entry.':'Install and flood the newer information.');
      case 29:return trace(['Link up','Link down'],'Control plane   ·   installing a route',
        ['Stage','State','Result'],[['Detect','B–C',b?'Down':'Up'],['Advertise',b?'Remove edge':'Cost 3','New map'],['Recompute','A to C',b?'Direct':'Via B']],
        ['B detects its local link state.','Routers distribute the change.','Each router recalculates its own next hop.']);
      case 30:return experiment(['Link state','Distance vector'],f=>heading('What information does A use?')+
        row(100,b?['Neighbor B','Neighbor C']:['Link A–B','Link B–C','Link A–C'],['p','p','p'],f===0?0:-1)+
        down(340,146)+row(190,b?['B reports 4','C reports 0']:['2','4','8'],['b','b','b'],f===1?1:-1)+
        down(340,234)+box(340,279,542,52,b?'min(2 + 4, 8 + 0) = 6':'Shortest path   A → B → C   =   6','g',f===2),
        b?'A asks neighbors for distances to C.':'A collects the advertised links.',
        b?'Add each neighbor’s distance to its link cost.':'Build a map from the individual costs.',
        'Both methods find cost 6 on this stable network.');
      case 31:return trace(['B–C costs 3','B–C costs 9'],'Dijkstra   ·   tentative distances from A',['Settled','To B','To C'],[
        ['A','2','8'],['A, B','2',b?'min(8, 11)':'min(8, 5)'],['A, B, C','2',b?'8':'5']],
        ['Start with known links from A.','Settle B first. Try its link to C at cost '+(b?9:3)+'.','Keep the smaller distance and settle C.']);
      case 33:return trace(['Valid path','Loop'],'AS 10   ·   evaluate an advertisement',['Step','AS path','Result'],[
        ['Receive',b?'20 10 30':'20 30','Inspect'],['Find AS 10',b?'Present':'Absent',b?'Reject':'Eligible'],['Policy',b?'Skipped':'Allowed',b?'No route':'Candidate']],
        ['Read the advertised autonomous systems.','Check whether our own AS is already listed.',b?'Discard the looping path.':'Evaluate eligible routes against local policy.']);
      case 35:return experiment(['TTL 1','TTL 2'],f=>heading('Inside a router   ·   TTL countdown')+
        box(340,100,465,53,'Incoming TTL   '+(b?2:1),'p',!f)+down(340,143)+
        box(340,187,465,53,b?'2 − 1 = 1':'1 − 1 = 0','b',f===1)+down(340,231)+
        box(340,277,465,53,b?'Forward packet':'Discard   ·   Time Exceeded',b?'g':'r',f===2),
        'Read the IPv4 time-to-live field.','Decrease the value by one before forwarding.',b?'A positive TTL permits another hop.':'The router may report expiry using ICMP.');
      case 36:return test(['Still dropping','Recovered'],'Did the configuration change help?','router',[
        ['Command','Accepted','p'],['New drops',b?'0':'48',b?'g':'o'],['App test',b?'Pass':'Fail',b?'g':'r']],
        'A device accepts a new configuration.','Measure interface counters again.','Verify the user’s service independently.');
      case 39:return experiment(['Fixed turns','Token'],f=>heading('Coordinating access to a shared channel')+
        row(106,['A ready','B idle','C ready'],['p','s','g'],f)+down(340,158)+
        row(212,b?['A','C','A']:['A','Idle','C'],b?['p','g','p']:['p','s','g'],f)+
        text(340,289,b?'Token skips senders with nothing ready':'Each station owns a fixed slot',23),
        'Only A and C have work.',b?'B passes the token without sending.':'B’s reserved slot goes unused.','Compare the three transmission opportunities.');
      case 40:
        if(b)return trace(['No entry','Cache hit'],'ARP cache   ·   192.168.1.1',['Step','Address','Action'],
          [['Look up','192.168.1.1','Hit'],['Use entry','MAC G','Skip ARP'],['Send frame','MAC G','Unicast']],
          ['The cache already contains an entry.','Reuse the valid link-layer address.','No ARP broadcast is necessary.']);
        return experiment(['No entry','Cache hit'],sequence('ARP cache   ·   192.168.1.1','Laptop','Gateway',[
        ['Who has .1?',1,0],['I am at MAC G',0,1],['Frame to MAC G',1,2]]),
        'Broadcast an ARP request on the LAN.',
        'The owner replies with its MAC address.','Address the local frame to the learned MAC.');
      case 41:return trace(['First frame','Host moved'],'Learning from source addresses',['Event','MAC A','MAC B'],[
        ['Start',b?'Port 3':'Unknown','Unknown'],['A enters 1','Port 1','Unknown'],['B enters 2','Port 1','Port 2']],
        [b?'A has moved since the last observation.':'The switch starts with an empty table.',
        'Learn A on port 1, replacing any older entry.','Learn B from its source address on port 2.']);
      case 42:return experiment(['VLAN','Overlay'],f=>heading('Separate tenants on a shared link')+
        row(98,['Tenant A frame'],['p'])+down(340,146)+row(191,b?['Outer IP','Tunnel ID','Inner frame']:['MAC','VLAN 10','Payload'],['s','o','p'],f===1?1:-1)+
        down(340,236)+row(282,['Tenant A frame'],['g'],f===2?0:-1),
        'Identify the incoming tenant.',b?'Wrap the frame with a tunnel identifier.':'Carry the VLAN identifier on a trunk link.','Remove the wrapper at the boundary.');
      case 43:return experiment(['Balanced','Same path'],f=>bars('Four equal flows   ·   two 100 Mb/s paths',
        [['Path A',b?160:80,'Mb/s','p'],['Path B',b?0:80,'Mb/s','b'],['Excess',b?60:0,'Mb/s',b?'r':'g']],160,f,100),
        'Each flow offers 40 Mb/s.',b?'Here all flows map to A. B stays idle.':'Each path carries two flows.','The red marks show each path’s capacity.');
      case 44:return trace(['Fresh start','Cached DNS'],'Before the first web response',['Layer','Operation','Result'],[
        ['Network','DHCP','Local address'],['Name',b?'Use cache':'DNS query','Server IP'],['Web','TLS + HTTP','Page']],
        ['Configure an address and a local gateway.',b?'Use an unexpired address.':'Resolve the website name.','Establish a secure connection and request data.']);
      case 45:return experiment(['Near','Far'],f=>heading('Signal power above the noise floor')+
        repeat(3,i=>{
          const y=105+79*i,v=[-45,b?-80:-55,-90][i];
          return text(114,y,['Sent reference','Received','Noise'][i],21,ink,189)+
            rect(228,y-15,268,30,'#acb3c345')+rect(228,y-15,4*(100+v),30,colors[['p','b','o'][i]][0],9,f===i?purple:gray)+
            text(578,y,v+' dBm',20);
        })+text(340,317,'Signal − noise   =   '+(b?10:35)+' dB',20),
        'Compare power levels on the same scale.','Distance weakens the received signal.',
        b?'Less margin makes reliable decoding harder.':'The received signal is well above the noise.');
      case 46:return experiment(['Low noise','High noise'],f=>heading('Sample a radio signal   ·   decision level 0')+
        path('M48 180H632',gray,3,'5 7')+repeat(6,i=>{
          const x=85+102*i,v=[1,-1,1,1,-1,1][i],r=b&&i===2?-1:v;
          return text(x,75,v>0?'1':'0',22)+path('M'+x+' 180v'+(-r*58),r===v?purple:red,4)+dot(x,180-r*58,10,r===v?purple:red)+
            box(x,282,80,46,r>0?'1':'0',r===v?'g':'r',i===2*f);
        }),'Positive samples represent 1. Negative means 0.',b?'Noise pushes sample 3 below the threshold.':'All samples stay on the expected side.',
        b?'The third decoded bit is wrong.':'The receiver recovers all six bits.');
      case 47:return contention(b);
      case 48:return experiment(['Equal share','B idle'],f=>heading('Base station   ·   time and frequency')+
        repeat(3,i=>text(101,108+71*i,'Band '+(i+1),21)+row(108+71*i,[0,1,2,3].map(j=>b||((j+i)%2===0)?'A':'B'),
          [0,1,2,3].map(j=>b||((j+i)%2===0)?'p':'g'),i===f?f:-1,174,470))+
        text(340,310,'Four time slots   →',21,muted),'Each square is one resource block.',
        b?'Only phone A has data.':'A and B each have data waiting.',b?'All 12 blocks go to A.':'Each phone receives six blocks.');
      case 49:return experiment(['Set up','Session active'],f=>heading('Separate control and user planes')+
        row(107,['Control','Session manager','Install rule'],['p','p','p'],!f?1:-1)+down(340,153)+
        box(340,199,517,48,b?'UPF   ·   session rule ready':'UPF   ·   waiting for rule',b?'g':'o',f===1)+
        row(287,['Video service',b?'Forward':'Hold','Phone'],b?['b','g','b']:['s','s','s'],f===2?1:-1),
        'Control signaling manages the session.','The user-plane function needs forwarding state.',
        b?'The user plane now carries the video.':'The user plane needs the session rule first.');
      case 50:return trace(['Anchor stays','New network'],'Updating a mobile session',['Stage','Radio','IP address'],[
        ['Before','A','10.1.0.5'],['Prepare','B ready',b?'Request new':'Keep anchor'],['After','B',b?'10.2.0.7':'10.1.0.5']],
        ['The device has an active session through A.','Prepare connectivity through B.',b?'An address change can disrupt an active call.':'The anchor keeps the IP address stable.']);
      case 51:return experiment(['Sleep 9 s','Always on'],f=>bars('Radio duty cycle   ·   10-second interval',
        [['Awake',b?10:1,'s','g'],['Sleeping',b?0:9,'s','b'],['Max wait',b?0:9,'s','o']],10,f),
        'Only an awake radio can receive in this model.','Longer sleep reduces active time.','A message may wait for the next wakeup.');
      case 52:case 53:case 54:case 55:case 56:case 57:case 58:case 59:case 60:{
        const [opts,title,first,second,result,why]={
          52:[['Read','Modify'],'Choose a protection goal','Exposure','Tampering','Integrity','Use authentication to detect unauthorized edits.'],
          53:[['Public key','Session key'],'Roles in a secure connection','Verify identity','Protect data','Bulk encryption','A shared session key protects application data.'],
          54:[['Same bytes','Changed bytes'],'File integrity check','Match','Mismatch','Reject','The changed file fails the trusted digest check.'],
          55:[['Right session','Wrong session'],'Bound authenticated response','Context fits','Context differs','Reject','A valid response must belong to this session.'],
          56:[['Sign','Encrypt'],'Two mail protections','Sender proof','Private body','Confidentiality','Recipients use their keys to open the content.'],
          57:[['Trusted','Untrusted'],'TLS trust chain','Issuer trusted','Unknown issuer','Stop','The chain cannot establish trust in this model.'],
          58:[['Tunnel','Bypass'],'Gateway policy lookup','Private subnet','Other subnet','No tunnel','This example routes other traffic normally.'],
          59:[['Admitted','Denied'],'Radio link admission','Valid access','Access denied','No link','No protected data link is opened.'],
          60:[['Allowed','Blocked'],'Firewall inspection','Permit rule','Deny rule','Log and drop','A matching deny rule stops this connection.']
        }[n];
        const good={52:'Confidentiality',53:'Authentication',54:'Accept bytes',55:'Check passes',56:'Authenticity',57:'Check name',58:'Protect',59:'Install keys',60:'Forward'};
        return test(opts,title,['laptop','lock','server','phone','envelope','lock','router','tower','switch'][n-52],[['Case',opts[+b],'p'],['Condition',b?second:first,'b'],['Result',b?result:good[n],b?'o':'g']],
          ['Identify the risk to the data.','Choose a key for the operation.','Start with a trusted reference digest.','Check the authenticated session context.','Choose the goal for this message.','Build a certificate path to a trust anchor.','Read the destination address.','Check access credentials.','Read the policy for this flow.'][n-52],
          ['Prevent '+(b?'undetected changes.':'unauthorized reading.'),b?'Use a shared symmetric key.':'Use the trusted public key of the signer.','Compare a fresh digest with the reference.','Compare the bound session with this one.',b?'Protect the mail body for its recipients.':'Bind the message to the signing key.','Check the issuer against trusted roots.','Select the rule for this subnet.','Apply the local admission policy.','Find the first matching firewall rule.'][n-52],
          b?why:['Encryption keeps the content private.','The server proves possession of its private key.','The bytes match the trusted reference.','The reply belongs to the current session.','Verify the sender using a trusted key.','The requested name still needs checking.','Wrap the traffic for the remote gateway.','Establish keys for local wireless protection.','The firewall permits this connection.'][n-52]);
      }
    }
  }
  // Stage names are navigation targets. Keep them short enough for the compact player.
  function stepsFor(slug,k,b){
    if(slug==='mental-model')return [null,'Request|Lookup|Response','Encode|Signal|Decode','Photo|Split|Share','GET|Lookup|Response','Laptop|Gateway|Provider'][k];
    return ({
      access:'Policy|Path|Transit',
      switching:'A sends|Next turn|Capacity',delay:'Transmit|Travel|Total',
      layers:b?'IP|TCP|App':'App|TCP|IP','security-history':'Submit|Protect|Observe',
      processes:'Host|Protocol|Port','transport-choice':'Gap|Order|Deliver',
      http:'Request|Lookup|Status',quic:'Gap|Offsets|Streams',
      dns:'Root|Zone|Answer','mail-cdn':'Send|Store|Read',streaming:'Play|Change|Buffer',
      programming:'Bind|Listen|Accept',
      'transport-model':'Host|Protocol|Socket',udp:'Ports|Checksum|Decision',
      reliability:'Loss|Buffer|Retry',tcp:b?'Repair|Join|ACK':'Gap|Hold|ACK',handshake:'SYN|SYN-ACK|ACK',
      congestion:'Window|Feedback|Adjust',evolution:'Window|ECN|Adjust',
      queues:'Arrive|Schedule|Count',ipv4:'Prefix|Mask|Network','nat-ipv6':b?'Reply|Lookup|Deliver':'Private|Public|Map',
      'match-action':'Match|Action|Count',architecture:'Check|Feedback|Scope',
      overview:'Detect|Share|Compute',algorithms:'Gather|Compare|Route','routing-lab':'Initial|Via B|Choose',
      ospf:'Advertise|Compare|Update',bgp:'Path|Loop test|Policy',sdn:'Policy|Install|Apply',
      management:'Change|Measure|Verify',service:b?'Check|Header|Extract':'Packet|Header|Check',
      errors:'Parity|Receive|Check',ethernet:'Find|Resolve|Frame','switch-lab':'Table|Learn|Update',
      virtualization:'Identify|Carry|Remove',datacenter:'Flows|Assign|Capacity',journey:'Configure|Resolve|Request',
      wireless:'Power|Distance|Noise',physical:'Samples|Decide|Bits',wifi:b?'Listen|Defer|Resume':'Listen|Collision|Retry',
      ran:'Blocks|Demand|Allocate',core:'Control|Rules|Session',mobility:'Session|Move|Address',other:'Wake|Sleep|Delay',
      goals:'Threat|Control|Outcome',crypto:'Purpose|Key|Proof',integrity:'Reference|Compare|Result',
      authentication:'Context|Compare|Verify',email:'Goal|Protect|Read',tls:'Path|Trust|Identity',
      ipsec:'Address|Policy|Action','wireless-security':'Identity|Admit|Keys',operations:'Policy|Match|Action'
    })[slug];
  }
  function initial(lesson,k){
    return k===2&&[3,13,32,38,41,46,50,59].includes(lesson.number);
  }
  function render(lesson,k,web,offline,choice){
    const b=choice??initial(lesson,k);
    const {options,notes,draw}=model(lesson.number,k,b,web,offline);
    const steps=lesson.chapter===6&&lesson.slug==='access'?'Demand|Turns|Compare':stepsFor(lesson.slug,k,b);
    const frames=notes.map((_,f)=>{
      const values=[0,1,2,0].map(i=>+(i===f)).join(';');
      return `<g opacity="${+!f}" aria-hidden="true"><animate attributeName="opacity" dur="9s" repeatCount="indefinite" calcMode="discrete" keyTimes="0;.333333;.666667;1" values="${values}"/>`+draw(f)+'</g>';
    }).join('');
    const summary=lesson.title+'. '+options[+b]+'. '+notes.join(' ');
    return `<svg class="mechanism walkthrough" viewBox="0 0 680 344" data-duration="9" data-steps="${esc(steps)}" data-notes="${esc(notes.join('|'))}" data-options="${esc(options.join('|'))}" data-choice="${+b}" data-result="${esc(notes[2])}" role="img" aria-label="${esc(summary)}" stroke-linecap="round" stroke-linejoin="round">${frames}</svg>`;
  }

  // A single, reversible player for concepts, comparisons and live examples.
  function bind(bar,svg,home,choose,seek){
    const options=svg.dataset.options?.split('|')||[];
    const selected=Number(svg.dataset.choice||0);
    const steps=svg.dataset.steps?.split('|')||['Start','Change','Result'];
    const notes=svg.dataset.notes.split('|');
    const duration=Number(svg.dataset.duration);
    const stops=svg.dataset.stops?.split(',').map(Number)||steps.map((_,i)=>(i+.55)*duration/steps.length);
    bar.hidden=false;
    bar.dataset.count=steps.length;
    bar.dataset.duration=duration;
    bar.style.setProperty('--stages',steps.length);
    const direction=(delta,name)=>`<button type="button" class="nudge" data-dir="${delta}" aria-label="${name} stage" title="${name} stage"><svg viewBox="0 0 20 20" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${delta===1?'M7 4l6 6-6 6':'M13 4l-6 6 6 6'}"/></svg></button>`;
    // Stack captions in the same grid cell so the tallest line reserves its space.
    bar.innerHTML=`<div class="live-caption">${direction(-1,'Previous')}<div class="caption-stack">${notes.map((note,i)=>`<span aria-hidden="true"><b>${i+1}</b>${esc(note)}</span>`).join('')}</div>${direction(1,'Next')}</div>`+
      (options.length?`<div class="conditions" role="group" aria-label="Experiment">${options.map((s,i)=>`<button type="button" aria-pressed="${selected===i}">${esc(s)}</button>`).join('')}</div>`:'')+
      '<div class="moments" role="group" aria-label="Pause at stage">'+steps.map((name,i)=>`<button type="button" title="${esc(notes[i])}" aria-label="Pause at stage ${i+1} · ${esc(name)}"><span>${i+1}</span><small>${esc(name)}</small></button>`).join('')+'</div>';
    bar.querySelectorAll('.conditions button').forEach((button,i)=>button.onclick=()=>{
      if(selected!==i)choose(Boolean(i));
      bar.querySelectorAll('.conditions button')[i]?.focus({preventScroll:true});
    });
    bar.querySelectorAll('.moments button').forEach((button,i)=>{
      button.onclick=()=>seek(stops[i]);
    });
    bar.querySelectorAll('.nudge').forEach(button=>button.onclick=()=>{
      const next=Number(bar.dataset.active)+Number(button.dataset.dir);
      seek(stops[(next+steps.length)%steps.length]);
    });
    bar.onkeydown=e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||!e.target.closest('.moments,.nudge'))return;
      if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
      e.preventDefault();
      e.stopPropagation();
      const shift=e.key==='ArrowRight'?1:-1;
      const current=e.target.closest('.moments')?[...bar.querySelectorAll('.moments button')].indexOf(e.target):Number(bar.dataset.active);
      const next=(current+shift+steps.length)%steps.length;
      seek(stops[next]);
      if(e.target.closest('.moments'))bar.querySelectorAll('.moments button')[next].focus({preventScroll:true});
    };
    bar.removeAttribute('data-active');
  }
  // The list reuses the same stop buttons as the player. A jump always
  // selects the exact frame the student would see when stepping manually.
  function addTranscript(player,bar,title,pause){
    const trigger=document.createElement('button');
    trigger.type='button';
    trigger.className='stage-list';
    trigger.title='Read all stages and jump to a moment';
    trigger.setAttribute('aria-label','Animation transcript');
    trigger.setAttribute('aria-haspopup','dialog');
    trigger.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M6 10h3m4 0h5M6 14h7m4 0h1"/></svg>';
    player.append(trigger);
    trigger.onclick=()=>{
      pause();
      const list=document.createElement('dialog');
      list.className='stage-transcript';
      list.setAttribute('aria-label','Animation transcript');
      const current=Number(bar.dataset.active);
      const choice=bar.querySelector('.conditions [aria-pressed=true]')?.textContent;
      const buttons=[...bar.querySelectorAll('.moments button')];
      list.innerHTML=`<div><strong>Animation transcript</strong><button type="button" aria-label="Close transcript">×</button></div>
        <p>${esc(title())}${choice?' · '+esc(choice):''}</p>
        ${buttons.map((b,i)=>`<button type="button" data-step="${i}" ${current===i?'aria-current="step"':''}>
          <b>${i+1}</b><span><strong>${esc(b.querySelector('small').textContent)}</strong>${esc(b.title)}</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 3l5 5-5 5"/></svg></button>`).join('')}`;
      document.body.append(list);
      list.onclick=e=>{
        const btn=e.target.closest('button');
        if(!btn)return;
        const index=btn.dataset.step;
        list.close();
        if(index!==undefined)buttons[+index].click();
      };
      list.onclose=()=>list.remove();
      list.showModal();
      list.querySelector('[aria-current]')?.focus();
    };
  }
  function sync(bar,t){
    if(bar.hidden)return;
    const count=Number(bar.dataset.count);
    const position=t*count/Number(bar.dataset.duration);
    const active=Math.min(count-1,Math.floor(position));
    const played=Math.round((position-active)*100)+'%';
    if(bar.style.getPropertyValue('--stage-played')!==played)bar.style.setProperty('--stage-played',played);
    if(bar.dataset.active===String(active))return;
    bar.dataset.active=active;
    bar.querySelectorAll('.caption-stack span').forEach((span,i)=>span.setAttribute('aria-hidden',i!==active));
    bar.querySelectorAll('.moments button').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===active));
  }
  return {render,bind,sync,addTranscript};
})();
