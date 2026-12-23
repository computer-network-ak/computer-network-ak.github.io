// Use the same terminology and relevance order in both lesson browsers.
function courseSearch(chapters=[]){
  // Prefer exact titles, then match terms anywhere in the same lesson.
  const aliases={
    '1-delay':'latency propagation serialization bandwidth bottleneck',
    '1-layers':'OSI TCP/IP model encapsulation header',
    '2-http':'hypertext transfer protocol ETag 304',
    '2-dns':'domain name system resolver name server',
    '2-quic':'head of line blocking HTTP/3',
    '2-streaming':'video adaptive bitrate buffering stall',
    '3-udp':'user datagram protocol',
    '3-tcp':'transmission control protocol maximum segment size MSS',
    '3-handshake':'three way SYN ACK FIN',
    '3-reliability':'automatic repeat request ARQ timeout sliding window',
    '3-congestion':'TCP flow control congestion window cwnd rwnd',
    '3-evolution':'explicit congestion notification ECN',
    '4-router':'longest prefix matching forwarding table',
    '4-ipv4':'CIDR subnetting subnet mask address prefix',
    '4-nat-ipv6':'network address translation port mapping',
    '5-routing-lab':'Dijkstra shortest path link cost',
    '5-icmp':'Internet control message protocol time to live TTL traceroute ping',
    '5-ospf':'open shortest path first',
    '5-bgp':'border gateway protocol autonomous system',
    '5-sdn':'software defined networking',
    '6-ethernet':'address resolution protocol ARP',
    '6-switch-lab':'MAC table Ethernet flood',
    '6-errors':'cyclic redundancy check CRC parity checksum',
    '7-wifi':'802.11 CSMA/CA backoff collision',
    '8-tls':'transport layer security HTTPS certificate chain authentication'
  };
  function searchable(value) {
    return value.toLowerCase().replace(/wi[ -]?fi/g,'wifi').replace(/e-mail/g,'email')
      .replace(/[’']/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  }
  const matches=(sentence,q)=>q.split(' ').every(word=>{
    if(!word)return true;
    // Short protocol names such as IP should never match the middle of “trip”.
    if(word.length<=2)return (' '+sentence).includes(' '+word);
    return sentence.includes(word);
  });
  const index=courseLessons.map(l=>{
    const title=searchable(l.title),topic=searchable(l.slug+' '+(aliases[l.chapter+'-'+l.slug]||''));
    const full=searchable([title,topic,chapters[l.chapter-1]||'',l.subtitle,...l.text,...l.captions,
      ...(l.cues||[]).flat(),l.prompt,...l.check,...l.apply].join(' '));
    return {l,title,topic,full};
  });
  function rank(row,q){
    if(!q)return 0;
    const {title,topic,l}=row;
    if(title===q||searchable(l.slug)===q)return 6;
    if(title.startsWith(q+' '))return 5;
    if((' '+title+' ').includes(' '+q+' '))return 4;
    if(matches(title,q))return 3;
    if(matches(topic,q))return 2;
    return 0;
  }
  function find(q){
    return index.filter(row=>matches(row.full,q)).sort((a,b)=>rank(b,q)-rank(a,q));
  }
  return {searchable,matches,find,rank,aliases};
}
