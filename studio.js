// Topic-specific experiments. Coordinates are in a 760 × 400 drawing area.
// The clock and SVG primitives are shared with the router cutaway.
function createStudio(kit){
  'use strict';
  const {each,group,line,round,dot,shape,label,inspect,gradient,during,changes,slide,record,solid,unit,port,paint,navy,ink,muted,paper,purple,teal,coral}=kit;
  const violet='var(--brand,#6046ca)',green='var(--ok,#007863)',red='var(--bad,#b3314f)';
  const events=(points,draw)=>changes(points.map(([t,...args])=>[t,draw(...args)]));
  const tag=(x,y,s,c='gray',w=0,h=38)=>{
    const [bg,fg]=({gray:['#edf0f9','#394460'],purple:['#e7e0ff','#4a2caf'],green:['#d1f6e9','#006449'],red:['#ffe1e6','#a82243'],gold:['#ffedc5','#854406'],dark:[navy,'#fff']})[c];
    w=w||Math.max(64,s.length*12+32);
    return round(x-w/2,y-h/2,w,h,bg,h*.32)+label(x,y,s,22,fg,w-14);
  };
  const picture=(kind,x,y,w)=>`<image href="art/${kind}.webp" x="${x-w/2}" y="${y-w*.45}" width="${w}" height="${w*.9}"/>`;
  const oval=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
  function platform(x,y,w,c='#9174ec'){
    const a=w/2,b=w*.145;
    return oval(x,y+17,a+3,b+4,'#25347c11')+oval(x,y+14,a,b,c)+oval(x,y+9,a,b,'#98a4c4')+
      oval(x,y+4,a,b,'#d4dcef')+oval(x,y,a,b,'#fafbff')+oval(x,y-1,a-7,b-4,'#edf1fd')+
      oval(x,y+2,a*.79,b*.65,'#50679a1a');
  }
  function device(kind,x,y,w,name,description){
    const art=platform(x,y,w*1.1)+picture(kind,x,y-w*.34,w)+label(x,y+w*.14+39,name,23,ink,Math.max(w+65,146));
    return description?inspect(name,description,art):art;
  }
  function guide(y,title,detail){
    return label(380,y,title,28,ink,704)+label(380,y+37,detail,21,muted,690,'middle',550);
  }
  const trace=(d,a,z,c=purple)=>line(d,'#9ba9c9',3,'6 9')+during(a,z,line(d,c,4,'9 7'));
  function strip(x,y,w,items,highlight=-1,h=56){
    const dx=w/items.length;
    return items.map(([title,tone='gray'],i)=>tag(x+dx*(i+.5),y,title,tone,dx-6,h)+
      (i===highlight?round(x+dx*i+2,y-h/2-2,dx-4,h+4,'none',12,purple,3):'')).join('');
  }
  const meter=(x,y,w,value,max,color)=>round(x,y,w,20,'#8895ba33',9)+round(x,y,w*value/max,20,color,9);
  const cursor=(y,points)=>slide(shape('M-10 0H10L0 12Z',purple),points.map(([t,x])=>[t,x,y]),0,6);
  const field=(x,y,key,values,w=190)=>label(x,y,key,19,muted,w)+events(values,(s,c=ink)=>label(x,y+36,s,26,c,w));
  const badge=(x,y,values,w=180)=>events(values,(s,c)=>tag(x,y,s,c,w));
  const rail=(y,values)=>events(values,(s,c)=>tag(380,y,s,c,Math.min(680,36+s.length*13),48));
  const yes='green',no='red';
  // Three pieces of the same picture. The printer can only render the completed job.
  function snapshot(part=-1){
    const mountain=round(0,0,120,75,'#92cff7',0)+dot(92,20,11,'#ffda7b')+
      shape('M0 53 29 18 62 59 83 30 120 57V75H0Z','#3866ad')+
      shape('M8 65 47 9 91 63V75H8Z','#213271')+shape('M32 31 47 9 61 28 47 23 44 29Z','#fff')+
      shape('M0 52Q36 67 120 46V75H0Z','#24b594')+shape('M0 61L120 53V75H0Z','#3182be');
    return part<0?mountain:`<svg x="${40*part}" y="0" width="40" height="75" viewBox="${40*part} 0 40 75" overflow="hidden">${mountain}</svg>`;
  }
  function home(web,offline){
    const failed=web&&offline;
    const coords=[[162,162],[162,93],[281,93],[478,93],[602,93],[602,156]];
    const path='M162 162V93H281',last='M478 93H602V156';
    const callout=(x,y,title)=>round(x-85,y-20,170,40,paper,15,'var(--line)',1.6)+label(x,y,title,23,ink,155);
    const printer=group(611,266,
      shape('M-92 -19 -69 -65 106 -65 85 -19Z','#99a2c4')+
      round(-99,-20,189,70,'url(#shell)',6,'#c0c9e1')+shape('M90 -20 107 -65V12L90 50Z','#7887ae')+
      round(-99,-26,191,37,'url(#chip)',9)+shape('M-98 -24 -77 -67H105L91 -24Z','#b4abff')+
      line('M-59 -56H71',navy,7)+each(4,i=>line('M-89 '+(21+i*6)+'h9','#96a2c1',2))+round(-73,20,145,29,navy,5)+dot(67,-8,6,'#85efcb')+dot(48,-8,4,'#ffe5a9')+round(-84,-17,82,19,navy,5)+each(3,i=>round(-78+i*24,-12,20,9,'#566182',2)+during(2.48+i*.88,6,round(-78+i*24,-12,20,9,'#82f7d2',2)))+
      '<defs><clipPath id="paperSlot"><rect x="-67" y="-148" width="148" height="92"/></clipPath></defs><g clip-path="url(#paperSlot)">'+
        slide(round(-65,-84,136,88,'white',4,'#91a3c6',1.2)+group(-57,-78,snapshot()),[[4.55,0,30],[5.41,0,-57],[6,0,-57]])+'</g>' +
      shape('M-61 36H55L37 57H-79Z','#657197'));
    const layer=trace(path,.08,web?1.32:2.74)+trace(last,web?1.83:1.5,web?2.85:4.24,failed?coral:teal)+
      (web&&!failed?during(3.25,4.21,line(last,teal,4,'9 7'))+during(4.3,5.12,line(path,teal,4,'9 7')):'')+
      inspect('Laptop','The laptop prepares a print job or asks for a web page.',
        platform(145,304,242)+picture('laptop',145,224,222)+callout(145,377,'Laptop'))+
      inspect('Router','The access point bridges local traffic. Remote traffic uses the gateway and the provider link.',
        platform(380,161,195,'#fcaf57')+picture('router',380,94,185)+callout(380,218,'Wi-Fi router'))+
      inspect(web?'Server':'Printer',web?'A server must be reachable across the internet.':'The printer buffers the job and reconstructs the picture.',
        platform(612,304,234,'#16b39b')+(web?picture('server',612,226,206):printer)+callout(612,377,web?'Web server':'Printer'))+
      tag(134,36,web?'Home Wi-Fi':'Photo · 3 parts','purple',190)+
      tag(613,36,web?offline?'ISP offline':'Via ISP':offline?'Local Wi-Fi works':'Local Wi-Fi',failed?no:yes,offline&&!web?205:177);
    const job=group(380,310,round(-102,-64,204,142,navy,17)+
      label(0,-42,'Printer buffer',20,'#f5f6ff')+each(3,i=>round(-60+i*40,-23,38,75,'#505a7b',4))+
      each(3,i=>during(2.48+i*.88,6,group(-60,-23,snapshot(i))))+
      events([[0,0],[2.48,1],[3.36,2],[4.24,3]],n=>label(0,63,n===3?'Ready to print':n+' of 3 received',18,n===3?'#81ffd6':'white')))+
      each(3,i=>{
        const t=i*.88;
        const part=round(-24,-29,48,61,'white',5,'#737fc2',1.5)+
          `<g transform="translate(-16 -23) scale(.8 .65) translate(${-40*i} 0)">${snapshot(i)}</g>`+
          dot(16,-22,13,purple)+label(16,-22,i+1,16,'#fff');
        return slide(part,[[t+.08,...coords[0]],[t+.45,...coords[1]],[t+.98,...coords[2]]])+
          slide(part,[[t+1.5,...coords[3]],[t+2.06,...coords[4]],[t+2.47,...coords[5]]]);
      });
    const page=round(-91,-26,182,76,'#fff',6)+
      '<g transform="translate(-85 -17) scale(.8 .78)">'+snapshot()+'</g>'+
      round(20,-15,58,9,'#6654dc',4)+each(3,i=>round(20,4+13*i,56-i*7,5,'#c5cbe1',2));
    const browser=group(380,318,round(-106,-72,212,137,'url(#screen)',15)+
      each(3,i=>dot(-87+i*13,-51,4,['#ff9ca8','#ffdc93','#7befd6'][i]))+
      label(22,-52,'Browser',19,'#e4e7fb')+
      events(failed?[[0,'Requesting'],[1.84,'Offline']]:[[0,'Requesting'],[2.81,'Waiting'],[5.12,'Page']],status=>
        status==='Page'?page:round(-91,-26,182,76,'#38445f',7)+
        label(0,10,status,23,status==='Offline'?'#ffbcc7':'#b7ebff')));
    const webFlow=slide(tag(0,0,'GET','purple',74),[[.1,...coords[0]],[.62,...coords[1]],[1.32,...coords[2]]])+
      (failed?during(1.84,6,dot(548,93,23,coral)+label(548,92,'×',32,'white')):
        slide(tag(0,0,'GET','purple',74),[[1.83,...coords[3]],[2.45,...coords[4]],[2.85,...coords[5]]])+
        slide(tag(0,0,'200 OK','green',99),[[3.25,...coords[5]],[3.68,...coords[4]],[4.21,...coords[3]]])+
        slide(tag(0,0,'200 OK','green',99),[[4.3,...coords[2]],[4.76,...coords[1]],[5.12,...coords[0]]]))+browser;
    return record(['Live view','Inside'],web?failed?['Request','Route','Stop','Server','Timeout','Try print']:['Request','Route','Forward','Reply','Return','Display']:['Split','Relay','Buffer','Collect','Assemble','Print'],
      web?['The browser sends an HTTP GET request over Wi-Fi.','The gateway sees a destination outside the LAN.',
        failed?'The provider link is down. The request stops.':'The provider forwards the request toward the server.',
        failed?'The remote server receives no request.':'The server finds the page and returns 200 OK.',
        failed?'There is no page to return.':'The response crosses the gateway back to Wi-Fi.',
        failed?'Try printing locally with the internet still off.':'The browser receives the page and displays it.']:
      ['The laptop divides the photo into three parts here.',offline?'Local Wi-Fi works even without an internet link.':'The access point relays each part over local Wi-Fi.',
        'The printer stores the first part in its buffer.','Two parts are ready. The right side is still missing.',
        'All three parts fit together to form the picture.','The photo prints without using the internet.'],layer+(web?webFlow:job));
  }
  // Time and capacity. Each block has a measurable size or duration.
  function capacity(n,b){
    const local=n===2;
    const first=local?(b?12:100):100,second=local?50:b?100:10;
    const limit=Math.min(first,second),excess=first-limit;
    // A one-second accounting interval. All three rulers use the same scale.
    const readings=Array.from({length:11},(_,i)=>[3+i/5,i/10]);
    const gauge=(y,name,total,color,show)=>label(124,y+10,name,21,ink,181)+
      meter(232,y,365,0,100,color)+each(5,j=>line('M'+(232+73*j)+' '+(y-5)+'v30','#929bb955',1))+
      during(show,3,label(669,y+10,total+' Mb/s',21,color,134))+
      events(readings,t=>{
        const megabits=Math.round(total*t*10)/10;
        return meter(232,y,365,megabits,100,color)+label(669,y+10,megabits+' Mb',22,color,130);
      });
    const art=guide(37,local?'One upload, two links':'Find the bottleneck','First link   '+first+' Mb/s    ·    Second link   '+second+' Mb/s')+
      gauge(115,'Offered',first,purple,0)+gauge(183,'Forwarded',limit,green,1)+gauge(251,'Excess',excess,excess?red:green,2)+
      during(0,1,tag(380,347,'Source → Gateway → Destination','gray',478))+
      during(1,2,tag(380,347,'min('+first+', '+second+') = '+limit+' Mb/s','green',370))+
      during(2,3,tag(380,347,first+' − '+limit+' = '+excess+' Mb/s',excess?'gold':'green',348))+
      events(readings,t=>tag(380,347,t.toFixed(1)+' s   ·   '+(Math.round(first*t*10)/10)+' Mb offered','gray',410))+
      line('M232 96H597','#a7b0c6',2)+slide(dot(0,0,6,muted),[[3,232,96],[5,597,96],[6,597,96]]);
    return record(local?['Fast Wi-Fi','Weak Wi-Fi']:['10 Mb/s','100 Mb/s'],['Offer','Compare','Subtract','Limit','Queue','Result'],[
      'The first link offers '+first+' megabits per second.',
      'The next link can carry '+second+' megabits per second.',
      excess?'Demand exceeds capacity by '+excess+' Mb/s.':'The second link can serve all incoming traffic.',
      'The smaller rate sets the upper bound of '+limit+' Mb/s.',
      excess?'Excess data must wait, drop or be sent later.':'The output can keep up with these arrivals.',
      local?(first<second?'Wi-Fi limits the transfer to 12 Mb/s.':'Fiber caps the transfer at 50 Mb/s.'):(b?'The exit now carries all 100 Mb each second.':'Every second, 90 Mb must wait or be dropped.')
    ],art);
  }
  function turns(b){
    const times=Array.from({length:6},(_,i)=>[i+.47,i]);
    const art=guide(35,'Two users share six transmission slots',b?'A has six packets ready. B is silent.':'A and B both have traffic waiting.')+
      [false,true].map((share,r)=>{
        const y=178+147*r;
        return label(42,y-59,share?'Packet switching':'Circuit switching',23,ink,330,'start')+
          each(6,i=>{
            const empty=!share&&b&&i%2,slot=empty?'Idle':b||!(i%2)?'A':'B';
            const x=98+113*i;
            return round(x-52,y-33,104,66,'#8192b822',12,'#a7b4d0',1.5)+
              during(0,i+(empty?.39:.07),label(x,y,share?'?':i%2?'B':'A',22,muted))+
              (empty?during(i+.39,6,tag(x,y,slot,'gold',103,66)):
                slide(tag(0,0,slot,slot==='A'?'purple':'green',103,66),[[i+.07,x,y-35],[i+.4,x,y],[6,x,y]]));
          })+events(times,i=>label(714,y-59,(i+1-(!share&&b?Math.floor((i+1)/2):0))+' used',21,green,138,'end'))+
          cursor(y+39,times.map(([t,i])=>[t,98+i*113]));
      }).join('');
    return record(['Both busy','B silent'],['A','B’s turn','A again','Reuse','Count','Compare'],[
      'A sends first in both systems.',b?'B has a reserved turn but nothing to send.':'B has data and uses the second turn.',
      'A has more data ready for the third slot.',b?'Packet switching lets A claim B’s unused time.':'A and B alternate in this example.',
      'Count the occupied slots in each row.',b?'A uses 6 turns instead of 3 on the shared link.':'Both links use 6 of 6 turns.'
    ],art);
  }
  function encapsulation(n,b){
    const wifi=n===37&&!b;
    const layer=wifi?'Wi-Fi MAC':b?'MAC B':'MAC A';
    const parts=[['HTTP data','purple',276,235,0],['TCP','green',169,103,1],['IP','gold',83,82,2],[layer,'gray',-58,139,3],['FCS','gray',515,89,3.37]];
    const art=guide(34,wifi?'A Wi-Fi frame':'An Ethernet frame',b?'Next hop   ·   new local addresses':'First hop   ·   from the sender')+
      parts.map(([title,c,x,w,t],i)=>{
        x+=108;
        return round(x,227,w,76,'#a9b3d52d',11,'#aebadc',1.5)+
          slide(tag(0,0,title,c,w,76),[[t+.05,x+w/2,139],[t+.81,x+w/2,265],[6,x+w/2,265]])+
          during(t+.83,6,label(x+w/2,329,['Request','Ports','Hosts','Local hop','Check'][i],18,muted,w));
      }).join('')+during(4.26,6,line('M193 206V180H619V206',purple,3)+label(406,150,'IP packet',24,violet))+
      during(5,6,line('M51 353V371H710V353',teal,3));
    return record(n===37?['Wi-Fi','Ethernet']:['First hop','Next hop'],['Request','Ports','IP','Frame','Payload','Link'],[
      'The browser creates an HTTP request.',
      'TCP adds ports and sequence information.',
      'IP adds the source and destination addresses.',
      'The link adds local addresses and a frame check.',
      'The IP packet sits inside the link frame.',
      b?'The router replaces the local header and FCS.':'The local frame carries the entire IP packet.'
    ],art);
  }
  function streams(n,b){
    const multi=n===10,recover=n===28,call=n===8;
    const unlock=multi?!b:b,missing=!(recover&&b);
    const head=multi?'Two resources on one connection':recover?'Did the whole file arrive?':'Item 2 misses its deadline';
    const labels=multi?['A1','A2','B1','B2']:['1','2','3','4'];
    const art=guide(38,head,multi?'A is a photo. B is the page text.':recover?'Local confirmations cover only the first hop.':'Compare a file download with live audio.')+
      each(4,i=>{
        const x=132+165*i,t=.18+i*.68,lost=i===1&&missing;
        const canUse=i===0||!missing||(unlock&&!recover&&i>1);
        return tag(x,126,labels[i]+(recover?' ✓':''),'purple',130,48)+line('M'+x+' 156v85','#a3acc5',3,'5 7')+
          round(x-66,254,132,57,'#99a5ce24',10,'#a3acc5')+
          slide(unit(labels[i],i>1?'mint':'violet',51),[[t,x,177],[t+.36,x,202],...(!lost?[[t+.63,x,268]]:[])])+
          during(t+.64,6,tag(x,282,lost?'Gap':labels[i],lost?no:canUse?yes:'gold',130,55))+
          (lost?during(t+.37,6,dot(x,204,16,coral)+label(x,204,'×',23,'white')):'')+
          during(3.35,6,label(x,340,lost?'Missing':canUse?'Ready':'Held',21,lost?red:canUse?green:muted));
      })+events([[0,'Sender'],[3,'Receiver buffer'],[4.6,recover?b?'Complete   ·   verify the file':'Recover part 2':unlock?multi?'Render text B now':'Play 3 and 4 now':'Wait for item 2']],s=>label(380,382,s,22,ink));
    return record(multi?['QUIC','TCP stream']:call?['File','Live call']:['Part 2 lost','Complete'],['Start','Gap','Arrivals','Buffer','Decide','Deliver'],[
      'The first item arrives normally.',missing?'The receiver is missing the second item.':'All items cross the link successfully.',
      'Later items arrive independently.',multi?'Resource A is missing its second piece.':missing?'The receiver records the gap.':'The receiver has a complete sequence.',
      multi?unlock?'QUIC orders bytes separately in each stream.':'All bytes share one TCP ordering constraint.':call&&unlock?'The call can skip expired audio.':'A complete file needs every piece.',
      recover?b?'Now the destination can check the file.':'A link ACK cannot prove the file arrived.':unlock?multi?'Page text can appear while the photo waits.':'Play the current audio without waiting.':'Later bytes wait for the missing data.'
    ],art);
  }
  function streaming(b){
    const size=(b?3:6)*2,arrival=size/4;
    // Complete segments enter the playback buffer atomically. The film clock stops on an underrun.
    const samples=[0,.5,1,1.5,2,3].map((t,beat)=>{
      const played=Math.min(t,2)+Math.max(0,t-Math.max(2,arrival));
      return [beat,{t,played,downloaded:Math.min(size,4*t),buffer:2+(t>=arrival?2:0)-played}];
    });
    const boat=shape('M-22 0H22L13 10H-12Z','#fe9c42')+line('M-2 -36V1',navy,3)+
      shape('M1 -34L19 -5H1Z','white')+shape('M-5 -25L-17 -5H-5Z','#ffdd82');
    const art=guide(35,'Will the video pause?','4 Mb/s link   ·   2 seconds buffered   ·   2-second segment')+
      group(47,106,round(0,0,270,171,navy,16)+group(9,9,'<g transform="scale(2.1 2.03)">'+snapshot()+'</g>')+
        slide(boat,samples.flatMap(([beat,{played}])=>[[beat,34+played*64,136],[beat+.62,34+played*64,136]]),0,6)+
        (b?'':during(4,5,tag(135,50,'Waiting…','dark',142))))+
      events(samples,({t,played,downloaded,buffer})=>
        label(182,305,'Played   '+played+' s',21,muted)+meter(48,320,268,played,4,purple)+
        label(532,133,'Downloaded   '+downloaded+' / '+size+' Mb',21)+meter(369,160,329,downloaded,size,purple)+
        label(532,226,'Ready to play   '+buffer+' s',22)+meter(369,252,329,buffer,4,teal)+
        tag(534,330,t.toFixed(1)+' s   ·   '+(buffer?(!b&&t===3?'Resumed':'Playing'):'Stalled'),buffer?'green':'red',298,46))+
      line('M48 351H316','#a7b0c6',2)+events(samples,({t})=>dot(48+268*t/3,351,6,purple))+
      label(182,381,'Elapsed time  ·  0–3 s',18,muted);
    return record(['6 Mb/s','3 Mb/s'],['Start','Fetch','Play',b?'Arrival':'Wait',b?'Play on':'Stall','Result'],[
      'The next two seconds need '+size+' Mb. Playback starts from the buffer.',
      'In 0.5 s the link delivers 2 Mb. Playback uses 0.5 s.',
      'After 1 s, 4 Mb have arrived. The player needs the whole segment.',
      b?'At 1.5 s the segment adds 2 s to the 0.5 s left.':'At 1.5 s only half the segment has arrived.',
      b?'At 2 s the video still has 2 s ready to play.':'At 2 s the buffer runs dry. The last 4 Mb take another second.',
      b?'6 Mb ÷ 4 Mb/s takes 1.5 s, leaving 0.5 s to play at arrival.':'The buffer empties at 2 s. Playback resumes at 3 s after a 1 s pause.'
    ],art);
  }
  function bytes(n,b){
    const tcp=n===18,chunk=b?1000:1250;
    const count=tcp?5000/chunk:5;
    const names=tcp?Array.from({length:count},(_,i)=>i*chunk+'–'+((i+1)*chunk-1)):[...'HELLO'];
    const dx=650/count;
    const art=guide(36,tcp?'A 5,000-byte write':'One message   ·   five bytes',tcp?'Segment payload limit   '+chunk+' bytes':'Echo server expects five bytes')+
      tag(380,119,tcp?'Byte offsets   0–4999':'H E L L O','purple',650,42)+
      each(count,i=>{
        const x=55+dx*(i+.5),t=1+i*.33;
        return line('M'+x+' 155V278','#a7b0c6',2,'3 6')+
          round(x-dx/2+3,286,dx-6,49,'#95a2cb15',10,'#9fabc5',1.5)+
          slide(tag(0,0,names[i],i%2?'gray':'purple',dx-5,48),[[t,x,169],[t+.38,x,222],[4.2,x,222]])+
          during(3.03+i*.13,6,tag(x,311,tcp?chunk+' B':names[i],yes,dx-5,49));
      })+changes([[0,label(380,367,'Receiver buffer · empty',21,muted)],[3,label(380,367,'Receiver   ·   ordered bytes',21,green)],[4.2,
        (tcp||!b ? tag(185,222,tcp?'Read 2,000 B':'Read HE','gold',254,48)+
          tag(510,222,tcp?'Read 3,000 B':'Read LLO','gold',384,48) : tag(380,222,'Read HELLO','gold',644,48))+
        label(380,367,tcp?'2,000 + 3,000 = 5,000 bytes':'Echo   →   HELLO',24,green)]]);
    return record(tcp?['1,250 B','1,000 B']:['Split read','One read'],['Write','Split','Sequence','Buffer','Read','Complete'],[
      'The sender writes one block of bytes.',tcp?'TCP divides the stream into segments.':'TCP treats the message as ordered bytes.',
      tcp?'Each range begins where the last one ended.':'Every letter has a position in the stream.',
      'Contiguous bytes become available to the receiver.',tcp?'The app can read across segment boundaries.':b?'One read supplies all five bytes.':'The first read gets HE. Read again for LLO.',
      tcp?count+' segments, two reads, the same 5,000 bytes.':b?'One read supplies all five bytes of HELLO.':'HE plus LLO gives the server all five bytes.'
    ],art);
  }
  function windows(n,b){
    const mark=n===21;
    const cwnd=mark?(b?8:4):b?80:20,rwnd=mark?9:64,inFlight=mark?3:12;
    const limit=Math.min(cwnd,rwnd),scale=mark?10:80;
    const unit=mark?'segments':'KB',remaining=mark&&limit-inFlight===1?'segment':unit;
    const art=guide(35,mark?'Early congestion warning':'How much more can the sender send?',mark?'The sender begins with a window of 8 segments.':'12 KB is already in flight.')+
      each(3,i=>{
        const y=132+i*80,value=[cwnd,rwnd,limit][i];
        return label(123,y,['Congestion','Receiver','Allowed'][i],21,ink,170)+round(226,y-22,382,44,'#a9b2cf3b',9)+
          during(i*.92,6,round(226,y-22,382*value/scale,44,[purple,'#438be0',teal][i],9)+
          label(671,y,value+' '+unit,20,ink,112));
      })+
      slide(line('M0 95V321',coral,3,'6 7'),[[0,226,0],[2.86,226+382*limit/scale,0],[6,226+382*limit/scale,0]])+
      rail(367,[[0,mark?b?'No congestion mark':'CE = congestion experienced':'Compare both windows','gray'],[2.9,'Use the smaller window','purple'],[4.06,limit+' − '+inFlight+' = '+(limit-inFlight)+' '+remaining+' available','green']]);
    return record(mark?['ECN mark','No mark']:['Busy path','Clear path'],['Path','Receiver','Limit','In flight','Subtract','Send'],[
      mark?b?'No congestion mark reaches the receiver.':'The receiver reports the CE mark to the sender.':'The sender limits how much data is in flight.',
      mark&&!b?'This example halves the congestion window.':'The receiver reports its available space.',
      'Take the smaller of the two windows.',inFlight+' '+unit+' already in flight.',
      'Subtract data already sent but unacknowledged.',
      'The sender may send up to '+(limit-inFlight)+' more '+remaining+'.'
    ],art);
  }
  // Select a matching record, then light only the path opened by that record.
  function lookup(n,b){
    const map={
      7:['Two clients, one server port',['Client A','Client B'],'Source port','TCP port 443',['51001','51002'],['Socket A','Socket B'],'Client ports separate these TCP connections.'],
      15:['Which socket owns the reply?',['Web reply','DNS reply'],'Destination','OS socket table',['TCP 51001','UDP 51002'],['Browser','Resolver'],'The OS checks the protocol and local port.'],
      26:['Reverse a NAT mapping',['Port 40001','Port 40002'],'Public port','192.0.2.1',['40001','40002'],['10.0.0.7','10.0.0.8'],'The public port identifies the internal client.'],
      27:['Filter incoming connections',['SSH · 22','Web · 443'],'Service','Firewall rules',['TCP 22','TCP 443'],['Drop','Allow'],'The first matching rule decides this action.'],
      33:['Which BGP route wins?',['Prefer customer','Equal priority'],'Customer pref.','BGP policy',['200','100'],['Customer','Provider'],'Compare local preference before path length.'],
      40:['Resolve the next hop',['Remote','Local'],'Target IP','Local ARP cache',['203.0.113.7','192.168.1.8'],['Gateway','LAN peer'],'The Ethernet destination is on this LAN.'],
      42:['Confine a broadcast',['VLAN 10','VLAN 20'],'Trunk tag','VLAN membership',['10','20'],['Ports A, C','Port B'],'Only ports in the same VLAN receive this broadcast.'],
      60:['Guest network policy',['Admin','Public web'],'Destination','Zone policy',['Admin','Public web'],['Block','Allow'],'The gateway filters by destination zone.']
    };
    const [title,options,key,deviceName,values,targets,rule]=map[n],idx=Number(b),deny=(n===27||n===60)&&!b;
    const rows=n===33?[b?'100   ·   3 hops':'200   ·   3 hops','100   ·   2 hops']:n===40?['192.168.1.1','192.168.1.8']:values;
    const y=161+idx*117;
    const art=label(380,34,title,28)+label(140,95,key,20,muted)+label(405,95,deviceName,20,muted,242)+
      tag(140,161,values[idx],'purple',219,55)+
      picture([7,15,33].includes(n)?'server':n===42?'switch':'router',137,258,145)+
      each(2,i=>{
        const yy=161+117*i;
        return round(283,yy-35,238,70,paper,13,'var(--line)',2)+
          during(1.1+i*.8,2.93,round(283,yy-35,238,70,'#e3dcff66',13,purple,3))+
          during(3,6,round(283,yy-35,238,70,i===idx?deny?'#ffdbe4':'#d2f6e9':'#e9ecf4',13,i===idx?deny?coral:teal:'none',3))+
          changes([[0,label(402,yy,rows[i],22,ink,218)],[3,label(402,yy,rows[i],22,navy,218)]])+
          line('M524 '+yy+'h47','#9fa9c3',3,'5 6')+tag(647,yy,targets[i],'gray',150,54);
      })+
      slide(line('M0 -27V27',purple,6),[[.5,265,161],[1.7,265,161],[2.1,265,278],[2.8,265,278],[3,265,y],[6,265,y]])+
      during(3.25,6,line('M522 '+y+'h52m-8 -7 8 7-8 7',deny?coral:teal,4)+tag(647,y,targets[idx],deny?no:yes,150,54))+
      rail(368,[[0,deviceName,'gray'],[3,n===40?'Resolve '+rows[idx]:n===33?b?'Equal priority   →   shorter path':'Higher priority wins':'Selected   →   '+targets[idx],deny?no:yes],
        [4.87,n===26?targets[idx]+':5100':n===40?'Frame to MAC '+(b?'B':'G')+'   ·   IP stays '+values[idx]:n===27?'Rule hits   '+(b?'2 → 3':'7 → 8'):targets[idx],deny?no:yes]]);
    return record(options,['Read','First row','Compare','Select','Apply','Result'],[
      'Read '+key.toLowerCase()+'   '+values[idx]+'.',n===40?b?'The destination matches the local /24.':'The destination lies outside the local /24.':rule,
      n===33?'Compare the two eligible advertisements.':n===40?'Choose the IP address of the next hop.':'Compare the relevant entries in the table.',
      n===33?b?'Preference ties. Two AS hops beat three.':'The higher preference beats a shorter path.':'The highlighted entry selects '+targets[idx]+'.',
      n===26?'Rewrite the reply’s destination address and port.':n===27?'Only the selected rule increments its counter.':n===40?'Use its MAC address on the local frame.':rule,
      n===26?'Deliver to '+targets[idx]+':5100.':n===40?b?'The frame goes to the local peer’s MAC address.':'The frame goes to the gateway’s MAC address.':
      ({7:'Deliver to '+targets[idx]+'. Both clients use port 443.',15:targets[idx]+' receives the reply.',27:deny?'Drop the SSH request.':'Permit the web request.',33:'Select the '+targets[idx].toLowerCase()+' route.',42:b?'Only port B belongs to VLAN 20 here.':'Ports A and C receive the VLAN 10 broadcast.',60:deny?'The guest cannot reach the admin service.':'The guest can reach the public website.'})[n]
    ],art);
  }
  // Requests and responses share a time axis; the center records the state change.
  function cache(n,b){
    const cdn=n===12;
    const action=cdn?b?'Cache miss':'Cache hit':b?'Tags differ':'Tags match';
    const left=cdn?'Edge cache':'Browser',right=cdn?'Origin':'Web server';
    const animation=tag(0,0,cdn?'Part 24':'GET','purple',98,42);
    const item=group(-60,-38,snapshot());
    const current=cdn||!b?item:group(-60,-38,
      round(0,0,120,75,'#233469',0)+dot(30,20,12,'#ffeaad')+dot(36,15,11,'#233469')+
      shape('M0 61L32 36L57 51L90 15L120 48V75H0Z','#796fdb')+
      shape('M0 52Q36 67 120 46V75H0Z','#141e4a')+line('M13 64H38M26 70H52','#b1cfff',2));
    const art=guide(32,cdn?'Video segment 24':'Validate a cached photo',cdn?'Can the edge answer without the origin?':'Request tag “v1”   ·   server tag '+(b?'“v2”':'“v1”'))+
      [left,right].map((s,i)=>{
        const x=160+i*440;
        return label(x,106,s,22)+round(x-95,137,190,131,navy,14)+
          (i||!cdn||!b?group(x,198,i?current:item):label(x,199,'Empty',21,'white'))+
          (cdn?(i?tag(x,247,'Part 24','green',108,31):''):during(0,!i&&b?4:6,tag(x,247,i&&b?'v2':'v1',i&&b?'green':'purple',88,31)));
      }).join('')+
      line('M255 208H500','#8a9abc',3,'6 6')+
      (cdn&&!b?slide(round(-77,-5,154,10,'#6affcdac',5),[[.4,160,155],[2,160,244]]):
        slide(animation,[[.4,212,180],[1.52,549,180]]))+
      (b?slide(current,[[2.54,590,199],[4,160,199],[6,160,199]])+
        during(4,6,tag(160,246,cdn?'Part 24':'v2','green',108,31)):cdn?'':
        slide(tag(0,0,'304','green',84),[[2.54,546,211],[4,212,211]]))+
      rail(313,[[0,cdn?'Check local storage':'If-None-Match: “v1”','gray'],[1.53,action,b?'gold':yes],[4,cdn?b?'1 origin request':'0 origin requests':b?'200 + new image':'304 · no body',yes]])+
      during(4,6,label(380,376,b?'Store the new copy':'Reuse the saved copy',21,green));
    return record(cdn?['Cache hit','Cache miss']:['Unchanged','New image'],['Request','Check','Compare','Reply','Store','Use'],
      cdn?['The player needs the next video segment.','Check whether a fresh local copy exists.',b?'The edge requests the missing segment.':'The edge already has a fresh copy.',b?'The origin supplies the bytes.':'The origin sees no request.',b?'The edge saves a copy for reuse.':'Use the local segment.',b?'One origin request fills the edge cache.':'A fresh copy saves a trip to the origin.']:
      ['The browser saved a tag with its copy.','Send that tag in a conditional GET.',b?'The server has a newer version.':'The stored and current tags match.',b?'A 200 response carries the new image.':'The server returns 304 without an image body.',b?'Store the response under the new tag.':'Keep the saved photo bytes.',b?'Display the replacement photo.':'Display the local photo. No image download.'],art);
  }
  function traceroute(n,silent){
    const art=label(380,34,'Traceroute with ICMP Echo probes',26)+
      ['Source','Router 1','Router 2','Target'].map((name,i)=>{
        const x=94+189*i;
        return label(x,80,name,21)+line('M'+x+' 99V372','#97a1bd',2,'4 7');
      }).join('')+
      each(3,i=>{
        const t=i*2,y=123+i*96,x=283+189*i,timeout=silent&&i===1;
        const reply=i===2?'Echo Reply':'Time Exceeded';
        const arrow=(a,z,h,c)=>line('M'+a+' '+h+'H'+z,c,3)+
          shape('M'+z+' '+h+'l'+(z>a?-12:12)+' -7v14Z',c);
        return during(t,6,tag(94,y,'TTL '+(i+1),'purple',98,34)+arrow(144,x,y,purple))+
          slide(dot(0,0,8,purple),[[t,144,y],[t+.9,x,y]])+
          during(t+.9,6,dot(x,y,8,timeout?coral:teal)+
            (i<2?tag(x+63,y,'TTL 0','gold',92,33):''))+
          (timeout?during(t+1,6,tag((x+94)/2,y+43,'*   No reply','red',194,36)):
            during(t+1,6,arrow(x,94,y+43,teal)+tag((94+x)/2,y+43,reply,'green',i===0?155:187,34))+
            slide(dot(0,0,7,teal),[[t+1,x,y+43],[t+1.85,94,y+43]]));
      });
    return record(['All reply','Silent hop'],['TTL 1','Hop 1','TTL 2',silent?'Timeout':'Hop 2','TTL 3','Target'],[
      'Router 1 reduces the first probe’s TTL to zero and discards it.',
      'Its ICMP Time Exceeded message identifies the first hop.',
      'The next probe starts with TTL 2. It expires at router 2.',
      silent?'No reply arrives before the timeout. The trace records an asterisk.':'Router 2 reports the expiry, revealing the second hop.',
      'With TTL 3, the new probe reaches the target with TTL 1.',
      silent?'Hop 3 replies even though hop 2 stayed silent.':'All three probes get replies. The target sends an Echo Reply.'
    ],art);
  }
  function conversation(n,b){
    const config={
      16:[['Reply lost','Reply arrives'],'DNS over UDP','Resolver','DNS server',['Query 41',b?'Answer 41':'Reply lost',b?'Finish':'Retry query'],['Start timer',b?'Matched':'Timed out',b?'Complete':'App retries'],b?'The reply matches the pending question.':'The resolver chooses to retry. UDP does not.'],
      19:[['Half-close','Abort'],'Can the server still reply?','Client','Server',['Request bytes',b?'RST':'FIN',b?'No reply':'Reply bytes'],['Open',b?'Aborted':'Send closed',b?'Reset':'Can receive'],b?'A reset ends the whole connection.':'FIN closes one sending direction only.'],
      55:[['Old response','Fresh response'],'A challenge for this sign-in','Device','Service',['New challenge R2',b?'Reply for R2':'Reply for R1','Check freshness'],['Expect R2',b?'R2 = R2':'R1 ≠ R2',b?'Match':'Reject'],b?'The verified reply matches this session.':'An earlier reply fails the fresh challenge.']
    }[n];
    const [opts,title,left,right,actions,status,summary]=config;
    const dir=n===19?[1,1,b?0:-1]:n===16?[1,-1,b?0:1]:[-1,1,0];
    const art=label(380,35,title,28)+device(n===55?'phone':'laptop',107,217,144,left)+device('server',650,217,142,right)+
      each(3,i=>{
        const t=i*1.67,yy=104+80*i,d=dir[i];
        const lost=i===1&&n===16&&!b;
        const from=d===1?193:567,to=lost?254:760-from;
        return (d?line('M193 '+yy+'H567','#ABB4CB',2,'5 6'):'')+
          (d?slide(unit('',i===1?'gold':'violet'),[[t,from,yy],[t+1,to,yy]]):'')+
          during(t+.34,6,tag(380,yy,actions[i],lost?no:d<0?yes:'purple',Math.min(314,actions[i].length*13+48),42))+
          (lost?during(t+.9,6,dot(214,yy,16,coral)+label(214,yy,'×',23,'white')):'');
      })+
      rail(362,[[0,'Start','gray'],...status.map((s,i)=>[1+i*1.67,s,['Reset','Reject','Timed out','* timeout'].includes(s)?no:yes])]);
    const prompts={
      16:['Send one DNS question in a UDP datagram.','The application starts its timer.',b?'The reply returns.':'The reply is lost.',b?'The reply matches the server, ID and question.':'The timer expires.',b?'Stop the timer.':'The app sends a new datagram.'],
      19:['Send a request over a TCP connection.','The server receives the last request bytes.',b?'The client aborts using RST.':'The client sends FIN.',b?'The connection is gone.':'The client can still receive bytes.',b?'The server can no longer send its response.':'The response uses the other direction.'],
      55:['The service issues a fresh challenge.','This session expects R2.','Check the response in this session.',b?'This reply is bound to R2.':'The saved reply was bound to R1.','Check the authenticated response and context.']
    };
    return record(opts,['Start','Record','Compare','Decide','Apply','Result'],[...prompts[n],summary],art);
  }
  function mask(b){
    const bits=b?16:24,ip=[192,168,10,7],m=ip.map((_,i)=>i<bits/8?255:0),network=m.map((v,i)=>v&ip[i]);
    const x=190,dx=133;
    const art=guide(32,'192.168.10.7/'+bits,'Each column represents eight bits')+
      [ip,m,network].map((row,r)=>label(95,128+r*83,['Address','Mask','Network'][r],22)+
        row.map((v,i)=>{
          const cx=x+dx*(i+.5);
          return (r===2?round(cx-59,269,118,50,'#8790c52b',10):'')+
            during(r===2?i+.91:0,6,tag(cx,128+r*83,String(v),i<bits/8?'purple':'gold',119,52));
        }).join('')).join('')+
      slide(round(-63,-31,126,231,'none',13,purple,3),[[0,256,128],[.91,256,128],[1.02,389,128],[1.91,389,128],[2.02,522,128],[2.91,522,128],[3.02,655,128],[4,655,128]])+
      rail(369,[[0,'Address AND mask','gray'],[4,network.join('.')+'/'+bits,'green']]);
    return record(['/24','/16'],['Byte 1','Byte 2','Byte 3','Byte 4','Combine','Prefix'],[
      ...m.map((v,i)=>ip[i]+' AND '+v+' = '+network[i]+'. '+(v?'Keep these eight bits.':'Clear all host bits.')),
      'Join the four resulting bytes to get the network.','The address belongs to '+network.join('.')+'/'+bits+'.'
    ],art);
  }
  function crc(b){
    const frame=new Uint8Array(60);
    frame.set([2,0,0,0,0,1,2,0,0,0,0,2,0x88,0xb5,0xca]);
    function checksum(){
      let crc=0xffffffff;
      for(const byte of frame){
        crc^=byte;
        for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
      }
      return ((~crc)>>>0).toString(16).padStart(8,'0').toUpperCase();
    }
    const sent=checksum();
    if(b)frame[14]^=16;
    const received=checksum(),bad=sent!==received;
    const art=guide(35,'Ethernet frame check','One byte shown   ·   FCS covers header, data and padding')+
      strip(45,139,670,[...'11001010'].map(x=>[x,'purple']))+
      each(8,i=>{
        const x=87+83.75*i,t=.84+i*.28;
        return slide(unit('','blue',31),[[t,x,172],[t+.44,x,222]])+
          during(t+.44,6,tag(x,257,frame[14].toString(2)[i],i===3&&bad?no:yes,77,56));
      })+field(166,331,'Sent FCS',[[0,sent]])+
      field(578,331,'Recalculated',[[0,'—'],[3.7,received,bad?red:green]])+
      during(4,6,tag(380,365,bad?'≠':'=',bad?no:yes));
    return record(['Intact','Flip bit 4'],['Compute','Read','Bit 4','Recheck','Compare','Verdict'],[
      'Append the frame check sequence before sending.','Inspect the received payload byte.',
      b?'Bit 4 changes from zero to one.':'Every bit in this byte stays the same.',
      'The receiver calculates a fresh CRC.','Compare it with the FCS sent with the frame.',
      bad?'FCS mismatch   →   discard this frame.':'FCS matches   →   accept this frame.'
    ],art);
  }
  function routing(n,b){
    const policy=n===34,manage=n===36;
    const titles={22:'One prefix, several destinations',29:'Rebuild a path after failure',30:'Add a neighbor’s distance',32:'OSPF   ·   update the shared map',34:'One policy, two switch rules',36:'Compare interface counters'};
    const opts={22:['Installed','Link failed'],29:['Failed','Restored'],30:['Neighbor 4','Neighbor 9'],32:['Cost 3','Cost 9'],34:['Permit web','Isolate guest'],36:['Overloaded','After fix']};
    const down=n===29?!b:n===22&&b;
    const weight=n===30?(b?9:4):n===32&&b?9:3;
    const via=!down&&weight+2<8;
    const hot=via?teal:coral;
    const upper=policy||manage;
    const desc=policy?'Guest policy':manage?'Monitor':'Router B';
    const art=label(380,32,titles[n],28)+
      trace('M168 222L317 135',1.2,upper?5.5:3.4,purple)+trace('M441 135L591 222',1.85,upper?5.5:3.4,down?coral:purple)+
      (upper?'':trace('M168 244H591',3.4,6,via?'#94a7bd':teal)+
        during(3.4,6,line('M168 222L317 135M441 135L591 222',hot,5,via?'none':'6 8')))+
      device(upper?'server':'router',380,144,108,desc)+
      device(upper?'switch':'router',117,259,120,manage?'Port 3 at 0 s':policy?'Switch 1':'Router A')+
      device(upper?'switch':'router',643,259,120,manage?'Port 3 at 10 s':policy?'Switch 2':'Router C')+
      tag(232,139,policy?'Rule 1':manage?'Before':'Cost 2','gray',106)+
      tag(529,139,policy?'Rule 2':manage?'After':down?'Down':'Cost '+weight,down?no:'gray',108)+
      (upper?slide(unit('','mint'),manage?[[1,153,230],[1.87,346,117]]:[[1,346,117],[1.87,153,230]])+
        slide(unit('','mint'),manage?[[2,601,230],[2.87,414,117]]:[[2,414,117],[2.87,601,230]]):
        slide(unit('IP','mint'),via?[[4.2,147,223],[4.98,380,119],[5.74,617,223]]:[[4.2,147,244],[5.67,617,244]]))+
      (upper?field(296,244,policy?'Guest VLAN':'Before',[[0,'—'],[1.8,policy?b?'Drop':'Port 3':'120'] ],148)+
        field(468,244,policy?'Guest VLAN':'After',[[0,'—'],[2.8,policy?b?'Drop':'Port 4':b?'123':'168']],148):
      tag(380,281,'Direct   ·   8','gray',158))+
      rail(366,policy?[[0,'Controller reads policy','purple'],[3,b?'Both switches block guests':'Switch 1 → port 3   ·   Switch 2 → port 4',b?no:yes]]:
        manage?[[0,'10 seconds between readings','gray'],[3,b?'123 − 120 = 3 new drops':'168 − 120 = 48 new drops',b?yes:no]]:
        [[0,n===22?'10.1.2.0/24   →   B':n===29&&b?'Current route   A → C':n===30?'Compare both routes':'Current route   A → B → C','gray'],[1.74,down?'Via B   ×':'Via B   ·   2 + '+weight+' = '+(2+weight),down?no:'purple'],[3.45,via?'Next hop B   ·   cost '+(2+weight):'Next hop C   ·   cost 8',yes]]);
    const notes={
      22:['The destination 10.1.2.7 matches the installed /24.','Use B as the next hop for this prefix.',b?'B loses its connection to C.':'The route is still valid.',b?'Control software installs the direct route.':'No route calculation is needed for every arrival.','10.1.2.8 matches the same /24.','The next packet uses '+(via?'B.':'the updated next hop C.')],
      29:[b?'A currently uses the direct link to C.':'A originally reaches C through B.',down?'The B–C link fails.':'The B–C link comes back.',down?'Remove the broken edge from the map.':'B advertises its restored connection.','Recompute the lowest available path cost.','Forward using the new next hop.',via?'The restored path costs 5.':'Only the direct route remains.'],
      30:['A knows its local cost to B is 2.','B reports a distance of '+weight+' to C.','Add the local cost and the reported distance.','Compare the sum with the direct cost of 8.','Select the smaller estimate.',via?'Use B with an estimated total of 6.':'Use C directly. 8 beats 11.'],
      32:['The old path via B costs 5.','B reports the current B–C link cost.','Flood the updated information.','Each router computes its own shortest paths.','A updates its forwarding entry if needed.',via?'Cost 5 still beats the direct route.':'The direct route now beats cost 11.'],
      34:['An application asks for a policy change.','The controller creates a rule for switch 1.','It creates the corresponding rule for switch 2.','Install both rules.','The switches handle traffic locally.',b?'Both switches enforce guest isolation.':'Different output ports implement one policy.'],
      36:['Read the cumulative drop counter.','Record 120 drops on the monitored interface.','Sample that same interface 10 seconds later.','Subtract the earlier value.','A rising count calls for investigation.',b?'3 drops in 10 s is 0.3 drops per second.':'48 drops in 10 s is 4.8 drops per second.']
    };
    return record(opts[n],upper?['Start','First','Second','Compare','Apply','Check']:['Route','Learn','Update','Compare','Install','Forward'],notes[n],art);
  }
  function radio(n,b){
    const mobile=n===50,noise=n===46,still=n===45;
    const dist=mobile&&b||noise&&b;
    const steps=Array.from({length:6},(_,i)=>{
      const x=dist?205+i*71:237;
      const a=-45-(dist?i*10:0)-(still&&b&&i>=2?35:0);
      const z=-94+(dist?i*10:0);
      return [i,x,a,z];
    });
    const art=label(380,31,mobile?'Handover during a call':noise?'Signal quality and symbol rate':'Can a stationary signal change?',27)+
      picture('tower',92,162,139)+(mobile?picture('tower',668,162,139):'')+
      line('M76 254H677','#8899bb',3,'4 7')+
      (still&&b?slide(solid(-10,0,21,12,136,'gray'),[[1,155,-40],[2.03,155,97],[6,155,97]]):'')+
      events(steps,(x,a,z)=>line((mobile&&z>a?'M650 108':'M114 108')+'L'+x+' 210',a<-74&&!(mobile&&z>a)?coral:teal,4,'6 6')+
        tag(140,296,'A   '+a+' dBm','purple',191)+
        (mobile?tag(620,296,'B   '+z+' dBm','green',191):tag(567,296,a<-74?'Low margin':'Good margin',a<-74?no:yes,222))+
        tag(380,365,mobile?(z>a?'Attached to B':'Attached to A'):noise?(a<-74?'2 levels   ·   1 bit per symbol':'4 levels   ·   2 bits per symbol'):'Laptop position   ·   fixed','dark',416))+
      slide(picture(still?'laptop':'phone',0,0,112),steps.map(([t,x])=>[t,x,200]),0,6)+
      (noise?events(steps,(_,a)=>each(a<-74?2:4,i=>dot(402+i*(a<-74?184:61),101,a<-74?41:14,'#a38cff5a')+dot(402+i*(a<-74?184:61),101,6,purple))):'');
    return record(mobile?['Stay with A','Move to B']:noise?['Near','Far']:['Clear path','Obstacle'],['Start','Observe','Measure','Compare','Adapt','Result'],[
      'Start with a strong signal from A.',dist?'The device moves farther from A.':'The device keeps the same position.',
      still&&b?'An obstacle attenuates the signal.':'Measure the received signal again.',
      mobile?'Compare candidates. Less negative dBm is stronger.':'Weaker signals are harder to distinguish from noise.',
      mobile&&b?'B is stronger. Prepare a handover.':noise&&b?'Use fewer, more widely separated signal levels.':'The receiver tracks the current conditions.',
      mobile?b?'Move the call to B in this simplified example.':'Stay attached to A.':noise?b?'Two levels carry one bit per symbol here.':'Four levels encode two bits per symbol.':b?'The obstacle cuts received power by 35 dB.':'With a clear path, the reading stays at −45 dBm.'
    ],art);
  }
  function airtime(n,b){
    const collide=n===39,sleep=n===51;
    const cells=collide?[['Wait','TX',b?'Done':'×',b?'Idle':'Wait',b?'Idle':'Wait',b?'Idle':'Hold'],b?['Wait','Hold','Wait','TX','Done','Idle']:['Wait','TX','×','Wait','Wait','TX']]:
      sleep?[['Read','Sleep','Sleep','Sleep','Sleep','Sleep'],Array(6).fill('Audio')]:
      [Array.from({length:6},(_,i)=>i<(b?4:3)?'A':'B'),Array.from({length:6},(_,i)=>i<(b?4:3)?'4 bits':'2 bits')];
    const art=guide(33,collide?'Who gets the radio channel?':sleep?'Radio wake time':'Six resource blocks',
      collide?'When the channel is busy, freeze the countdown.':sleep?'Compare activity over the same interval.':'A carries four bits per block. B carries two.')+
      cells.map((arr,r)=>{
        const y=160+106*r;
        return picture(sleep?r?'phone':'sensor':collide?'phone':r?'phone':'tower',80,y,98)+
          each(6,i=>{
            const s=arr[i],c=s==='×'?no:s==='Sleep'||s==='Idle'?'gray':s==='B'||s==='2 bits'||s==='Done'?yes:r?'gold':'purple';
            return (sleep&&r===+b?round(145+i*97,y-30,92,60,'none',10,purple,3):'')+round(145+i*97,y-30,92,60,'#a3acce33',10)+
              during(i+.05,6,tag(191+i*97,y,s,c,92,60));
          });
      }).join('')+
      cursor(93,Array.from({length:6},(_,i)=>[i+.35,191+i*97]))+
      events(Array.from({length:6},(_,i)=>[i+.08,i+1]),t=>tag(380,363,collide?(b?['Sense idle','A transmits','B resumes','B transmits','Both delivered','No collision'][t-1]:['Sense idle','Both start','Collision','Choose backoff','Wait','Retry'][t-1]):
        sleep?(b?'Headset   '+t+(t===1?' active slot':' active slots'):'Sensor   1 active slot'):'A   '+Math.min(b?4:3,t)*4+' bits     ·     B   '+Math.max(0,t-(b?4:3))*2+' bits','dark',424));
    return record(collide?['Same slot','Staggered']:sleep?['Sensor','Headset']:['Equal time','More for A'],['Slot 1','Slot 2','Slot 3','Slot 4','Slot 5','Slot 6'],
      collide?['Both stations sense an idle channel.',b?'A starts first. B freezes its timer.':'Both counters reach zero together.',b?'B resumes after A finishes.':'The simultaneous frames interfere.',b?'B sends in a later slot.':'A missing ACK triggers another backoff.',b?'Both transmissions have finished.':'Wait for the chosen interval.',b?'Both succeed in separate turns.':'B retries. Contention can still happen.']:
      sleep?['The sensor wakes to take one reading.','The reading is complete. The sensor sleeps.','Live audio needs frequent radio access.','Sleep saves energy but delays incoming work.','Count active slots for each device.',b?'The headset uses all six slots for audio.':'The sensor sleeps for five of the six slots.']:
      ['Allocate the first block to A.','Each scheduled block adds useful bits.','A now has 12 bits.',b?'Give one additional block to A.':'B receives its first block.','B carries two bits per block.',b?'A has 16 bits. B has 4.':'Equal time gives A 12 bits and B 6.'],art);
  }
  // Visible endpoints and a moving observation point show the actual coverage of a control.
  function coverage(n,b){
    const [opts,nodes,span,extra,focus]={
      6:[['On the wire','On laptop'],['Browser','Access point','Provider','Website'],[0,3,'HTTPS'],null,b?0:1],
      56:[['Mail TLS','Encrypted mail'],['Author','Mail server','Mailbox','Reader'],[0,1,'Transport TLS'],b?[0,3,'Content encryption']:null,2],
      58:[['Tunnel','Add HTTPS'],['Host','Gateway','Gateway','Site'],[1,2,'IPsec tunnel'],b?[0,3,'HTTPS']:null,2],
      59:[['Wi-Fi only','Add HTTPS'],['Phone','Access point','Provider','Website'],[0,1,'Wi-Fi'],b?[0,3,'HTTPS']:null,1]
    }[n];
    const x=i=>92+i*192;
    const bar=([a,z,name],y,t,c)=>group(x(a),y,round(-25,0,50+x(z)-x(a),40,c,11)+
      label((x(z)-x(a))/2,20,name,21,'white',x(z)-x(a)+38)+line('M0 0v-14M'+(x(z)-x(a))+' 0v-14',c,4)+
      slide(dot(0,0,5,'white'),[[t,0,5],[t+1,x(z)-x(a),5]]));
    const covered=!!extra||n===6&&!b;
    const art=label(380,33,'Who can read the content?',28)+line('M92 120H668','#8793b7',3,'5 6')+
      nodes.map((name,i)=>picture(({Browser:'laptop',Host:'desktop',Phone:'phone',Author:'laptop',Provider:'globe',Gateway:'router','Access point':'router',Reader:'phone',Mailbox:'envelope'})[name]||'server',x(i),125,129)+
        label(x(i),195,name,20,ink,173)).join('')+
      bar(span,230,.3,purple)+(extra?during(1.5,6,bar(extra,290,1.55,teal)):'')+
      slide(round(-83,0,166,155,'none',18,'#9281ea',3),[[0,x(0),60],[1.5,x(span[0]),60],[2.75,x(span[1]),60],[3.65,x(focus),60],[6,x(focus),60]])+
      rail(370,[[0,'Follow the protected span','gray'],[3.6,nodes[focus]+'   ·   '+(covered?'encrypted content':'readable content'),covered?yes:'gold']]);
    return record(opts,['Compose','Protect','Boundary','Inspect','Observe','Result'],[
      'Start with the original message at the sender.',span[2]+' starts at the '+nodes[span[0]]+'.',
      extra?'A second layer extends across both endpoints.':span[2]+' ends at the '+nodes[span[1]]+'.',
      'Check the view at the '+nodes[focus]+'.',
      covered?'The content is still protected at this point.':n===6?'The browser needs the original content.':'No other protection is shown at this point.',
      n===6?(b?'The laptop can see data before encryption.':'HTTPS protects the content on the path.'):covered?n===56?'The mail server stores an encrypted message.':n===58?'HTTPS still protects the content past the gateway.':'HTTPS protects the content past the access point.':n===56?'The mail server can read the delivered message.':n===58?'The gateway decrypts the tunnel traffic.':'The access point decrypts the Wi-Fi frame.'
    ],art);
  }
  function gates(n,b){
    const [opts,title,kind,checks,values,pass,result]={
      44:[['DNS fails','DNS works'],'Open a website','laptop',['Wi-Fi','Address','DNS','HTTPS'],['Joined','Lease OK',b?'Resolved':'No reply',b?'Page loads':'Blocked'],b?4:2,b?'DNS supplies the address. HTTPS can now start.':'Fix DNS first. The radio link is working.'],
      49:[['Authorized','Denied'],'Start a cellular data session','tower',['Subscriber','Session','UPF rule','Video'],[b?'Denied':'Valid',b?'None':'Created',b?'Missing':'Installed',b?'Blocked':'Flowing'],b?0:4,b?'No session means no forwarding rule.':'The user plane now carries the video.'],
      52:[['Student','Teacher'],'Who can open the answer key?','lock',['Login','Account','Permission','File'],['Valid',b?'Teacher':'Student',b?'Granted':'Denied',b?'Open':'Closed'],b?4:2,b?'The teacher can read the file.':'A valid login alone cannot grant permission.'],
      53:[['Verify','Sign'],'Use the server’s public key','lock',['Key','Operation','Key type','Outcome'],['Public',b?'Sign':'Verify',b?'Wrong type':'Suitable',b?'Blocked':'Verified'],b?2:4,b?'Only the matching private key can sign.':'A trusted public key can verify a valid signature.'],
      54:[['Digest only','Trusted key'],'Verify a downloaded file','server',['Download','Digest','Evidence','Origin'],['Saved','Matches',b?'Signature':'Same site',b?'Verified':'Unproven'],b?4:2,b?'A trusted key verifies the publisher’s signature.':'A matching digest alone cannot prove origin.']
    }[n];
    const art=label(380,39,title,28)+device(kind,154,250,201,n===44?'Browser':n===49?'Radio access':n===54?'Download':n===53?'Public key':'Access check')+
      line('M323 109V326','#a1aecb',5)+each(4,i=>{
        const y=109+72*i;
        return during(i+.13,6,dot(323,y,18,i<pass?teal:i===pass?coral:'#8e99b0')+label(323,y,i<pass?'✓':i===pass?'×':'–',21,'white'))+
          label(445,y,checks[i],21,ink,154)+badge(617,y,[[0,'…','gray'],[i+.25,values[i],i<pass?yes:i===pass?no:'gray']],172);
      })+slide(dot(323,0,10,purple),[[0,0,109],...Array.from({length:Math.max(pass,1)},(_,i)=>[.96+i,0,109+Math.min(i+1,pass,3)*72])])+
      during(4,6,tag(380,380,pass===4?'Checks passed':checks[pass]+' needs attention',pass===4?yes:no,386));
    return record(opts,[...checks,'Evaluate','Result'],[...checks.map((s,i)=>i>pass?'This step cannot run until the earlier check passes.':s+'   →   '+values[i]+'.'),pass===4?'All required checks pass here.':'The first unmet condition determines the result.',result],art);
  }
  const examples=new Map();
  const add=(ids,draw)=>ids.forEach(id=>examples.set(id,draw));
  add([2,4],capacity);
  add([3],(_,b)=>turns(b));
  add([5,37],encapsulation);
  add([6,56,58,59],coverage);
  add([7,15,26,27,33,40,42,60],lookup);
  add([8,10,28],streams);
  add([9,12],cache);
  add([16,19,55],conversation);
  add([35],traceroute);
  add([13],(_,b)=>streaming(b));
  add([14,18],bytes);
  add([20,21],windows);
  add([22,29,30,32,34,36],routing);
  add([25],(_,b)=>mask(b));
  add([38],(_,b)=>crc(b));
  add([39,48,51],airtime);
  add([44,49,52,53,54],gates);
  add([45,46,50],radio);
  return {home,example:(n,b)=>examples.get(n)?.(n,b)};
}
