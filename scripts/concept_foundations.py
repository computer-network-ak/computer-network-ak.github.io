"""Tutorial copy in reading order. Each lesson introduces an idea, explains it,
then asks the reader to test a prediction in the live example.
"""

FOUNDATIONS = {
    1: {
        'mental-model': (
            'A network connects devices so they can share data. Your home Wi-Fi is one example.',
            'A router connects your local network to other networks. Your devices can still talk locally when the internet connection fails.',
            'Turn off the internet. Can you still print a photo? Try loading a remote website next.'
        ),
        'access': (
            'Your laptop reaches the internet in stages. Wi-Fi connects it to your home gateway. An internet service provider (ISP) connects your home to other networks.',
            'Wi-Fi carries your request by radio to the gateway. Fiber carries it as light to the ISP. The ISP forwards it toward the server.',
            'The fiber link carries 50 Mb/s. Change Wi-Fi from 100 to 12 Mb/s. Which link now limits the transfer?'
        ),
        'switching': (
            'A call and a download can share a link. Packet switching allocates capacity as packets arrive. Circuit switching reserves capacity for each session.',
            'A packet switch picks another waiting packet whenever the link is free. In a circuit with fixed time slots, a silent sender leaves its turns unused.',
            'Give A and B six turns to share. Then silence B. Count how many times A sends under each rule.'
        ),
        'delay': (
            'Delay measures travel time. Throughput measures how much data arrives each second. Loss rate is the fraction of sent packets that fail to arrive.',
            'A packet takes time to process, wait in a queue, enter the link and cross it. A faster link shortens transmission time. The signal still has the same distance to travel.',
            'Send 100 Mb/s into a 10 Mb/s link for one second. How many megabits must wait or be dropped? Raise the link rate to 100 Mb/s and compare.'
        ),
        'layers': (
            'HTTP describes the request. TCP carries its bytes. IP guides packets across networks. The link layer builds local frames, and the physical layer sends signals.',
            'Encapsulation wraps data for delivery. Here TCP adds ports, IP adds addresses and Ethernet adds local addresses and an error check. The receiver unwraps them in reverse order.',
            'Compare the first hop with the next. Which addresses change when the router puts the same IP packet into a new frame?'
        ),
        'security-history': (
            'Someone listening on public Wi-Fi poses a threat. Sending a form as readable text creates a vulnerability. What could the listener learn?',
            'HTTPS uses TLS to encrypt data, detect changes and authenticate the server. The browser and server still handle readable data at the two ends.',
            'Look at the same message on the wire and on the laptop. Where can you read it? Why does the browser need access to the original text?'
        )
    },
    2: {
        'processes': (
            'A running program is a process. It asks the operating system for a socket, a software endpoint it can use to send and receive data.',
            'Many clients can reach TCP port 443 at once. The operating system keeps their connections separate by tracking both IP addresses and both port numbers.',
            'Two clients contact port 443 on the same server. Switch between them and find the part of the address pair that tells their connections apart.'
        ),
        'transport-choice': (
            'A missing byte can ruin a file. A late syllable can interrupt a call. The best way to deliver data depends on what the application can afford to lose or wait for.',
            'TCP delivers an ordered byte stream and retransmits missing data. UDP preserves message boundaries and leaves recovery to the application. QUIC adds reliable streams over UDP.',
            'Lose a piece of a file, then a piece of live audio. Which application should wait for a replacement? Which can keep going?'
        ),
        'http': (
            'HTTP defines requests and responses. A browser cache can store a photo. A cookie can carry a session ID so the site recognizes you on your next request.',
            'The browser sends the saved image tag (ETag) in If-None-Match. If the tag matches, the server replies 304 without the image. Otherwise, it sends 200 with the new image.',
            'Reload the photo. Predict which response carries image bytes when the tag matches, then change the image and try again.'
        ),
        'quic': (
            'A single page may need text, photos and scripts. HTTP/3 uses QUIC to carry them in separate streams within one secure connection.',
            'QUIC keeps each stream in order. A gap in the photo stream can leave the text stream free to deliver its bytes. Both streams still share connection capacity.',
            'A piece of the photo goes missing. Compare QUIC with one ordered TCP byte stream. In which case can the browser use the text immediately?'
        ),
        'dns': (
            'A browser needs an address for www.example.com. It asks a DNS resolver for a record. An A record supplies an IPv4 address. An AAAA record supplies an IPv6 address.',
            'A resolver can reuse a cached record while its time to live (TTL) lasts. With an empty cache, it can follow referrals from the root to .com and then to the domain’s name server.',
            'Compare Expired and Cached. With 42 seconds left on the record, how many upstream queries can the resolver skip?'
        ),
        'mail-cdn': (
            'A mail server stores messages for later retrieval. A content delivery network (CDN) caches popular files near viewers. What does each store, and who uses it later?',
            'SMTP transfers mail between servers. A CDN edge server checks its cache. If a usable copy is missing, it can fetch the file from the origin.',
            'Play the same video with a cache hit and a cache miss. When does the nearby server need to contact the original source?'
        ),
        'streaming': (
            'A streaming player downloads short pieces of video called segments. It keeps a few seconds ready in a buffer so playback can continue while the next segment arrives.',
            'The player compares download speed with the time left in its buffer. A smaller next segment can finish sooner, trading detail for continuous playback.',
            'Your player has 2 s buffered and a steady 4 Mb/s link. It needs the next 2 s segment in full. Which version arrives in time, 6 Mb/s or 3 Mb/s?'
        ),
        'programming': (
            'An echo server sends back what it receives. The client starts the conversation. Both programs use sockets to exchange data through the operating system.',
            'A TCP server binds to a port and listens. When a client connects, accept() returns a new socket. Either side may need several reads to collect one message.',
            'Send HELLO once. Compare a single read with two shorter reads. When does the server have all five bytes to echo back?'
        )
    },
    3: {
        'transport-model': (
            'Your computer can browse a page and look up a name at the same time. The transport layer helps the operating system deliver each reply to the right socket.',
            'The system checks the transport protocol and destination port. For an established TCP connection it also matches the local and remote addresses and ports.',
            'Switch between a web reply and a DNS reply. Follow the protocol and port numbers to the program that receives each one.'
        ),
        'udp': (
            'UDP carries separate messages called datagrams. It preserves their boundaries. Datagrams can arrive late, out of order, more than once or never.',
            'The destination port helps select a socket. A checksum can detect corruption. If a datagram disappears, the application decides whether to retry.',
            'Lose the DNS reply and watch the timer. Who starts a second request? Compare that with a reply that arrives on time.'
        ),
        'reliability': (
            'A sender can ask for confirmation that data arrived. That confirmation is an acknowledgment, or ACK. What if the data arrives but the ACK gets lost?',
            'A timeout can trigger a retry. The receiver recognizes a duplicate by its sequence number, acknowledges it again and delivers the data to the application only once.',
            'Lose the ACK for item 7. Count the copies that reach the receiver and the copies passed to the app. Then let the ACK through.'
        ),
        'tcp': (
            'TCP gives programs a stream of bytes in order. A program can write a whole block at once, even when the network needs several packets to carry it.',
            'TCP numbers bytes. A data segment starts at the position shown by its sequence number. A cumulative ACK names the next byte needed in order. Later bytes can wait in a buffer until the gap closes.',
            'Split 5,000 bytes using payload limits of 1,250 and 1,000 bytes. Count the segments. Must the receiving program read them in those same sizes?'
        ),
        'handshake': (
            'A TCP connection carries two streams, one in each direction. Either end can finish sending while it continues to receive.',
            'SYN, SYN-ACK and ACK synchronize the starting sequence numbers. FIN closes one sending direction after its data. A reset (RST) aborts the connection.',
            'The client finishes its request. Try a half-close, then an abort. Can the server still send a reply in both cases?'
        ),
        'congestion': (
            'A sender can overwhelm either the receiver or the network. Flow control protects the receiver’s buffer. Congestion control adjusts to conditions along the path.',
            'Take the smaller of the receive window (rwnd) and congestion window (cwnd). Subtract the bytes still in flight. If the result is zero or less, wait before sending more.',
            'With 12 KB in flight and a 20 KB limit, how much more can you send? Switch to a clear path and see which limit takes over.'
        ),
        'evolution': (
            'With Explicit Congestion Notification (ECN), a router can mark an ECN-capable packet to warn of congestion while still forwarding the data.',
            'With classic TCP ECN, the receiver echoes the mark in an ACK. The sender reduces its congestion window. This example halves it. Other algorithms can reduce it by a different amount.',
            'Start with room for eight segments and three already in flight. Compare the sender’s remaining allowance with and without an ECN mark.'
        )
    },
    4: {
        'overview': (
            'Every router makes a local decision. It checks the packet’s destination and uses its forwarding table to choose the next link. This work belongs to the data plane.',
            'A prefix is a sequence of leading address bits. If several installed routes match the destination, the longest prefix wins because it describes the smallest matching block.',
            'Follow two packets that match the same network prefix. Now fail a link. After the table updates, does the next packet take the same exit?'
        ),
        'router': (
            'A router reads a packet’s destination and chooses an output port. If packet A already needs that port, can the new packet leave immediately?',
            'Inside the router, a switching fabric connects inputs to outputs. Packets heading to different outputs may cross together. Two packets that need the same busy exit must take turns.',
            'Send A and B to the same output, then to separate outputs. Count how many turns they need. Where does B wait when A goes first?'
        ),
        'queues': (
            'A router holds packets in a queue when they arrive faster than the outgoing link can send them. A short burst can fit. A lasting overload eventually fills the available space.',
            'A scheduler picks the next packet to send. It can serve the oldest packet first or divide turns among traffic classes. The link still has a fixed capacity.',
            'Feed a 100 Mb/s link at 150 Mb/s, then at 80 Mb/s. Watch the queue for one second. When can the router catch up?'
        ),
        'ipv4': (
            'An IPv4 address has 32 bits, usually written as four numbers separated by dots. A packet carries both a source address and a destination address.',
            'The slash counts fixed bits from the left. In a /24, the first 24 bits identify the network. The last eight can vary, giving 2⁸ = 256 addresses.',
            'Keep the address fixed and change /24 to /16. Which part of the address stops identifying the network?'
        ),
        'nat-ipv6': (
            'Several home devices can share one public IPv4 address through network address translation (NAT). IPv6 offers a much larger address space, reducing the need to share.',
            'A home gateway can replace a private address and port with a public pair. It records the mapping so it can send each reply back to the right device.',
            'Two replies arrive at the same public IP address. Change the port from 40001 to 40002. Which device receives the second reply?'
        ),
        'match-action': (
            'A network device can inspect more than the destination address. A match-action rule names the fields to check and the action to take when they match.',
            'Rules can check the incoming port, protocol or destination service. The winning rule might forward the packet, change a field or drop it.',
            'Keep the destination fixed. Try SSH on TCP port 22 and web traffic on port 443. Which rule decides whether each request gets through?'
        ),
        'architecture': (
            'A file can cross Wi-Fi, fiber and Ethernet on one trip. IP gives these links a shared way to carry packets, so an app can work across all three.',
            'A Wi-Fi ACK confirms one local delivery. The receiving application checks whether the whole file arrived intact.',
            'Lose the second piece after the first hop. Which checks can still pass? Restore it and see when the receiver can confirm the complete file.'
        )
    },
    5: {
        'overview': (
            'When a link breaks, routers need a new path. The control plane learns about network changes and decides which routes to install. The data plane uses those routes.',
            'Routers exchange routes or receive updates from a controller. While updates spread, routers may briefly disagree. They converge when their routing decisions settle.',
            'Break the link through B, then restore it. Compare the direct path from A to C with the route through B. When does A change its next hop?'
        ),
        'algorithms': (
            'How can a router find a low-cost path? Link-state routing builds a map of the network. Distance-vector routing uses cost estimates from neighbors.',
            'In distance-vector routing, add the cost to a neighbor to its advertised cost to the destination. Compare the totals. The neighbor with the lowest total is the next hop.',
            'B first reports a cost of 4, then 9. Include the cost of reaching B. At which value does the direct route become cheaper?'
        ),
        'routing-lab': (
            'A direct link can cost more than two short links combined. Dijkstra’s algorithm finds the lowest total cost from one starting point when all link costs are nonnegative.',
            'Start at cost zero. Pick the unvisited node with the lowest known cost. Mark that cost final, then check whether going through this node shortens any neighbor’s path. Repeat.',
            'A to B costs 2. Change B to C from 3 to 9. Add the two costs and compare them with the direct route to C.'
        ),
        'ospf': (
            'OSPF is a link-state routing protocol. Routers in an area share a map of links and costs. Each computes the lowest-cost paths from its own position.',
            'A router advertises changes to its links. Other routers in the area pass the update along, refresh their maps and run the shortest-path calculation again.',
            'Raise the link cost from 3 to 9. Watch which router announces the change and when the next hop changes.'
        ),
        'bgp': (
            'An autonomous system (AS) is a network under a shared routing policy. BGP lets systems advertise reachable address prefixes and choose which routes to use.',
            'Here, higher local preference wins. If the preferences tie, the shorter AS path wins. One AS can contain many routers.',
            'Compare a customer route crossing three systems with a provider route crossing two. Try equal preference, then favor the customer. Which route wins each time?'
        ),
        'sdn': (
            'Suppose a campus wants the same guest access policy on many switches. Software-defined networking (SDN) lets a controller coordinate those decisions.',
            'The controller turns policy into rules for each switch. A switch can then handle matching packets locally without asking the controller about every arrival.',
            'Allow web traffic, then isolate the guest. Look for the first rule that changes. Does the same policy require identical output ports on every switch?'
        ),
        'icmp': (
            'When a router cannot forward a packet, it may send a message explaining why. The Internet Control Message Protocol (ICMP) carries this feedback.',
            'A router decrements IPv4 time to live (TTL) and drops a packet that reaches zero. An ICMP Time Exceeded reply can identify that router. Traceroute sends probes with increasing TTLs.',
            'Send three Echo Requests with increasing TTLs. Make router 2 stay silent. Does the probe with TTL 3 still get a reply?'
        ),
        'management': (
            'A router reports thousands of dropped packets. Are packets still being lost? A total records past events. Two readings show what changed in between.',
            'Configuration sets behavior. Telemetry reports observations. Subtract the first drop count from the second. Divide by the ten seconds between readings to find drops per second.',
            'Read port 3 at zero and ten seconds. How many new drops occurred? Repeat after the fix and compare the rates.'
        )
    },
    6: {
        'service': (
            'A link connects neighboring devices. To carry an IP packet across one link, the sender places it inside a local unit called a frame.',
            'The frame adds information such as local addresses and an error check. A router removes the incoming frame, checks the IP packet and builds a frame for the next link.',
            'Compare a Wi-Fi frame with an Ethernet frame. Which fields describe this hop? Which address still points to the final destination?'
        ),
        'errors': (
            'If one bit changes in transit, how can a receiver tell? Ethernet adds a frame check sequence (FCS), a short value calculated from the frame data.',
            'The sender computes a cyclic redundancy check (CRC). The receiver checks the incoming bits using the same rule. A mismatch reveals damage, though some error patterns can escape detection.',
            'Send an intact frame, then flip bit 4. Compare the received and calculated checks. What happens to the damaged frame?'
        ),
        'access': (
            'Two devices can interfere if they transmit on a shared channel at the same time. A multiple access protocol sets the rules for sharing that channel.',
            'Some systems assign turns. Others let devices compete for a turn. After a collision, choosing different random delays makes another collision less likely.',
            'Start both senders in the same slot. Watch their retry times. Then stagger their starts and count how many attempts each one needs.'
        ),
        'ethernet': (
            'A packet for a distant server carries the server’s IP address. On the first Ethernet link, the frame needs the local MAC address of the next hop.',
            'Your routing table identifies the next hop. If its MAC address is missing from the cache, ARP broadcasts a question on the LAN. The owner of that IPv4 address normally replies.',
            'Choose a remote server, then a local device. Whose MAC address goes on the frame for each trip?'
        ),
        'switch-lab': (
            'An Ethernet switch learns where devices are connected by watching frames arrive. Its table pairs each source MAC address with the port where it appeared.',
            'The switch learns from the source and looks up the destination. An unknown unicast goes to other eligible ports in the VLAN. A known one goes only to its port, unless it came from there.',
            'Send a frame from A to B, then let B reply. Why does the third port see the first frame but miss the reply?'
        ),
        'virtualization': (
            'Two teams can use one physical switch and still have separate local networks. A virtual LAN (VLAN) defines which ports belong to each group.',
            'A shared trunk link can carry frames for several VLANs. A tag identifies the group. The switch uses that group to decide which ports may receive the frame.',
            'Send a broadcast tagged VLAN 10, then VLAN 20. Which ports receive a copy? Watch how one tag changes the audience.'
        ),
        'datacenter': (
            'A search request can trigger many servers to reply to one collector. Even if each reply is small, the combined burst can overwhelm the last link. This is called incast.',
            'A data center can spread traffic over parallel paths. If those paths meet at one busy output, replies still compete for the same queue.',
            'Compare four workers replying together with two. When does the queue start to grow? Would more waiting space solve a lasting overload?'
        ),
        'journey': (
            'Opening a website depends on several earlier steps. Your device joins the network, obtains an address, looks up the site name and makes a connection.',
            'On this network, DHCP supplies an IPv4 address, gateway and DNS settings. DNS looks up the website’s address. The browser opens a secure connection and requests the page.',
            'Make DNS fail while Wi-Fi stays connected. Find the first step that cannot finish. Restore DNS and follow the request to the website.'
        )
    },
    7: {
        'wireless': (
            'A laptop can lose signal when a door closes, even if the laptop stays still. Wireless describes how data travels. Mobility describes a device changing location or its connection point.',
            'Distance, obstacles and reflections affect the signal that reaches a receiver. Nearby transmitters can add interference. A receiver has to distinguish the intended signal from this background.',
            'Keep the laptop still and add an obstacle. Watch the reading in dBm. A more negative number means less received power.'
        ),
        'physical': (
            'A radio symbol is one signal pattern. Two possible patterns can encode one bit. Four patterns can encode two bits, with one pattern for each pair from 00 to 11.',
            'Modulation maps bits to signal patterns. Coding adds extra information to help recover from errors. When noise rises, a radio can choose patterns that are easier to tell apart.',
            'Move the phone away from the tower. Count the signal levels before and after the change. How many bits does each symbol carry now?'
        ),
        'wifi': (
            'Joining Wi-Fi connects your phone to an access point. Loading a remote site by name also needs IP settings, a route and name resolution.',
            'When competing for airtime, a station listens and counts down a random backoff during idle slots. It freezes the counter when the channel gets busy and resumes after the required idle interval.',
            'Join Wi-Fi but withhold the DHCP lease that supplies IPv4 settings. What still works? Grant the lease and look for the next step that succeeds.'
        ),
        'ran': (
            'Phones in the same cell share radio resources. A 5G base station schedules which phone can use each block of time and radio frequencies.',
            'The scheduler considers demand and channel quality. A phone with a clearer signal may carry more bits in one block than a phone near the edge of the cell.',
            'Give A and B equal time and count the bits each receives. Then give A an extra block. What happens to the total and to B’s share?'
        ),
        'core': (
            'Before a phone can stream video over 5G, the mobile network checks its identity and sets up a data session. The 5G core coordinates these steps behind the radio link.',
            'Control functions handle registration, access and session setup. The User Plane Function (UPF) forwards application traffic between the radio network and external networks.',
            'Compare an authorized session with a denied one. At which step does the second attempt stop? Find the function that carries the video.'
        ),
        'mobility': (
            'During a call, your phone may leave one cell and enter another. A handover transfers the radio connection so the call can continue.',
            'The phone reports signal measurements. The network prepares the next cell and redirects traffic. Thresholds and timers help prevent rapid switching near a cell boundary.',
            'Move from tower A toward B. Which signal becomes stronger first? In this simplified model, watch when the call changes towers.'
        ),
        'other': (
            'A temperature sensor may send one reading an hour. A headset needs a steady supply of audio. Their radios have very different demands for power, range and delay.',
            'A sensor can wake briefly to send a reading and sleep between updates. A headset needs frequent opportunities to receive audio before playback runs out.',
            'Count the active slots for each device. If the headset slept as long as the sensor, what would you hear?'
        )
    },
    8: {
        'goals': (
            'Think of an online gradebook. Confidentiality limits who can read marks. Integrity protects them from unauthorized changes. Availability keeps the service accessible when needed.',
            'Authentication checks who signed in. Authorization checks what that person can do. A student can view a grade while only the instructor can edit it.',
            'Sign in as a student, then as a teacher. Both accounts are valid. Which one has permission to open the answer key?'
        ),
        'crypto': (
            'Two parties can use a shared secret key to protect messages. A public and private key pair also lets someone prove they signed a message while keeping the signing key private.',
            'A signer uses a private key to create a digital signature. A reader checks the signature against the message using a trusted public key. Encryption is a separate step that keeps content private.',
            'The reader has the publisher’s public key. Try to verify a signature, then try to sign. Which operation needs the publisher’s private key?'
        ),
        'integrity': (
            'A digest is a short value computed from a file. Comparing it with a trusted reference helps detect changes. The source of that reference matters.',
            'If the file and digest come from the same untrusted source, they can agree even when the file is wrong. A publisher’s signature gives you evidence you can check with a trusted public key.',
            'Verify the same download with a digest alone and then with a trusted key. Which check ties the file to its publisher?'
        ),
        'authentication': (
            'A service needs evidence that you control your credential now. How can it distinguish a fresh sign-in from an old response sent again?',
            'The service sends a fresh challenge. The device uses its credential to produce a response tied to that challenge. The service verifies the proof for this session.',
            'The service issues challenge R2. Compare a saved reply to R1 with a fresh reply to R2. Which one belongs to this sign-in?'
        ),
        'email': (
            'Email can sit on a server long after the sender disconnects. To know who can read it, check where encryption begins and ends.',
            'Transport Layer Security (TLS) protects a connection to a mail server. With end-to-end encryption, the sender protects the message itself for the intended reader.',
            'Pause at the mailbox. Compare transport protection with an encrypted message. Which version keeps the message body private from the mail provider?'
        ),
        'tls': (
            'HTTPS uses TLS to protect a connection to a website. The browser checks whether the server can prove its identity for the hostname you requested.',
            'The browser checks the certificate’s trust chain, validity and site name. The server proves it holds the matching private key. The handshake establishes keys to protect application data.',
            'Request news.example. Compare a certificate for another site with one for the requested name. Why should the browser stop on a mismatch?'
        ),
        'ipsec': (
            'A site-to-site VPN can connect two offices over the internet. With IPsec, gateways can protect packets while they cross the network between offices.',
            'The sending gateway wraps the original packet in a protected packet for the remote gateway. That gateway checks it, removes the wrapper and forwards the original packet locally.',
            'Find the endpoints of the tunnel. Now add HTTPS. Which parts of the trip from the computer to the site gain protection?'
        ),
        'wireless-security': (
            'A protected Wi-Fi or cellular link secures the radio hop. Your request usually crosses more links before reaching the website. Which protection travels farther?',
            'The access network checks credentials and sets up radio protection. HTTPS adds a separate encrypted connection between your browser and the website.',
            'Follow the request past the Wi-Fi access point. Switch on HTTPS. Which protection continues all the way to the website?'
        ),
        'operations': (
            'A guest should be able to visit a public website without gaining access to the campus administration network. Segmentation separates services with different access needs.',
            'A firewall applies rules to traffic crossing a boundary. Monitoring helps operators notice unusual activity and investigate which rule allowed or blocked a request.',
            'Keep the same guest device and change the destination from the admin network to the public web. Find the rule that changes the outcome.'
        )
    }
}
