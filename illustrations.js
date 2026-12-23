// Each model shares the six-beat player. All visible state derives from its clock,
// so scrubbing back through a loss also restores the original receiver state.
function createIllustrations(kit,tools){
  'use strict';
  const {each,group,line,round,dot,shape,label,inspect,during,changes,slide,record,navy,ink,muted,purple,teal,coral}=kit;
  const {violet,green,red,events,tag,picture,rail,snapshot,enlarged,badge}=tools;
  const border='#adb9d2';
  const panel=(x,y,w,h)=>round(x,y+4,w,h,'#35457b1c',15)+round(x,y,w,h,'url(#shell)',15,border,1.6);
  const mark=(x,y,ok)=>dot(x,y,15,ok?teal:coral)+label(x,y,ok?'✓':'×',22,'white');
  const arrow=(x,y,to,c)=>line('M'+x+' '+y+'H'+to,c,4)+shape('M'+to+' '+y+'l'+(to>x?'-13':'13')+' -9v18Z',c);
  const pulse=(path,c=purple)=>slide(dot(0,0,10,'white')+dot(0,0,7,c),path);
  const connector=(x,y,c)=>line('M'+x+' '+y+'v20',c,3)+shape('M'+x+' '+(y+26)+'l-8 -10h16Z',c);
  const textBlock=(x,y)=>group(x,y,label(0,11,'Campus news',22,navy,146,'start')+
    each(3,i=>round(0,34+i*15,[141,117,86][i],6,i?'#a0aec8':'#7786af',3)));
  const chrome=(x,y,w)=>group(x,y,panel(0,0,w,126)+round(1,1,w-2,27,'#dde5f6',13)+
    each(3,i=>dot(19+i*14,14,4,['#ed7386','#ecae38','#34bb96'][i]))+round(66,8,w-84,12,'#f9fcff',6));

  function quic(repair){
    // A and B are independent resources with no application-level dependency.
    const browser=(x,multi)=>{
      const textAt=multi?3.24:repair?4.8:6;
      const title=multi?'QUIC · separate streams':'TCP · one byte stream';
      const contents=chrome(0,0,332)+round(14,39,120,75,'#e1e6f3',4)+
        during(0,repair?4.8:6,label(74,76,'No photo A',19,'#586989',110))+
        (repair?during(4.8,6,group(14,39,snapshot())):'')+
        during(0,textAt,label(234,76,'Text B waits',19,'#586989',164))+
        (textAt<6?during(textAt,6,textBlock(154,39)):'');
      return inspect(title,multi?'Stream B is complete. The missing byte range in stream A only delays the photo.':'TCP delivers bytes in order. Text after the gap stays in the receive buffer.',
        group(x,0,label(166,35,title,24,ink,335)+
          each(4,i=>{
            const at=[.25,1.18,2.08,2.55][i],lost=i===1,xx=46+78*i;
            return round(xx-35,69,70,46,'#a5b1ce21',10,border)+
              during(at,lost&&repair?4.54:6,tag(xx,92,['A1','A2 ×','B1','B2'][i],lost?'red':i<2?'purple':'green',70,46))+
              (lost&&repair?during(4.54,6,tag(xx,92,'A2','purple',70,46)):'');
          })+
          (multi?line('M10 121v6h150v-6M172 121v6h150v-6',border,3):line('M10 121v6h312v-6',border,3))+
          during(1.18,repair?4.54:6,line('M163 59v67',multi?border:coral,4,multi?'4 5':'none'))+
          (multi?connector(87,133,border)+during(2.9,6,connector(250,133,teal)):
            changes([[0,connector(166,133,border)],[1.18,mark(166,148,false)],...(repair?[[4.54,connector(166,133,teal)]]:[])]))+
          (multi?pulse([[2.9,250,133],[3.24,250,159]],teal):pulse([[.12,28,56],[.98,126,56]]))+
          group(0,166,contents)+
          badge(166,319,[[0,'Receiving…','gray'],[1.18,'A2 missing','red'],[3.24,multi?'Text B appears':'B waits behind A2',multi?'green':'gold'],
            ...(repair?[[4.8,'Page complete','green']]:[])],308)));
    };
    const art=browser(29,false)+browser(399,true)+rail(373,[[0,'A = photo     ·     B = page text','purple'],
      [1.18,'A2 is lost on both connections','red'],[2.55,'Both receivers have all the text','gray'],
      [3.55,'Which browser can display it?','purple'],...(repair?[[4.54,'A2 retransmitted → both pages complete','green']]:[[4.55,'Only stream A still waits in QUIC','green']])]);
    return record(['Lose A2','Recover A2'],['Photo','Loss','Text','Order','Gap','Browser'],[
      'The photo starts before the page text.','The second part of the photo goes missing.',
      'Both receivers buffer the complete text.','TCP holds B behind the missing photo bytes.',
      repair?'A retransmission fills the gap in the photo.':'QUIC can deliver the complete stream B.',
      repair?'Both browsers can now show the whole page.':'Only QUIC can display the text in this example.'
    ],art);
  }

  function bytes(inOrder){
    const late=!inOrder;
    const gap=late?4.17:1.5;
    const art=label(380,29,'TCP counts bytes, starting here at 1000',26,ink,703)+
      label(100,88,'Byte no.',20,muted,138)+label(100,151,'Buffer',21,ink)+
      label(100,250,'App reads',21,ink,144)+each(5,i=>{
        const x=231+109*i,t=i<2?.27:i<4?gap:2.29,read=late&&i>=2?4.6:t+.34;
        const tile=tag(0,0,'HELLO'[i],i<2?'purple':i<4?'green':'dark',85,54);
        return label(x,88,String(1000+i),21,ink)+round(x-43,124,86,54,'#a8bad32b',10,border)+
          (late&&i>=2&&i<4?during(1.08,gap,tag(x,151,'?', 'red',85,54)):'')+
          during(t,6,group(x,151,tile))+line('M'+x+' 180v39',border,2,'4 4')+
          slide(tile,[[read-.28,x,151],[read,x,250],[6,x,250]]);
      })+
      events([[0,0],[.27,2],...(late?[[4.17,5]]:[[1.5,4],[2.29,5]])],i=>
        (i<5?shape('M'+(231+109*i)+' 117l-10 -13h20Z',purple):'')+
        tag(380,311,'Next byte needed   →   ACK '+(1000+i),i===5?'green':'purple',414))+
      rail(369,[[0,'H and E fill positions 1000 and 1001','gray'],[1.08,late?'Two bytes missing':'Both L bytes arrive next',late?'red':'green'],
        [2.29,late?'O waits behind the gap':'O completes the word',late?'gold':'green'],
        [4.17,late?'The gap closes → release LLO':'All five bytes arrived in order','green']]);
    return record(['Out of order','In order'],['HE','LL','O','ACK','Release','Read'],[
      'H and E occupy positions 1000 and 1001.',late?'Bytes 1002 and 1003 are still missing.':'Both L bytes follow E.',
      late?'O arrives early at position 1004.':'O arrives at position 1004.',late?'ACK 1002 still asks for the first missing byte.':'ACK 1005 covers all five bytes.',
      late?'The two L bytes fill the hole before O.':'All five bytes are available in order.',
      late?'One ACK now covers both L bytes and O.':'The app reads HELLO in sequence.'
    ],art);
  }

  function handshake(lost){
    const endpoint=(x,client)=>picture(client?'laptop':'server',x,84,119)+label(x,155,client?'Client':'Server',24)+
      line('M'+x+' 179v104',border,4)+badge(x,313,client?[[0,'Closed','gray'],[.42,'SYN sent','purple'],[2.78,'Established','green']]:
        [[0,'Listening','gray'],[1.33,'SYN received','purple'],...(lost?[]:[[4.46,'Established','green']])],176);
    const signal=(i,from,to,start,end,signal,c)=>{
      const y=71+i*105;
      return during(start,6,label(380,y-27,signal,23,ink,375)+arrow(from,y,to+(to>from?-19:19),c))+
        pulse([[start,from,y],[end,to+(to>from?-19:19),y]],c)+during(end,6,mark(to,y,!(lost&&i===2)));
    };
    const art=endpoint(115,true)+endpoint(645,false)+
      signal(0,205,555,.42,1.33,'SYN   ·   Seq 10',purple)+
      signal(1,612,148,1.64,2.78,'SYN + ACK   ·   Seq 50, ACK 11',teal)+
      signal(2,115,lost?460:645,3.22,lost?3.96:4.46,'ACK   ·   Seq 11, ACK 51',lost?coral:purple)+
      (lost?during(3.96,6,line('M478 281H633',border,3,'6 7')):'')+
      rail(372,[[0,'Each SYN uses one sequence number','gray'],[1.33,'Client SYN 10 → server expects 11','purple'],
        [2.78,'Server SYN 50 → client expects 51','green'],[3.96,lost?'Final ACK lost → server still waits':'The ACK confirms the server’s SYN',lost?'red':'purple'],
        [4.92,lost?'On timeout the server retries SYN + ACK':'Both sides agree on the next bytes',lost?'gold':'green']]);
    return record(['ACK arrives','ACK lost'],['SYN','Receive','SYN-ACK','ACK','Server','Outcome'],[
      'The client chooses sequence number 10.','The server expects 11 and chooses 50.',
      'ACK 11 confirms the client’s SYN.','The client sends ACK 51 for the server’s SYN.',
      lost?'The last ACK never reaches the server.':'The server receives ACK 51.',
      lost?'The server can retry its SYN + ACK on timeout.':'Both endpoints have entered ESTABLISHED.'
    ],art);
  }

  function nat(b){
    const i=+b,port='4000'+(i+1),ip='10.0.0.'+(i+7),y=138+131*i;
    const art=label(380,30,'One public IP, two private devices',27)+
      label(106,83,'Reply to',22,muted)+picture('server',106,160,129)+
      label(106,237,'192.0.2.1',24)+tag(106,283,':'+port,'purple',138,41)+
      line('M177 283H201V'+y+'H217',border,3,'5 5')+label(360,83,'NAT mappings',22,muted)+
      panel(217,110,286,189)+
      each(2,j=>{
        const yy=138+131*j,selected=i===j;
        const path='M503 '+yy+'H586';
        return line(path,border,3,'5 5')+
          (selected?during(2.16,6,round(222,yy-25,276,50,'#def7ed',10,teal,2))+
            during(3.5,6,arrow(504,yy,584,teal))+pulse([[3.53,508,yy],[4.29,582,yy]],teal):'')+
          label(360,yy,'4000'+(j+1)+' → 10.0.0.'+(7+j)+':5100',22,navy,261)+
          picture(j?'phone':'laptop',656,yy-4,113)+label(656,yy+59,'10.0.0.'+(7+j),20,ink,146)+
          (selected?during(4.29,6,mark(707,yy-30,true)):'');
      })+picture('router',360,204,106)+
      slide(shape('M0 0l-12 -10v20Z',purple),[[.55,191,283],[1.45,191,y],[2.16,220,y],[6,220,y]])+
      rail(374,[[0,'Public destination   192.0.2.1:'+port,'purple'],[1.36,'Find public port '+port+' in the table','purple'],
        [2.16,'Match   '+port+' → '+ip+':5100','green'],[3.46,'Rewrite destination   →   '+ip+':5100','green'],
        [4.29,'Delivered to '+(b?'phone':'laptop')+' at '+ip+':5100','green']]);
    return record(['Port 40001','Port 40002'],['Reply','Lookup','Match','Rewrite','Forward','Deliver'],[
      'The reply arrives at 192.0.2.1:'+port+'.','Look up the public port for this reply.',
      'Port '+port+' maps to '+ip+':5100.','Replace the public destination IP and port.',
      'The router forwards the rewritten packet.','Deliver to '+(b?'the phone':'the laptop')+' at '+ip+':5100.'
    ],art);
  }

  function vlan(b){
    const id=b?'20':'10',tint=b?purple:teal,mode=b?'purple':'green';
    const art=label(380,29,'One switch, two broadcast domains',27)+
      label(108,113,'Trunk link',22,muted)+tag(108,168,'VLAN '+id,mode,152,45)+
      tag(108,213,'Broadcast','dark',152,44)+arrow(184,191,269,tint)+
      pulse([[.26,188,191],[1.25,269,191]],tint)+
      panel(268,63,140,257)+picture('switch',338,155,126)+label(338,222,'Switch',22,navy)+
      during(1.25,6,tag(338,267,'Tag '+id,mode,110))+
      each(3,i=>{
        const y=94+i*96,member=i===1?'20':'10',ok=id===member;
        const c=ok?tint:border;
        return line('M407 '+y+'H635',border,4,'6 6')+
          during(2.2,6,(ok?arrow(407,y,634,c):line('M407 '+y+'h38',coral,4))+mark(444,y,ok))+
          tag(408,y,'ABC'[i],'dark',39,40)+
          tag(542,y-27,'VLAN '+member,member==='10'?'green':'purple',130,35)+
          (ok?pulse([[3.06,467,y],[4.25,632,y]],tint)+during(4.25,6,tag(684,y+35,'Copy',mode,80,30)):'')+
          picture(['desktop','laptop','desktop'][i],682,y-12,91);
      })+
      rail(373,[[0,'The trunk carries broadcasts for both VLANs','gray'],[1.25,'Read the tag   →   VLAN '+id,mode],
        [2.2,'Check each access port’s VLAN','gray'],[3.06,b?'A and C blocked   ·   forward on B':'B blocked   ·   forward on A and C',mode],
        [4.25,b?'VLAN 20 → one copy on B':'VLAN 10 → copies on A and C',mode]]);
    return record(['VLAN 10','VLAN 20'],['Trunk','Tag','Ports','Flood','Copies','Scope'],[
      'A tagged broadcast arrives on the trunk.','The switch reads VLAN ID '+id+'.',
      'Compare the tag with each port’s membership.',b?'Exclude A and C. Both belong to VLAN 10.':'Exclude B. It belongs to VLAN 20.',
      'The switch sends untagged copies on access ports.',b?'Only B receives the VLAN 20 broadcast.':'A and C receive the VLAN 10 broadcast.'
    ],art);
  }

  function arp(local){
    const ip=local?'192.168.1.8':'203.0.113.7',hop=local?ip:'192.168.1.1',mac=local?'B':'G';
    const art=label(380,29,'IP destination   '+ip,27)+
      picture('laptop',92,132,124)+label(92,206,'Sender',22)+label(92,238,'192.168.1.4/24',19,muted,172)+
      line('M151 138H287V92H527M287 138V218H527',border,4)+
      during(1,2.85,line('M151 138H287V92H527M287 138V218H527',purple,4))+
      pulse([[1,151,138],[1.54,287,138]])+
      each(2,i=>{
        const y=i?218:92,addr=i?'192.168.1.8':'192.168.1.1',match=hop===addr;
        return pulse([[1.54,287,138],[1.79,287,y],[2.37,519,y]])+
          picture(i?'desktop':'router',570,y,94)+label(678,y-15,i?'Peer B':'Gateway G',21,ink,145)+label(678,y+15,addr,19,muted,146)+
          during(2.37,6,mark(515,y,match))+
          (match?during(2.82,4.6,line('M497 '+y+'H287V138H151',teal,4)+arrow(234,138,151,teal))+
            pulse([[2.86,497,y],[3.36,287,y],[3.61,287,138],[3.89,151,138]],teal)+
            during(4.6,6,line('M151 138H287V'+y+'H493',purple,4)+arrow(371,y,493,purple)):'');
      })+
      badge(395,154,[[0,local?'Same subnet':'Off subnet','gray'],[1,'Who has '+hop+'?','purple'],[2.84,'Reply   →   MAC '+mac,'green'],[4.6,'Send frame to '+mac,'purple']],248)+
      inspect('Ethernet frame','ARP asks for the next hop’s link address. The packet inside keeps its original IP destination.',
        round(46,269,668,70,navy,14)+events([[0,'?'],[3.89,mac]],s=>label(197,304,'Ethernet to MAC '+s,23,'white',279))+
        tag(520,304,'Inside   ·   IP to '+ip,'purple',360,52))+
      rail(372,[[0,local?'Local peer → resolve its own address':'Remote server → resolve the gateway','gray'],
        [1,'ARP broadcasts to the whole LAN','purple'],[2.85,'Only '+hop+' replies here','green'],
        [4.6,local?'MAC B and the IP both name the peer':'MAC G for this hop, IP for the server','green']]);
    return record(['Remote','Local'],['Subnet','Ask','Match','Reply','Frame','Send'],[
      local?'The destination is inside the sender’s /24.':'The remote IP is outside the sender’s /24.',
      'Broadcast an ARP request for '+hop+'.','Both devices hear it. Only one owns that IP.',
      'The owner replies with MAC '+mac+'.','Use MAC '+mac+' on the outgoing Ethernet frame.',
      local?'The frame goes directly to the LAN peer.':'The gateway receives a packet for the server.'
    ],art);
  }

  function journey(ok){
    const art=label(380,28,'Can the browser reach campus.example?',26,ink,713)+
      chrome(27,122,282)+label(168,86,'Your browser',23)+
      changes([[0,label(168,186,'campus.example',24,navy,251)+label(168,219,'Needs an IP address',19,'#5c6683')],
        [3.28,ok?label(168,195,'192.0.2.80',25,navy):label(168,190,'DNS timeout',24,'#a82243')+label(168,221,'No address',20,navy)],
        ...(ok?[[5.14,enlarged(36,166,.89,snapshot())+enlarged(154,166,.9,textBlock(0,0))]]:[])])+
      tag(168,295,'Wi-Fi connected ✓','green',249,39)+
      picture('server',646,108,111)+label(645,171,'DNS resolver',22)+
      picture('server',646,260,111)+label(645,325,'Web server',22)+
      line('M309 160L360 102H571M309 206L365 256H571',border,3,'6 6')+
      during(.92,6,line('M309 160L360 102H571',purple,4)+arrow(361,102,570,purple)+label(454,76,'1   Find the IP',22,violet,234))+
      pulse([[.92,309,160],[1.13,360,102],[1.72,571,102]])+
      (ok?during(2,6,arrow(571,154,316,teal)+label(456,134,'192.0.2.80',21,green))+
        pulse([[2,571,154],[3.28,316,154]],teal)+
        during(3.7,6,line('M309 206L365 256H571',purple,4)+arrow(365,256,571,purple))+
        pulse([[3.7,309,206],[3.97,365,256],[4.34,571,256]])+
        during(4.43,6,line('M571 301H323L288 248',teal,4)+shape('M288 248l1 15 12 -8Z',teal)+label(447,283,'Page',19,green))+
        pulse([[4.43,571,301],[4.92,323,301],[5.14,288,248]],teal):
        during(2.67,6,mark(456,157,false)+label(456,128,'No reply',21,red)+mark(456,256,false)))+
      events([[0,'2   HTTPS',muted],[3.28,ok?'2   HTTPS':'2   Never starts',ok?violet:red]],(s,c)=>label(456,221,s,22,c,212))+
      rail(374,[[0,'Wi-Fi is up. No DNS answer is cached.','gray'],[.92,'Ask the resolver for an address','purple'],
        [2.67,ok?'DNS returns 192.0.2.80':'The DNS request times out',ok?'green':'red'],
        [3.7,ok?'Connect to 192.0.2.80':'Without the IP, HTTPS cannot start',ok?'purple':'gold'],
        [5.14,ok?'The browser displays the page':'Wi-Fi still works. Check DNS first.',ok?'green':'gold']]);
    return record(['DNS fails','DNS works'],['Wi-Fi','Query','DNS','Address','HTTPS','Page'],[
      'The laptop has Wi-Fi and an IP address.','The browser needs an IP for campus.example.',
      ok?'The resolver supplies 192.0.2.80.':'No answer arrives from the DNS resolver.',
      ok?'The browser now knows where to connect.':'There is no cached address to use.',
      ok?'The browser requests the page over HTTPS.':'The browser cannot start HTTPS to the site.',
      ok?'The server replies and the page appears.':'Fix DNS first. The radio link is working.'
    ],art);
  }

  function connections(b){
    const chosen=+b,port=51001+chosen;
    const art=label(380,30,'Two TCP clients on the same laptop',27)+
      picture('laptop',116,154,161)+label(116,249,'192.0.2.4',23)+
      picture('server',645,154,150)+label(645,249,'192.0.2.9',23)+
      tag(514,158,'443','dark',88,46)+
      each(2,i=>{
        const y=99+i*118,active=chosen===i;
        return line('M302 '+y+'H369L445 158',border,4,'5 6')+
          tag(250,y,String(51001+i),active?'purple':'gray',102,44)+
          label(249,y-36,'Client '+(i?'B':'A'),20,active?violet:muted)+
          (active?during(1.03,6,line('M302 '+y+'H369L456 158',purple,4)+arrow(445,158,470,purple))+
            pulse([[1.05,302,y],[1.68,369,y],[2.52,455,158]]):'');
      })+
      label(515,112,'Server port',20,muted,126)+
      label(382,271,'Selected connection',20,muted,293)+
      tag(227,311,'192.0.2.4:'+port,'purple',265,46)+arrow(371,311,403,purple)+tag(546,311,'192.0.2.9:443','dark',257,46)+
      rail(371,[[0,'Same client IP and same server','gray'],[1.03,'Client '+(b?'B':'A')+' uses source port '+port,'purple'],
        [2.52,'Both connect to TCP port 443','gray'],[3.43,'Match both IP addresses and both ports','purple'],[4.7,'Source port '+port+' selects socket '+(b?'B':'A'),'green']]);
    return record(['Client A','Client B'],['Clients','Source','Port 443','Pair','Match','Socket'],[
      'The two clients share one laptop IP address.','This client uses local port '+port+'.',
      'Both connect to 192.0.2.9 on TCP port 443.','The server checks both ends of the connection.',
      'Only the source port differs in this example.','Source port '+port+' identifies connection '+(b?'B.':'A.')
    ],art);
  }

  function dispatch(dns){
    const protocol=dns?'UDP':'TCP',port=dns?'51002':'51001',y=dns?264:115;
    const art=label(380,29,'Inside the laptop   ·   incoming reply',26)+
      panel(21,97,187,185)+label(114,126,'Protocol',20,'#586989')+tag(114,167,protocol,'purple',145)+
      label(114,211,'To port',20,'#586989')+tag(114,251,port,'dark',145)+
      arrow(208,190,256,purple)+pulse([[.49,209,190],[1.17,255,190]])+
      panel(256,64,252,252)+label(382,190,'OS socket table',22,navy)+
      each(2,i=>{
        const yy=i?264:115,ok=i===+dns;
        return tag(382,yy,i?'UDP  51002':'TCP  51001','gray',213,55)+
          (ok?during(1.17,6,tag(382,yy,i?'UDP  51002':'TCP  51001','purple',213,55))+
            during(2.33,6,tag(382,yy,i?'UDP  51002':'TCP  51001','green',213,55)):'')+
          line('M508 '+yy+'H562',border,4,'6 6')+
          (ok?during(3.27,6,arrow(508,yy,563,teal)):'');
      })+pulse([[3.27,508,y],[4.02,560,y]],teal)+
      enlarged(567,64,.72,chrome(0,0,219)+(dns?'':during(4.02,6,enlarged(42,35,1.08,snapshot()))))+
      label(646,175,'Browser',22)+picture('globe',645,251,106)+label(645,314,'Resolver',22)+
      during(4.02,6,mark(712,y-17,true))+
      rail(371,[[0,'Read the reply’s transport header','gray'],[1.17,'Choose '+protocol+' sockets','purple'],[2.33,'Match destination port '+port,'green'],
        [3.27,dns?'Deliver the DNS answer':'Match the remote TCP endpoint too','purple'],[4.02,dns?'Resolver receives the IP address':'Browser receives the image data','green']]);
    return record(['Web reply','DNS reply'],['Header','Protocol','Port','Socket','Read','Program'],[
      'The reply arrives at the laptop.','The IP header identifies '+protocol+'.',
      'The destination port is '+port+'.',dns?'The local UDP socket matches.':'TCP checks the remote address and port too.',
      'The matching socket passes data to its program.',dns?'The resolver receives the DNS answer.':'The browser receives the web reply.'
    ],art);
  }

  function playback(call){
    const wave=i=>each(15,j=>{
      const h=6+Math.round(33*Math.abs(Math.sin(i*4+j*.71)*Math.cos(.4*j+i)));
      return line('M'+(10*j-70)+' -'+h+'v'+(2*h),i===1?coral:teal,5);
    });
    const art=label(380,30,call?'Live audio   ·   20 ms per chunk':'File download   ·   every byte matters',26)+
      each(3,i=>{
        const x=168+i*212,t=.38+i;
        return label(x,79,call?20*i+'–'+20*(i+1)+' ms':'Part '+(1+i),22,muted)+
          round(x-(call?93:35),103,call?186:70,99,'#a0adda23',10,border)+
          (call?group(x,152,wave(i)):enlarged(x-25-50*i,106,1.24,snapshot(i)))+
          connector(x,207,i===1?coral:teal)+
          round(x-(call||i===1?93:35),240,call||i===1?186:70,92,'#a0adda19',10,border)+
          during(t,6,i===1?(call?line('M'+(x-72)+' 286h144',border,4):tag(x,286,'Missing','red',160,52)):
            call?group(x,286,wave(i)):enlarged(x-22-44*i,245,1.1,snapshot(i)))+
          (i===1?during(1.33,6,mark(x,221,false)):'');
      })+
      (call?slide(line('M0 -2v102',purple,3)+shape('M0 8l-9 -14h18Z',purple),[[2.95,75,237],[3.61,261,237],[4.37,475,237],[5.11,685,237]]):
        slide(round(-94,0,188,94,'none',10,purple,3),[[.12,168,239],[.85,168,239],[1.33,380,239],[6,380,239]]))+
      rail(372,[[0,'Sent above   ·   received below','gray'],[1.33,'The second piece is lost','red'],[2.38,'The third arrives on time','purple'],
        [3.08,call?'Playback follows the clock':'Two parts cannot complete this file','gray'],
        [3.77,call?'Play silence for the missing 20 ms':'Request another copy of part 2','gold'],
        [4.6,call?'Resume at 40 ms without waiting':'Wait for part 2 before opening the file',call?'green':'gold']]);
    return record(['File','Live call'],['Start','Loss','Arrival','Decision','Gap','Result'],[
      call?'Each chunk carries 20 ms of sound.':'Three pieces make one photo.',
      'The second piece never arrives.','The receiver still gets the third piece.',
      call?'Audio has a playback deadline.':'The download needs all three parts.',
      call?'This player inserts 20 ms of silence.':'Ask for the missing bytes again.',
      call?'The next sound can play on time.':'The file stays incomplete until recovery.'
    ],art);
  }

  function file(complete){
    const art=label(380,30,'What did the Wi-Fi ACK confirm?',27)+
      picture('laptop',98,135,135)+label(98,211,'Sender',22)+
      picture('router',384,135,125)+label(384,211,'Access point',22)+
      picture('server',662,135,124)+label(662,211,'Destination',22)+
      arrow(164,120,315,purple)+label(240,89,'Wi-Fi',21,muted)+
      during(1.05,6,arrow(310,165,166,teal)+label(236,193,'ACK',20,green))+
      arrow(448,120,594,purple)+label(522,89,'Next hop',21,muted)+
      each(3,i=>{
        const t=.3+i*.38,stop=!complete&&i===1;
        return pulse([[t,164,120],[t+.46,315,120]])+pulse([[t+.76,310,165],[t+1,166,165]],teal)+
          pulse([[2.11+i*.57,448,120],[2.6+i*.57,stop?520:594,120]])+
          enlarged(32,238,1.1,snapshot(i))+
          during(t+.46,6,enlarged(318,238,1.1,snapshot(i)))+
          (stop?during(3.17,6,mark(520,120,false)+mark(662,280,false)):
            during(2.6+i*.57,6,enlarged(596,238,1.1,snapshot(i))));
      })+
      during(1.55,6,tag(241,278,'3 of 3','green',104))+
      during(3.77,6,tag(521,278,complete?'3 of 3':'2 of 3',complete?'green':'red',103))+
      rail(372,[[0,'The sender splits one photo into three','gray'],[1.55,'All three passed the first hop','green'],
        [2.5,'Now check the next link','purple'],[3.17,complete?'Part 2 reaches the destination':'Part 2 is lost after the ACK',complete?'green':'red'],
        [4.38,complete?'Complete photo → verify the file':'Link success ≠ complete file',complete?'green':'gold']]);
    return record(['Part 2 lost','Complete'],['Send','ACK','Forward','Link','Check','File'],[
      'Send the photo over the Wi-Fi link.','The access point acknowledges each piece.',
      'Forward the pieces beyond the first hop.',complete?'All three arrive at the destination.':'Part 2 is lost on the next link.',
      complete?'The destination has all three pieces.':'The destination has only two pieces.',
      complete?'Now the destination can check the file.':'A link ACK cannot prove the file arrived.'
    ],art);
  }

  function delay(fast){
    const rate=fast?100:10,send=12/rate,total=5+send;
    // One distance scale and one clock for both rates. The separation between
    // the two ends of the packet is determined by serialization time.
    const ms=t=>.24+.81*t,x=158,dx=444;
    const end=(offset,c,dy)=>{
      const t0=ms(offset),t1=ms(5+offset);
      return slide(line('M0 '+(-dy)+'V0',c,3)+dot(0,0,9,c)+dot(0,0,4,'white'),
        [[t0,x,175+dy],[t1,x+dx,175+dy],[6,x+dx,175+dy]]);
    };
    const art=label(380,30,'1,500 bytes   =   12,000 bits',27)+
      tag(380,80,rate+' Mb/s link','purple',219)+
      picture('laptop',85,175,129)+picture('server',677,175,130)+
      label(85,246,'Sender',22)+label(677,246,'Receiver',22)+
      line('M158 175H602',border,13)+line('M158 175H602','#dce4f6',8)+
      line('M158 136v-8H602v8',border,2)+label(380,113,'1,000 km of fiber',20,muted,320)+
      end(0,purple,-18)+end(send,teal,18)+
      dot(253,235,8,purple)+label(309,235,'First bit',20,violet)+dot(407,235,8,teal)+label(463,235,'Last bit',20,green)+
      label(152,278,'Time to send',19,muted)+label(380,278,'Time to travel',19,muted)+label(607,278,'Last bit arrives',19,muted)+
      tag(152,315,send+' ms','purple',167,40)+label(266,315,'+',25)+tag(380,315,'5 ms','gray',167,40)+label(493,315,'=',25)+
      badge(607,315,[[0,'…','gray'],[ms(total),total+' ms','green']],166)+
      rail(373,[[0,'Watch the first and last bits leave','gray'],[ms(send),'Last bit leaves after '+send+' ms','purple'],
        [2,'Both bits travel at the same speed','gray'],[ms(5),'First bit arrives after 5 ms','purple'],
        [ms(total),'Last bit arrives after '+total+' ms','green']]);
    return record(['10 Mb/s','100 Mb/s'],['Start','Send','Travel','Speed','Arrival','Total'],[
      'Start sending the 12,000 bits onto the fiber.','12,000 bits ÷ '+rate+' Mb/s gives '+send+' ms.',
      'Each bit takes 5 ms to cross this fiber.','Changing the bit rate leaves that time unchanged.',
      'The first bit reaches the receiver at 5 ms.','Without queueing or processing, total = '+total+' ms.'
    ],art);
  }

  function queue(fast){
    const rate=fast?100:10,tick=i=>.4+i*.41;
    // Every square represents 10 Mb of traffic accumulated in one second.
    const art=label(380,30,'One second at a router',27)+
      label(111,83,'100 Mb/s in',22)+picture('laptop',111,162,129)+
      arrow(183,161,295,purple)+picture('router',378,153,156)+
      line('M465 161H564',teal,fast?18:3)+shape('M581 161l-20 -14v28Z',teal)+
      label(654,83,rate+' Mb/s out',22)+picture('server',654,163,120)+
      each(10,i=>{
        const at=tick(i);
        return pulse([[at,183,161],[at+.41,295,161]])+
          (fast?pulse([[at,465,161],[at+.41,576,161]],teal):'');
      })+
      (fast?'':pulse([[tick(0),465,161],[tick(10),576,161]],teal))+
      label(380,235,'Each block = 10 Mb   ·   enough buffer space',21,muted)+
      each(10,i=>round(73+62*i,264,56,50,'#a0b4d422',8,border))+
      events(Array.from({length:11},(_,i)=>[i ? tick(i) : 0,i]),i=>{
        const sent=rate*i/10,wait=10*i-sent;
        return each(i,j=>{
          const w=Math.max(0,Math.min(10,sent-10*j))*56/10,x=73+62*j;
          return round(x,264,56,50,w===56?teal:'#ffcf76',8)+
            (w===56?label(x+28,289,'✓',25,'white'):w===0?label(x+28,284,'…',24,'#71430a'):'')+
            (w&&w<56?round(x,264,w,50,teal,4):'');
        })+tag(133,367,(i/10).toFixed(1)+' s','gray',122,44)+
          tag(318,367,sent+' Mb sent','green',207,44)+
          tag(563,367,wait+' Mb waiting',wait?'gold':'gray',248,44);
      });
    return record(['10 Mb/s','100 Mb/s'],['Arrive','Send','Queue','Count','Balance','Result'],[
      'Traffic arrives at 100 Mb/s.','The output can carry '+rate+' Mb in one second.',
      fast?'The output keeps up with the input.':'The excess accumulates in the buffer.',
      'Count 10 Mb per block. Assume enough buffer space.',fast?'All ten blocks can leave in one second.':'Only one block can leave in one second.',
      fast?'The exit carries all 100 Mb in one second.':'In one second, 90 Mb must wait or be dropped.'
    ],art);
  }

  function multiplex(recover){
    const gapEnd=recover?4.36:6;
    const art=label(380,29,'One QUIC connection, two streams',26)+
      panel(22,64,480,262)+line('M43 194H480',border,2)+
      label(262,92,'A   ·   Photo',22,navy)+label(262,220,'B   ·   Page text',22,navy)+
      each(6,i=>{
        const x=72+76*i,t=.28+i*.44;
        return round(x-31,119,62,52,'#e4eafa',10)+round(x-31,247,62,52,'#e4eafa',10)+
          during(t,i>=2?gapEnd:6,tag(x,145,'A'+(i+1),i===2?'red':i>2?'gold':'purple',62,52))+
          during(t+.27,6,tag(x,273,'B'+(i+1),'green',62,52))+
          (i===2?during(t,gapEnd,line('M'+(x-20)+' 163l40 -36',coral,4)):'')+
          (recover&&i>=2?during(gapEnd,6,tag(x,145,'A'+(i+1),'purple',62,52)):'');
      })+
      panel(557,64,182,262)+round(572,80,152,99,'#e2e9f6',6)+
      during(0,gapEnd,label(648,129,'Photo waits',20,navy,137))+
      (recover?during(gapEnd,6,enlarged(573,82,1.25,snapshot())+arrow(502,145,556,teal)):'')+
      during(1.16,gapEnd,mark(529,145,false))+
      during(0,3.44,label(648,272,'Text waits',20,navy,137))+
      during(2.83,6,arrow(502,273,556,teal))+pulse([[2.83,502,273],[3.44,556,273]],teal)+
      during(3.44,6,group(576,228,textBlock(0,0)))+
      rail(373,[[0,'The browser receives A and B together','gray'],[1.16,'A3 is missing → A4 to A6 must wait','red'],
        [2.83,'B1 through B6 are complete','green'],[3.44,'The browser can already show the text','green'],
        [4.36,recover?'A3 arrives → release A4 through A6':'The gap affects only the photo stream',recover?'green':'purple']]);
    return record(['A3 missing','Retry A3'],['Streams','Gap','Buffer','Text','Photo','Page'],[
      'One connection carries photo and text bytes.','The third piece of the photo is lost.',
      'Later photo bytes wait for A3.','The complete text stream reaches the browser.',
      recover?'A retransmission fills the gap in A.':'A is still missing its third piece.',
      recover?'Now the browser can show both resources.':'All six text blocks are usable while A waits.'
    ],art);
  }

  function translate(second){
    const art=label(380,29,'Two devices sharing one public IPv4 address',26)+
      label(156,70,'Private IP + port',21,muted)+label(391,70,'NAT',22,muted)+label(573,70,'Public IP + port',21,muted)+
      panel(325,106,130,212)+picture('router',390,206,123)+
      each(2,i=>{
        const y=146+i*132,active=+second===i,port=62001+i;
        return picture(i?'phone':'laptop',72,y,110)+
          label(215,y-21,'10.0.0.'+(2+i),22)+tag(215,y+20,'51001','gray',110,37)+
          arrow(279,y,326,active?purple:border)+arrow(455,y,495,active?teal:border)+
          label(564,y-21,'192.0.2.1',22)+tag(564,y+20,String(port),active?'green':'gray',111,37)+
          (active?during(.16,6,round(16,y-56,261,112,'none',15,purple,3))+
            pulse([[.85,285,y],[1.46,325,y]])+pulse([[2.55,455,y],[3.12,495,y]],teal)+
            during(3.12,6,round(494,y-56,141,112,'none',15,teal,3))+
            during(3.45,6,arrow(635,y,677,teal)+mark(699,y,true)):'');
      })+
      rail(373,[[0,'Both devices chose source port 51001','gray'],[1.46,'Look up the private IP and port','purple'],
        [2.55,'Rewrite the source IP to 192.0.2.1','purple'],[3.45,'Assign public port '+(second?'62002':'62001'),'green'],
        [4.7,second?'62002 identifies the phone’s mapping':'62001 identifies the laptop’s mapping','green']]);
    return record(['Laptop','Phone'],['Devices','Lookup','Rewrite','Port','Mapping','Reply'],[
      'Both devices send from port 51001.','The private IPs distinguish the sources.',
      'The router replaces the private source IP.','It also assigns a distinct public port.',
      'The public address is the same in both rows.',second?'Replies to port 62002 go to the phone.':'Replies to port 62001 go to the laptop.'
    ],art);
  }

  function teams(b){
    const art=label(380,28,'Two groups share one physical switch',27)+
      each(2,i=>{
        const y=121+i*141,id=i?'20':'10',tint=i?purple:teal,active=i===+b;
        return round(31,y-58,698,118,i?'#8a68f914':'#21b29214',19,active?tint:border,active?3:1)+
          picture(i?'desktop':'laptop',100,y-7,105)+picture(i?'server':'printer',660,y-6,102)+
          label(100,y+42,i?'Staff PC':'Student',19,ink,118)+label(660,y+42,i?'Staff files':'Printer',19,ink,122)+
          line('M158 '+y+'H603',tint,4,'6 7')+
          tag(234,y-26,'VLAN '+id,i?'purple':'green',124,37)+
          (active?during(.53,6,arrow(158,y,299,tint))+pulse([[.53,159,y],[1.64,302,y]],tint)+
            during(2.22,6,arrow(451,y,600,tint))+pulse([[2.22,451,y],[3.41,596,y]],tint)+
            during(3.41,6,mark(595,y+32,true)):
            during(2.22,6,mark(490,y,false)));
      })+
      panel(301,79,158,226)+picture('switch',380,182,150)+label(380,249,'One switch',22,navy,138)+
      badge(380,114,[[0,'Ports','gray'],[1.64,b?'VLAN 20':'VLAN 10',b?'purple':'green']],125)+
      rail(371,[[0,'Each row is a separate broadcast domain','gray'],[.53,b?'Staff PC broadcasts':'Student laptop broadcasts',b?'purple':'green'],
        [1.64,'The incoming port determines the VLAN','gray'],[2.22,b?'No copy for the student network':'No copy for the staff network','gold'],
        [3.41,b?'Only the staff server receives this copy':'Only the student printer receives this copy','green']]);
    return record(['Student','Staff'],['Groups','Source','VLAN','Copy','Boundary','Result'],[
      'Two groups plug into the same switch.',b?'The staff PC sends a broadcast.':'The student laptop sends a broadcast.',
      b?'Its port belongs to VLAN 20.':'Its port belongs to VLAN 10.',
      'Only ports in the same VLAN can get a copy.','The other group sees no broadcast.',
      b?'The staff server gets a copy. The printer does not.':'The printer gets a copy. The staff server does not.'
    ],art);
  }
  return {quic,multiplex,translate,teams,delay,queue,playback,file,connections,dispatch,arp,journey,nat,vlan,bytes,handshake};
}
