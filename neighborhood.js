// The network is drawn in one oblique projection. Geometry, state and labels
// share the lesson clock so the illustration also works when stepped backwards.
function createNeighborhood(kit,tools){
  'use strict';
  const {snapshot,enlarged,events}=tools;
  const {each,group,shape,line,dot,round,label,during,slide,inspect,changes,record}=kit;
  const ink='#43332c',edge='#674839',shell='#fff8ec',peach='#f5ac7d',green='#227963',rust='#ae4626';
  const path=(d,fill,stroke=ink,w=1.8)=>shape(d,fill,stroke,w);
  const transform=(m,body)=>'<g transform="matrix('+m.join(' ')+')">'+body+'</g>';
  const face=(x,y,side,body)=>transform([1,side*.46,0,1,x,y],body);
  const top=(x,y,body)=>transform([1,-.46,1,.46,x,y],body);
  const shadow=(x,y,r)=>group(x,y,each(4,i=>shape('M0 '+(-r*.46-i*2)+'L'+(r+i*4)+' 0 0 '+(r*.46+i*2)+' '+(-r-i*4)+' 0Z','#592e1610')));
  function tile(r,h,fill,left,right){
    const v=r*.46;
    return path('M-'+r+' 0v'+h+'L0 '+(v+h)+'V'+v+'Z',left)+
      path('M'+r+' 0v'+h+'L0 '+(v+h)+'V'+v+'Z',right)+
      path('M-'+r+' 0 0 -'+v+' '+r+' 0 0 '+v+'Z',fill);
  }
  function island(name,status,tint='#fcebd9'){
    return shadow(1,43,137)+tile(139,34,tint,'#f2d9c1','#e4c4aa')+
      line('M-137 3 0 66 137 3','#fff9ee',2)+
      face(-70,50,1,label(0,0,name,23,ink,123))+
      face(69,50,-1,status);
  }
  const state=(s,c=ink)=>label(0,0,s,22,c,119);
  const light=(x,y,on)=>dot(x,y,5.2,ink)+dot(x,y,3.7,on?'#8aefbc':'#bcae99');
  function plant(x,y,scale){
    return enlarged(x,y,scale,shadow(2,3,20)+path('M-16 -25H16L12 -2Q0 8 -12 -2Z','#f39e69')+
      path('M-16 -25Q-1 -35 16 -25Q0 -14 -16 -25','#704a38')+
      path('M0 -23Q-24 -43 -19 -62Q3 -55 0 -23Z','#7cb595')+
      path('M0 -24Q-5 -65 11 -75Q24 -52 0 -24Z','#b4cf8c')+
      path('M0 -23Q9 -50 28 -48Q24 -27 0 -23Z','#69a88d')+
      path('M0 -23Q-29 -23 -29 -44Q-13 -44 0 -23Z','#95c589')+
      line('M-9 -15v9','#ffdcac',2));
  }
  function laptop(web,failed,still){
    const photo=still||snapshot()+during(0,2.8,line('M40 0V75M80 0V75','white',2,'4 3'))+
      each(3,i=>during(i*.92,i*.92+.78,round(40*i+1,1,38,73,'#ffffff29',0,'white',2)));
    const browser=web&&round(0,0,120,75,'#fffcf6',0)+round(0,0,120,14,'#f6c9aa',0)+
      each(3,i=>dot(7+7*i,7,2.1,edge))+round(29,4,86,6,'white',2)+
      changes([[0,label(60,45,'Loading…',17,ink,103)],[failed?1.8:5.1,failed?label(60,45,'Offline',20,rust):
        enlarged(6,21,.62,snapshot())+each(4,i=>round(86,23+10*i,26-i*2,5,edge,2))]]);
    return group(0,-9,shadow(0,12,88)+
      path('M-98 6L-24 40 99 -17V-8L-24 49 -98 15Z','#82716b')+
      path('M-98 6L25 -51 99 -17 -24 40Z','#e6d8c8')+
      top(-89,6,each(5,row=>each(12,j=>round(9.3*j,7.6*row,7.5,6.1,'#544847',1)))+
        round(36,43,41,20,'#cbb8aa',2,edge,1))+
      line('M-96 5 -109 -92 17 -150 26 -52',ink,6)+
      transform([1,-.46,.115,1,-109,-92],round(0,0,126,97,'#524949',5,ink,2)+
        dot(63,5,1.8,'#fbf2df')+group(3,10,web?browser:photo)+round(3,10,120,75,'none',1,ink,1))+
      line('M-94 10l15 7m4 2 9 4',ink,2.6));
  }
  function router(failed,moving=true){
    return shadow(0,7,98)+each(2,i=>{
      const x=i?66:-66;
      return group(x,-37,round(-5,-81,10,87,'#72635e',5,ink,2)+line('M-2 -74V-17','#bfb2a9',2));
    })+group(0,-30,tile(98,34,'#fffbf3','#f3ceb2','#ce9a78')+
      face(-87,21,1,each(4,i=>light(i*20,0,!i||i<3&&!failed)))+
      face(12,48,-1,each(4,i=>round(i*18,0,14,11,'#4e403e',1,ink,1)+line('M'+(i*18+4)+' 8h6','#e2c68f',2)))+
      top(-76,0,each(7,i=>line('M'+(i*10+7)+' 15v23','#c99672',3)))+
      dot(0,-6,5,green)+each(3,i=>{
        const d=16+i*14,p='M-'+d+' '+(-11-d*.54)+'Q0 '+(-18-d*1.7)+' '+d+' '+(-11-d*.54);
        return line(p,ink,10)+line(p,peach,6)+(moving?each(4,j=>during(.12+i*.15+j*1.45,.72+i*.15+j*1.45,line(p,'#fff5be',5))):'');
      }));
  }
  function printer(moving=true){
    const sent=[2.42,3.34,4.26];
    const page=round(0,-87,107,88,'#fffefa',2,edge,1.5)+enlarged(5,-81,.8,snapshot());
    return shadow(0,6,91)+group(0,-54,tile(96,57,'#fffbf4','#f8dfc1','#d9b596')+
      face(-92,43,1,round(5,-33,81,27,'#534848',4,ink,2)+
        each(3,i=>round(11+i*24,-26,18,12,'#a39285',2)+(moving?during(sent[i],6,round(11+i*24,-26,18,12,'#84e9bd',2)):'')))+
      face(7,49,-1,each(6,i=>line('M'+(8+i*6)+' 9v29',edge,2))+
        light(66,12,true))+
      group(0,-14,tile(98,14,'#f3a977','#df8657','#c47850'))+
      line('M-63 -21L55 -75',ink,8)+
      (moving?transform([1,-.46,-.09,1,-57,-24],
        '<defs><clipPath id="paperSlot"><rect x="-8" width="126" y="-92" height="92"/></clipPath></defs>'+
        '<g clip-path="url(#paperSlot)">'+slide(page,[[4.45,0,87],[5.42,0,3],[6,0,3]])+'</g>'):'')+
      top(-16,9,round(0,0,37,17,'#4e4945',4,ink,1.4)+each(3,i=>dot(8+i*10,8,3,i?'#ffdc90':'#8dfac5'))));
  }
  function server(){
    return shadow(0,9,99)+each(3,i=>group(0,-30-i*40,
      tile(93,34,i===2?'#94c5ba':'#f3d4b9','#ffe6ca','#d3ae91')+
      face(-84,20,1,light(5,0,true)+light(19,0,i===2)+round(32,-5,38,10,ink,2))+
      face(12,46,-1,each(10,j=>line('M'+7*j+' 2v14',edge,2)))))+
      top(-34,-110,each(6,i=>line('M'+(6*i)+' 0v32','#417c70',3)));
  }
  function home(web,offline){
    const failed=web&&offline;
    const route=(a,b,color,reverse)=>group(a,0,transform([b,0,0,1,0,0],
      line('M-21 305L151 226','#f1d7bd',13)+line('M-21 305L151 226',color,3,'6 8')+
      (reverse?path('M7 292l14 -14 6 13Z',color,color):path('M119 240l-14 14 -6 -13Z',color,color))));
    const mapping=web&&!failed?[[0,false],[3.08,true]]:[[0,false]];
    const laptopStatus=web?changes([[0,state('GET',rust)],[failed?1.8:5.1,state(failed?'Offline':'200 OK',failed?rust:green)]]):
      events([[0,0],[.45,1],[1.37,2],[2.29,3]],i=>state(i+' / 3 sent',ink));
    const printerStatus=events([[0,0],[2.42,1],[3.34,2],[4.26,3],[5.42,4]],
      i=>state(i===4?'Printed':i+' / 3',i>=3?green:ink));
    const status=web?changes([[0,state('Waiting')],...(failed?[]:[[2.85,state('200 OK',green)]])]):printerStatus;
    const stage=events(mapping,reply=>route(206,1,reply?green:rust,reply)+route(554,-1,failed?'#bc4338':reply?green:rust,!reply))+
      inspect('Router','The access point relays local traffic. The gateway sends remote traffic to your provider.',
        group(380,132,island('Wi-Fi',state('Router'),'#fbe5cd')+router(failed)))+
      inspect('Laptop','The laptop divides a photo into three pieces or asks a remote server for a page.',
        group(149,335,island('Laptop',laptopStatus)+laptop(web,failed)))+
      inspect(web?'Server':'Printer',web?'The web server can reply only when the path through the provider works.':
        'Each green light represents one part in the printer’s buffer. Printing starts when all three arrive.',
        group(611,335,island(web?'Server':'Printer',status,'#e7efdb')+(web?server():printer())))+
      plant(239,339,.65)+plant(711,341,.51);
    const chip=(s,ok=false)=>round(-41,-19,82,38,ok?'#ddf9e6':'#ffebd6',9,ink,1.8)+label(0,0,s,21,ok?green:rust,78);
    const flow=slide(chip('GET'),[[.14,233,270],[1.28,309,239]])+
      (failed?during(1.8,6,dot(501,268,21,'#fff5e8')+dot(501,268,17,'#bc4338')+label(501,267,'×',28,'white')):
       slide(chip('GET'),[[1.7,451,239],[2.85,527,270]])+
       slide(chip('200 OK',true),[[3.2,527,270],[4.15,451,239]])+
       slide(chip('200 OK',true),[[4.27,309,239],[5.1,233,270]]));
    const parts=each(3,i=>{
      const t=.92*i;
      const piece=round(-20,-26,40,57,'#fff7ef',5,ink,1.6)+enlarged(-14-28*i,-23,.7,snapshot(i))+
        round(-16,27,32,3,ink,1)+dot(18,14,13,ink)+label(18,14,i+1,17,'#fff');
      return slide(piece,[[t+.05,220,270],[t+1,304,237]])+
        slide(piece,[[t+1.42,456,237],[t+2.42,540,270]]);
    });
    const readout=group(380,340,
      round(-79,-52,158,113,'#4939331c',14)+round(-79,-57,158,113,shell,14,edge,1.7)+
      label(0,-35,web?'Browser':'Print buffer',21,ink,144)+
      (web?changes([[0,label(0,12,'Waiting…',21,ink)],[failed?1.8:5.1,failed?label(0,12,'Offline',23,rust):
        label(0,12,'Page loaded',21,green,133)]]):
        enlarged(-56,-14,.94,each(3,i=>round(i*40+1,0,38,62,'#e8d6c4',4))+
          '<g transform="scale(1 .82)">'+each(3,i=>during(2.42+i*.92,6,snapshot(i)))+'</g>')));
    const art=stage+readout+(web?flow:parts);
    const model=record(['Live view','Inside'],web?failed?['Request','Route','Stop','Server','Timeout','Try print']:['Request','Route','Forward','Reply','Return','Display']:['Split','Relay','Buffer','Collect','Assemble','Print'],
      web?['The browser sends an HTTP GET over Wi-Fi.','The gateway checks where the server is.',
        failed?'The request stops at the failed provider link.':'The provider forwards the request to the server.',
        failed?'The server receives no request.':'The server returns the page with 200 OK.',
        failed?'No reply can reach the browser.':'The response reaches the Wi-Fi router.',
        failed?'Try printing locally with the internet still off.':'The browser displays the page.']:
      ['The laptop splits the photo into three parts.',offline?'Local Wi-Fi works while the internet is off.':'The router relays each part over local Wi-Fi.',
        'The printer stores part 1 in its buffer.','Two parts are ready. One more to go.',
        'All three parts fit together to form the picture.','The printer prints without using the internet.'],art);
    return {...model,height:448};
  }
  // Each transmission occupies the link for one turn. Keep the actual bits of
  // the landscape in view at both ends when another flow gets the next turn.
  function sharing(call){
    const order=call?[0,-1,1,-1,2]:[0,1,2];
    const start=i=>1.05+4*i/order.length;
    const sound=each(7,i=>{
      const h=[6,14,10,21,13,7,4][i];
      return line('M'+(i-3)*5+' -'+h+'v'+2*h,green,3.7);
    });
    const block=part=>round(-26,-34,52,68,part<0?'#cbefdb':'#ffe5c6',7,ink,1.7)+
      (part<0?sound:enlarged(-15-part*30,-28,.75,snapshot(part)));
    const screen=(x,y,source)=>{
      const content=source?snapshot()+during(.92,6,line('M40 0V75M80 0V75','white',2,'5 5')):
        each(3,i=>round(i*40,0,38,75,'#ead9c5',3)+during(start(order.indexOf(i)+1),6,snapshot(i)));
      return group(x,y,shadow(0,37,98)+tile(106,34,source?'#ffe2bf':'#d9eada','#f4dcc5','#e4c5ab')+
        face(-53,41,1,label(0,0,source?'Sender':'Receiver',20,ink,91))+
        face(53,41,-1,source?label(0,0,'3,000 B',20,ink,89):
          events([[0,0],...[0,1,2].map(i=>[start(order.indexOf(i)+1),i+1])],n=>label(0,0,n+' / 3',21,n===3?green:ink)))+
        face(-57,-80,-1,round(38,76,39,34,'#dcb498',6,ink,2)+
          round(-10,-8,134,91,'#614c44',5,ink,2)+group(-3,0,content)));
    };
    const rail=path('M160 168L208 146 586 320 538 342Z','#fffbeb')+
      path('M160 168L538 342V358L160 184Z','#dda783')+
      each(13,i=>group(172+i*29.6,173.5+i*13.644,line('M0 0l48 -22','#b99b81',1.6)+dot(0,9,3,edge)))+
      each(3,i=>group(277+90*i,199+41.4*i,path('M-9 -12 10 -3 -9 6 1 -3Z',rust,rust)));
    const ribbon=(waiting,x,y)=>{
      const w=order.length*68;
      return group(x,y,label(0,0,waiting?'Waiting to send':'Transmission order →',23,'var(--ink)',370)+
        order.map((part,i)=>{
          const from=waiting?0:start(i+1),to=waiting?start(i):6;
          return group(68*i-w/2+34,63,
            round(-28,-36,56,72,'var(--soft)',8,'var(--line)',1.5)+
            during(from,to,block(part)+label(0,50,part<0?'Audio':'P'+(part+1),18,part<0?'var(--ok)':'var(--brand)',63)));
        }).join(''));
    };
    const flow=order.map((part,i)=>{
      const a=start(i),z=start(i+1);
      return slide(shadow(0,0,24)+face(-24,-53,1,group(23,9,block(part))),[[a,234,179],[z,501,302]]);
    }).join('');
    const art=rail+inspect('Sender','The sender divides 3,000 bytes into three 1,000-byte payloads.',screen(117,157,true))+
      inspect('Receiver','The receiver rebuilds the photo. It sends audio to the call as each sound arrives.',screen(641,291,false))+
      ribbon(true,549,19)+ribbon(false,192,277)+flow+
      events([[0,'Idle',ink],...order.map((part,i)=>[start(i),part<0?'Audio':'Photo '+(part+1),part<0?green:rust]),[start(order.length),'Complete',green]],
        (text,color)=>group(300,95,round(-74,-18,148,38,shell,10,color,2)+label(0,0,text,21,color,131)))+
      label(300,54,'On link',20,'var(--muted)');
    return record(['Photo only','Add a call'],['Photo','Split','Start','Share','Finish','Order'],[
      'The photo contains 3,000 bytes in this model.','Three packets carry 1,000 photo bytes each.',
      call?'Audio takes a turn after photo packet 1.':'The second packet follows the first.',
      call?'A second audio packet follows photo packet 2.':'Photo packet 3 follows packet 2.',
      'The last photo packet crosses the link.',
      call?'Audio gets two turns before the photo finishes.':'All three transmissions carry the photo.'
    ],art);
  }
  // Small versions of the same devices for sequence charts and packet traces.
  // Static symbols never run a second clock inside the surrounding animation.
  const landscape=round(0,0,120,75,'#a6d6de',0)+dot(88,20,12,'#ffe9a3')+
    shape('M0 55 39 13 61 39 74 25 120 64V75H0Z','#527e91')+
    shape('M21 32 39 13 51 28 38 23 34 30 31 26Z','#fffaf3')+
    shape('M0 51Q48 68 120 43V75H0Z','#57aa94');
  function desktop(){
    return group(0,8,tile(45,7,'#ead9bd','#cba88e','#af8977')+
      face(-65,-40,-1,round(56,35,22,57,'#b9967f',3,ink,2)+
        round(-3,-7,136,93,'#53433d',6,ink,3)+group(5,1,landscape))+
      top(-39,53,round(0,-25,77,23,'#faf1e2',3,ink,2)+each(3,i=>each(10,j=>round(3+7.2*j,-22+i*6,5,4,'#624f49',1)))));
  }
  function tower(){
    return group(0,38,tile(54,9,shell,'#e6cab0','#cca181')+
      path('M-25 1 -5 -80H6L25 1 0 9Z','#d8b7a1')+
      path('M0 9V-78L24 2Z','#a98472')+
      line('M-19 -23 0 1 12 -46 -9 -53 0 -25 -24 0M12 -49 0 -26 20 -21',ink,2)+
      round(-10,-97,20,30,peach,6,ink,3)+dot(0,-104,6,rust)+
      each(2,j=>transform([j?1:-1,0,0,1,0,0],each(3,i=>{
        const x=21+i*15;
        return line('M'+x+' -'+(98+i*6)+'q'+(15+i*10)+' '+(15+6*i)+' 0 '+(30+i*12),rust,5);
      }))));
  }
  const symbols={
    laptop:enlarged(0,43,.7,laptop(false,false,landscape)),
    desktop:enlarged(0,1,.93,desktop()),
    server:enlarged(0,41,.64,server()),
    printer:enlarged(0,26,.75,printer(false)),
    router:enlarged(0,24,.77,router(false,false)),
    switch:group(0,-16,tile(76,36,'#acd8c8','#83baaa','#619e91')+
      face(-69,19,1,each(5,i=>round(13*i,0,10,11,ink,1)+light(5+i*13,19,true)))+
      face(9,40,-1,each(9,i=>line('M'+7*i+' 3v17',ink,2)))+
      top(-29,0,line('M0 10h34l-6 -6m6 6 -6 6M34 24H0l6 -6m-6 6 6 6',ink,3))),
    phone:face(-36,-39,-1,round(-7,-2,78,113,'#ae8e78',10,ink,3)+round(0,0,72,111,'#51423e',9,ink,2)+
      round(5,9,62,87,'#f9cea8',3)+dot(37,103,4,'#ecded1')+
      each(9,i=>round(11+i%3*18,19+Math.floor(i/3)*20,14,14,['#629b94',shell,'#d0633e','#e4a757'][i%4],3,ink,1))),
    tower:tower(),
    envelope:face(-57,-14,-1,round(-4,3,120,75,'#c89372',5,ink,3)+round(0,0,120,75,'#ffdbac',5,ink,2)+
      line('M2 74 49 36M118 74 71 36',ink,2)+path('M1 1H119L59 48Z',shell)+dot(60,43,11,rust)),
    globe:dot(0,0,61,'#87bec5')+line('M0 -60C-53 -40 -53 40 0 60C53 40 53 -40 0 -60M-60 0H60M0 -60V60M-50 -30Q0 -15 50 -30M-50 30Q0 15 50 30','#fff1d9',2)+
      path('M-53 -30L-40 -43 -22 -43 -14 -34 -25 -16 -33 -9 -26 0 -9 5 -16 26 -21 41 -30 32 -32 14 -47 -2Z M14 -42L34 -42 49 -28 51 -12 37 -17 30 -3 17 -12 9 -5 1 -21Z M6 -7L28 2 21 19 11 35 4 19 -4 12Z','#8eaf6c',edge,1.5)+path('M0 -61A61 61 0 1 1 0 61A61 61 0 1 1 0 -61Z','none',ink,3),
    lock:line('M-31 -4V-30A31 30 0 1 1 31 -30V0',ink,17)+line('M-31 -4V-30A31 30 0 1 1 31 -30V0','#d2beaa',11)+
      round(-51,-13,97,76,'#c58b50',11,ink,3)+round(-44,-18,97,76,'#ffd586',11,ink,3)+dot(4,11,11,ink)+line('M4 15V36',ink,8),
    packets:each(3,i=>group(0,21-i*32,tile(62,22,[peach,shell,'#b4d7be'][i],'#f7d9bf','#ce9a78')+
      face(-50,17,1,line('M0 0H32',ink,4)))),
    sensor:group(0,25,tile(60,22,'#a5d6c6','#73ad98','#599382')+
      round(-17,-39,34,41,'#fff4e8',6,ink,3)+dot(0,-20,10,'#de7953')+
      each(3,i=>line('M-'+(12+i*12)+' -'+(48+i*6)+'q'+(12+i*12)+' -'+(10+i*10)+' '+(24+i*24)+' 0',rust,4)))
  };
  const picture=(kind,x,y,w)=>symbols[kind]?enlarged(x,y,w/160,symbols[kind]):
    '<image href="art/'+kind+'.webp" x="'+(x-w/2)+'" y="'+(y-w*.45)+'" width="'+w+'" height="'+w*.9+'"/>';
  return {home,sharing,picture};
}
