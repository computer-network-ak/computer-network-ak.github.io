// Short explanations stay beside the sentence that prompted the question.
const networkTerms=(()=>{
  const entries=[
    ['transmission time','How long it takes to put all the bits onto a link. Divide the number of bits by the link rate.'],
    ['propagation time','How long one bit takes to cross a link. Divide the distance by the signal speed.'],
    ['Mb/s','Megabits per second. A 4 Mb/s link can carry 8 megabits in 2 seconds. Eight bits make one byte.'],
    ['QUIC','A secure transport protocol over UDP. It can deliver one complete stream while another waits for missing data.'],
    ['checksum|checksums','A value calculated from data to help detect errors. A mismatch indicates corruption.'],
    ['FIN','A TCP flag that tells the peer this side has finished sending. The peer can still send its own data.'],
    ['RST','A reset flag that abruptly ends a TCP connection.'],
    ['OSPF','Open Shortest Path First. Each router uses a shared map of its area to calculate paths with the lowest total cost.'],
    ['FCS|frame check sequence','An error check at the end of a frame. Ethernet uses a 32-bit CRC for this field.'],
    ['CRC|cyclic redundancy check','An error-detection calculation. Ethernet receivers use it to check whether a frame was damaged in transit.'],
    ['parity','Whether the number of ones is even or odd. With even parity, a single flipped bit changes the total to odd.'],
    ['CDN|content delivery network','Servers that keep copies of files near users, reducing how far a request must travel.'],
    ['trunk|trunks','A link that carries traffic for multiple VLANs. A tag identifies which VLAN a frame belongs to.'],
    ['dBm','A power level relative to one milliwatt. A drop of 10 dB means one tenth as much received power.'],
    ['UPF|user plane function','The 5G core function that forwards user traffic between the radio network and other networks.'],
    ['handover|handovers','Moving an active connection from one cell to another so a call or data session can continue.'],
    ['digest|digests','A short value computed from data. A mismatch with a trusted digest means the data differs.'],
    ['TLS','Transport Layer Security. It protects data in transit and lets a browser verify the identity of a website.'],
    ['VPN','A virtual private network connects devices or networks across another network, often through an encrypted tunnel.'],
    ['firewall|firewalls','A device or program that applies rules to allow or block traffic.'],
    ['Wi-Fi','A wireless link to a local network. Your laptop and printer can keep using it during an internet outage.'],
    ['buffer|buffers','Temporary storage for data waiting to be used. A printer can collect pieces of a photo before it starts printing.'],
    ['link|links','A connection between neighboring devices. A single trip to a website may cross Wi-Fi, fiber and other links.'],
    ['host|hosts','A device at the edge of a network that runs applications, such as a phone or a web server.'],
    ['client|clients','The program that requests a service. Your browser is a client when it asks for a web page.'],
    ['server|servers','A program that provides a service, or the computer running it. A web server answers requests for pages and files.'],
    ['protocol|protocols','Rules for exchanging messages. HTTP, for example, defines how a browser requests a page and how a server replies.'],
    ['packet|packets','A unit of data carried through a network. An IP packet includes a header that tells routers where to forward it.'],
    ['header|headers','Information placed before the data. For instance, an IP header carries the source and destination addresses.'],
    ['payload|payloads','The data carried inside a message. An IP packet can carry an entire TCP segment as its payload.'],
    ['router|routers','A device that forwards packets between networks. Your home router uses a forwarding table to choose the next hop.'],
    ['gateway|gateways','A router can act as a gateway to other networks. The default gateway handles destinations with no more specific route.'],
    ['hop|hops','One step along a path, such as the trip from your laptop to its first router.'],
    ['IP address|IP addresses','A network address used to deliver packets to an interface. For example, 192.0.2.7 is an IPv4 address.'],
    ['subnet|subnets','A part of an IP network identified by a common address prefix. For example, 192.0.2.0/24 groups addresses with the same first 24 bits.'],
    ['prefix|prefixes','The leading bits shared by a block of IP addresses. In 192.0.2.0/24, the first 24 bits identify the block.'],
    ['NAT','Network address translation rewrites addresses as packets cross a network boundary. Home routers often translate port numbers too.'],
    ['port number|port numbers','A number that helps the operating system deliver incoming data to the correct socket. HTTPS commonly uses port 443.'],
    ['socket|sockets','An endpoint an application uses to send or receive data through the operating system.'],
    ['bandwidth','In a link speed calculation, the maximum bit rate a link can carry. A 100 Mb/s link can carry up to 100 million bits per second.'],
    ['throughput','The rate at which data actually arrives. Receiving 20 megabits in 4 seconds gives an average of 5 Mb/s.'],
    ['latency','The time spent getting from one point to another. Even a very fast link has a delay while signals travel.'],
    ['RTT|round-trip time','Round-trip time measures the delay from sending a message to receiving a reply. A request sent at 10 ms and answered at 50 ms has a 40 ms RTT.'],
    ['queue|queues','A line of data waiting for service. Packets can queue at a router when they arrive faster than the outgoing link can send them.'],
    ['cache|caches','A local copy kept for reuse. A DNS resolver can answer from its cache while the saved record is still valid.'],
    ['ETag','A label the server assigns to a version of a resource. The browser can send that label back to check whether its copy is current.'],
    ['TTL|time to live','In DNS, TTL sets the normal cache lifetime in seconds. In IPv4, routers reduce the packet’s TTL as it travels to limit forwarding loops.'],
    ['DHCP','The Dynamic Host Configuration Protocol can lease a device an IPv4 address and supply other settings, such as a gateway and DNS resolver.'],
    ['SYN','A TCP flag used to synchronize sequence numbers. A SYN with sequence number 10 uses one position, so the next number is 11.'],
    ['duplicate ACK|duplicate ACKs','An acknowledgment that repeats the same next byte number while data is outstanding. Later segments arriving ahead of a gap can trigger these repeats.'],
    ['TCP Reno','A TCP congestion control algorithm. After three duplicate ACKs it retries the missing segment and enters fast recovery.'],
    ['CE','Congestion Experienced. A router can set the two ECN bits in an eligible IP packet to 11 to warn of congestion.'],
    ['ECE','ECN Echo. In classic TCP ECN, the receiver uses this flag in acknowledgments to tell the sender about congestion.'],
    ['CWR','Congestion Window Reduced. In classic TCP ECN, this flag tells the receiver that the sender has acted on its warning.'],
    ['ECN','Explicit Congestion Notification lets a router signal congestion by marking a packet that supports it. The packet can still arrive intact.'],
    ['VLAN|VLANs','A virtual LAN separates traffic into distinct local networks on shared switches. A broadcast stays inside its VLAN.'],
    ['BGP','The Border Gateway Protocol exchanges reachability information between routing systems. A network can use policy to choose which routes to prefer.'],
    ['autonomous system|autonomous systems','A collection of networks managed under a common routing policy. One autonomous system can contain many routers.'],
    ['backoff','A wait before trying to transmit. On Wi-Fi, stations count down a random number of idle slots to reduce the chance of transmitting together.'],
    ['DNS','The Domain Name System lets applications look up records for names. A browser can use it to find an IP address for a website.'],
    ['resolver|resolvers','The DNS software that finds an answer for a name. A recursive resolver checks its cache and can ask other DNS servers.'],
    ['HTTP','The Hypertext Transfer Protocol defines requests and responses for web resources. A successful GET usually returns 200 OK and the requested data.'],
    ['HTTPS','HTTP protected by TLS. Your browser checks the identity of the server and exchanges encrypted web data with it.'],
    ['TCP','The Transmission Control Protocol gives applications an ordered, reliable stream of bytes. TCP can retransmit missing data.'],
    ['UDP','The User Datagram Protocol carries separate messages. An application using UDP must handle any ordering or recovery it needs.'],
    ['segment|segments','In TCP, a unit containing a TCP header and, optionally, data. One large application write can become several segments.'],
    ['ACK|ACKs|acknowledgment|acknowledgments','An acknowledgment reports receipt. In TCP, ACK 1500 means the receiver expects byte 1500 next and has all earlier bytes in sequence.'],
    ['receive window','The amount of additional data a receiver advertises it can accept. It helps a sender avoid overflowing the receiver’s buffer.'],
    ['congestion window','A sender’s limit on data in flight based on network conditions. Loss can cause the sender to lower that limit.'],
    ['frame|frames','A unit sent over a link. An Ethernet frame can carry an IP packet and includes local source and destination MAC addresses.'],
    ['MAC address|MAC addresses','An address used to deliver frames on a local link. An Ethernet switch learns which port leads to each source MAC address.'],
    ['ARP','The Address Resolution Protocol finds the local link address for an IPv4 address. A laptop can use it to find its gateway’s MAC address.'],
    ['Ethernet','A family of wired networking standards. On a typical LAN, each device connects to a switch over a separate Ethernet link.'],
    ['access point|access points','A device that connects wireless stations to a network. Many home routers have a Wi-Fi access point built in.'],
    ['LAN|LANs','A local area network connects nearby devices, such as computers and printers in a classroom.'],
    ['ISP|ISPs','An internet service provider connects customers to the internet. Your home router usually reaches other networks through an ISP.']
  ];
  const videoSegment={
    term:'video segment',
    meaning:'A short stretch of video downloaded as one file or part of a file. A 2-second segment at 3 Mb/s contains 6 megabits.'
  };
  const lookup=new Map();
  for(const [names,meaning] of entries){
    const forms=names.split('|');
    for(const word of forms)lookup.set(word.toLowerCase(),{term:forms[0],meaning});
  }
  const match=new RegExp('\\b('+[...lookup.keys()].sort((a,b)=>b.length-a.length).join('|')+')\\b','gi');
  let serial=0;
  return function annotate(section,slug){
    if(!section)return;
    const seen=new Set();
    const id='meaning-'+(++serial);
    const note=document.createElement('div');
    note.className='word-note';
    note.id=id;
    note.hidden=true;
    note.innerHTML='<div role="status" aria-atomic="true"></div><button type="button" aria-label="Close definition">×</button>';
    let current;
    function close(){
      if(!current)return;
      current.setAttribute('aria-expanded','false');
      note.hidden=true;
      current.focus({preventScroll:true});
      current=null;
    }
    note.querySelector('button').onclick=close;
    for(const paragraph of section.querySelectorAll(':scope > p')){
      const walker=document.createTreeWalker(paragraph,NodeFilter.SHOW_TEXT);
      const nodes=[];
      while(walker.nextNode())nodes.push(walker.currentNode);
      for(const node of nodes){
        if(node.parentElement.closest('button,a,code'))continue;
        const fragment=document.createDocumentFragment();
        let start=0;
        for(const result of node.data.matchAll(match)){
          const word=result[0],base=lookup.get(word.toLowerCase());
          const entry=slug==='streaming'&&base.term==='segment'?videoSegment:base;
          // Keep the three related ECN signals discoverable together.
          const signal=slug==='evolution'&&['CE','ECE','CWR'].includes(entry.term);
          if(seen.has(entry.term)||(!signal&&seen.size>=2))continue;
          seen.add(entry.term);
          const button=document.createElement('button');
          button.className='word-help';
          button.type='button';
          button.textContent=word;
          button.title='Define '+word;
          button.setAttribute('aria-label',word+' — show definition');
          button.setAttribute('aria-expanded','false');
          button.setAttribute('aria-controls',id);
          button.onclick=()=>{
            if(current===button){close();return;}
            current?.setAttribute('aria-expanded','false');
            current=button;
            current.setAttribute('aria-expanded','true');
            paragraph.after(note);
            note.hidden=false;
            const label=document.createElement('strong');
            label.textContent=entry.term;
            note.firstChild.replaceChildren(label,entry.meaning);
            note.scrollIntoView({block:'nearest'});
          };
          fragment.append(node.data.slice(start,result.index),button);
          start=result.index+word.length;
        }
        if(start){fragment.append(node.data.slice(start));node.replaceWith(fragment);}
      }
    }
    if(!seen.size)return;
    section.append(note);
    section.onkeydown=e=>{
      if(current&&e.key==='Escape'){e.stopPropagation();close();}
    };
  };
})();
