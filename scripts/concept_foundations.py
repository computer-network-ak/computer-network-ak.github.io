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
            'Wi-Fi links your laptop to a home gateway. An internet service provider (ISP) connects that gateway to the wider internet.',
            'Your ISP can exchange traffic directly with another network through peering, or pay a transit provider to carry it onward.',
            'Fiber carries 50 Mb/s. Lower Wi-Fi from 100 to 12 Mb/s. Which link now limits the upload?'
        ),
        'switching': (
            'Packet switching shares a link as data arrives. Circuit switching reserves capacity for each session, even during pauses.',
            'A packet switch can give a free turn to any waiting sender. A fixed circuit slot stays reserved even when its sender is silent.',
            'Silence B. How many of the six turns can A use under each rule?'
        ),
        'delay': (
            'Delay is the time a packet takes to arrive. Throughput measures data delivered per second. Loss rate measures the fraction of packets that never arrive.',
            'Transmission time depends on packet size and bit rate. Propagation time depends on distance and signal speed. Processing and queueing add further delay.',
            'Send 100 Mb/s into a 10 Mb/s link for one second. How much waits? Raise the output to 100 Mb/s and compare.'
        ),
        'layers': (
            'Here HTTP describes a request, TCP carries bytes and IP routes packets. The link layer builds frames. The physical layer sends signals.',
            'Encapsulation adds information at each layer. TCP adds ports, IP adds addresses and Ethernet adds local addresses and an error check. The receiver reverses these steps.',
            'Follow the packet through the router. Which addresses change in the new frame?'
        ),
        'security-history': (
            'A listener on public Wi-Fi poses a threat. Sending a form in readable text creates a vulnerability the listener could exploit.',
            'HTTPS uses TLS to protect data in transit and verify the server. A device can also block unapproved apps before they run.',
            'Compare the message on the wire and on the laptop. Where can you read it?'
        ),
    },
    2: {
        'processes': (
            'A process is a running program. It sends and receives data through a socket, an endpoint provided by the operating system.',
            'An IP address identifies the destination. TCP uses a port to reach a service. Each connection has a pair of IP addresses and ports.',
            'Both clients connect to port 443 on the same server. Which number distinguishes their connections?'
        ),
        'transport-choice': (
            'A file needs every byte. Live audio needs each sound on time. These priorities shape how an app handles loss.',
            'TCP retries missing data and delivers bytes in order. UDP preserves message boundaries and leaves recovery to the app. QUIC provides reliable streams over UDP.',
            'Lose the second piece of a file, then of a live call. Which app can skip the gap?'
        ),
        'http': (
            'HTTP pairs a request with a response. A cache can save a photo for reuse. A cookie can identify your session on later requests.',
            'A GET requests a resource. Here, 200 OK returns the photo and 404 means it was missing. A cached photo can also have a version tag called an ETag.',
            'The browser sends its ETag in If-None-Match. Compare an unchanged photo with an updated one. Which response carries the image?'
        ),
        'quic': (
            'HTTP/3 uses QUIC to carry a page’s text, photos and other resources in separate streams on one secure connection.',
            'QUIC orders bytes within each stream. A gap delays later bytes in that stream. Independent streams can still deliver data, though they share capacity.',
            'Part A2 of a photo goes missing. Compare TCP and QUIC. Which browser can display the text first?'
        ),
        'dns': (
            'DNS maps names to records. For www.example.com, an A record supplies an IPv4 address and an AAAA record supplies an IPv6 address.',
            'A resolver follows referrals from the root to .com to the domain’s authoritative server. It can reuse cached records until their time to live (TTL) expires.',
            'A cached answer has 42 seconds left. How many upstream queries does it save compared with an expired answer?'
        ),
        'mail-cdn': (
            'A mail server stores messages until readers fetch them. A content delivery network (CDN) caches files near viewers to shorten downloads.',
            'SMTP transfers mail to the recipient’s server. The server keeps the message in a mailbox, so the recipient can read it later.',
            'Play a video with a cache hit, then a miss. When must the CDN fetch the segment from the origin server?'
        ),
        'streaming': (
            'A player downloads video in short segments. Its buffer holds upcoming video so playback can continue during the next download.',
            'Playback uses one second of buffered video per second. If downloads fall behind, the player can request a lower bitrate to reduce segment size.',
            'You have 2 seconds buffered on a 4 Mb/s link. Which bitrate delivers the next 2 seconds in time, 6 or 3 Mb/s?'
        ),
        'programming': (
            'An echo server returns the bytes it receives. The client starts the exchange. Both programs use sockets.',
            'A TCP server binds to a port and listens. When a client connects, accept() returns a new socket for that connection.',
            'Send HELLO once. How many reads might the server need to collect all five bytes?'
        ),
    },
    3: {
        'transport-model': (
            'A browser and a DNS resolver can share one device. The transport layer directs incoming data to the right socket.',
            'The operating system checks the transport protocol and destination port. For an established TCP connection, it matches both IP addresses and both ports.',
            'Switch from a web reply to a DNS reply. Which protocol and port lead to each program?'
        ),
        'udp': (
            'UDP sends separate messages called datagrams. They can arrive late, out of order, more than once or never.',
            'A port helps identify the receiving socket. A failed UDP checksum causes the receiver to discard the datagram. The application decides whether to retry.',
            'Lose a DNS reply. Who starts a second request when the timer expires?'
        ),
        'reliability': (
            'An acknowledgment (ACK) confirms delivery. A timeout can trigger a retry. Sequence numbers help the receiver recognize duplicates.',
            'When frame 2 is lost, Go-Back-N resends the outstanding frames from 2 onward. Selective Repeat keeps later frames and retries only the missing one here.',
            'Lose the ACK for item 7. How many copies reach the receiver? How many reach the app?'
        ),
        'tcp': (
            'TCP delivers an ordered byte stream. One application write can span several segments, and one read can combine bytes from several segments.',
            'TCP numbers bytes. A segment’s sequence number locates its first data byte here. A cumulative ACK names the next byte needed in order.',
            'Split 5,000 bytes into payloads of 1,250 or 1,000 bytes. Does changing segment size change the app’s reads?'
        ),
        'handshake': (
            'TCP carries bytes in both directions. Each side chooses its own starting sequence number and can finish sending independently.',
            'Each SYN uses one sequence number. The peer acknowledges the next number it expects. The third message confirms the server’s SYN.',
            'A FIN ends one sending direction. A reset (RST) aborts the connection. In which case can the server still reply?'
        ),
        'congestion': (
            'Flow control protects the receiver’s buffer. Congestion control limits how much data the sender puts into the network.',
            'TCP Reno retries after three duplicate ACKs. Here, half the four segments in flight gives a target of two. Reno temporarily adds one per duplicate ACK, allowing five during recovery.',
            'Take the smaller of the receive window and congestion window. Subtract the 12 KB in flight. How much more can you send?'
        ),
        'evolution': (
            'Explicit Congestion Notification (ECN) lets a router warn of congestion by marking a packet it still forwards.',
            'A router sets CE on a packet. The receiver echoes it with ECE. The sender reduces its window and sets CWR on the next new data segment.',
            'Eight segments fit and three are in flight. How many more fit with and without an ECN mark?'
        ),
    },
    4: {
        'overview': (
            'The data plane forwards packets. At each router, the destination IP address selects an outgoing link from the forwarding table.',
            'A prefix is a set of leading address bits. The longest matching prefix wins because it describes the most specific destination block.',
            'Two packets match the same prefix. After a link fails and the table updates, which exit does the next packet use?'
        ),
        'router': (
            'A router sends each packet toward an output port. If another packet is using that output, the new arrival may have to wait.',
            'The switching fabric connects inputs to outputs. In this crossbar, each input has a row and each output has a column. Their intersection connects them.',
            'Send A and B to the same output, then to separate outputs. How many turns does each case take?'
        ),
        'queues': (
            'A queue holds packets when arrivals outpace the outgoing link. A short burst may fit. Sustained overload eventually fills the buffer.',
            'First in, first out (FIFO) serves packets in arrival order. Round robin alternates among active queues. Neither changes the link rate.',
            'Feed a 100 Mb/s link at 150 Mb/s, then 80 Mb/s. When can the queue drain?'
        ),
        'ipv4': (
            'An IPv4 address has 32 bits, written as four decimal numbers separated by dots. An IP packet carries source and destination addresses.',
            'The slash gives the number of network bits. A /24 leaves eight host bits, or 256 addresses. A /26 leaves six, giving 64 addresses.',
            'Switch from /24 to /16 without changing the IP address. Which eight bits stop identifying the network?'
        ),
        'nat-ipv6': (
            'Network address translation (NAT) lets home devices share a public IPv4 address. IPv6’s larger address space reduces the need for sharing.',
            'The gateway replaces a private source IP and port with a public pair. It saves the mapping to reverse the translation for replies.',
            'Keep the public IP fixed. Switch the reply port from 40001 to 40002. Which device receives it?'
        ),
        'match-action': (
            'A match-action rule tells a device which packet fields to check and what to do when they match.',
            'A rule can check the protocol, port or address, then forward, edit or drop a packet. A match can also increment a counter.',
            'Try SSH on TCP port 22 and web traffic on port 443. Which rule handles each request?'
        ),
        'architecture': (
            'IP lets one packet travel across different types of links. Each link carries the packet in its own frame.',
            'A Wi-Fi acknowledgment confirms one hop. If it never arrives, the sender may retry. Only the destination can check the entire received file.',
            'Lose part 2 after the first hop. Which checks still pass? Restore it and compare the two photos.'
        ),
    },
    5: {
        'overview': (
            'The control plane learns which paths are available and installs routes. The data plane uses those routes to forward packets.',
            'Routers share updates and recalculate their next hops. They may briefly disagree. Routing converges when their decisions settle.',
            'Break the link from B to C, then restore it. When does A change its next hop?'
        ),
        'algorithms': (
            'Link-state routing builds a network map. Distance-vector routing uses neighbors’ estimates of the cost to a destination.',
            'To evaluate a route through B, add the cost of reaching B to B’s advertised cost. Compare that sum with the alternatives.',
            'B reports a cost of 4, then 9. Include the link to B. When is the direct route cheaper?'
        ),
        'routing-lab': (
            'A route with more hops can cost less. Dijkstra’s algorithm finds minimum-cost paths from one source when link costs are nonnegative.',
            'Start at cost zero. Finalize the nearest unsettled node. Update its neighbors if going through it costs less. Repeat for reachable nodes.',
            'A–B costs 2. Raise B–C from 3 to 9. How does the route through B compare with the direct route?'
        ),
        'ospf': (
            'OSPF routers in an area share a map of links and costs. Each router calculates the cheapest paths from its own location.',
            'A router advertises link changes in numbered updates. Neighbors pass newer information along and ignore stale copies. A changed map can trigger a new calculation.',
            'Raise the B–C cost from 3 to 9. Which router announces the change, and where does A send traffic next?'
        ),
        'bgp': (
            'An autonomous system (AS) is a network with a common routing policy. BGP lets these networks advertise routes to IP prefixes.',
            'A router normally rejects a path containing its own AS. Among eligible routes here, higher local preference wins. A shorter AS path breaks a tie.',
            'Compare a three-AS customer path with a two-AS provider path. What changes when both get equal preference?'
        ),
        'sdn': (
            'Software-defined networking (SDN) lets a controller coordinate policies across switches, such as which services campus guests may reach.',
            'The controller translates policy into rules for each switch. Switches then handle matching packets locally.',
            'Allow web traffic, then isolate the guest. Do both switches need identical rules to enforce the same policy?'
        ),
        'icmp': (
            'The Internet Control Message Protocol (ICMP) carries diagnostic messages. A router can use it to explain why a packet could go no farther.',
            'Each router reduces IPv4 time to live (TTL). At zero, it drops the packet and can return ICMP Time Exceeded. Traceroute increases TTL to reveal successive hops.',
            'Send three probes with increasing TTLs. If router 2 stays silent, can the third probe still get a reply?'
        ),
        'management': (
            'A drop counter includes past losses. To see whether loss continues, compare readings taken at different times.',
            'Configuration changes device behavior. Telemetry reports what happened. Divide the increase in drops by elapsed seconds to find the drop rate.',
            'Read port 3 ten seconds apart. How many packets were lost per second before and after the fix?'
        ),
    },
    6: {
        'service': (
            'A frame carries an IP packet across one link between neighboring devices.',
            'The sender adds a local header and an error check. A router removes the incoming frame and builds a new one for the next link.',
            'Compare Wi-Fi and Ethernet frames. Which addresses describe the hop, and which identify the final destination?'
        ),
        'errors': (
            'The sender adds check bits so a receiver can detect damage. Ethernet stores the result of a cyclic redundancy check (CRC) in the frame check sequence (FCS).',
            'Even parity adds one bit to make the number of ones even. Flipping one bit breaks parity. Flipping two can go undetected.',
            'Now try Ethernet’s CRC. Flip bit 4 and compare the received and calculated FCS. What happens to the frame?'
        ),
        'access': (
            'Two devices transmitting at once can interfere on a shared channel. A multiple access protocol sets the rules for taking turns.',
            'Fixed slots reserve turns for each sender. A token grants permission to transmit. An idle sender can pass the token along.',
            'After a collision, senders wait a random time before retrying. How many attempts do they need if they start in separate slots?'
        ),
        'ethernet': (
            'For a remote server, the IP packet names the server. The Ethernet frame names the next device on the local network.',
            'Routing selects the next hop. If its MAC address is unknown, ARP broadcasts a request on the LAN. The owner of that IPv4 address normally replies.',
            'Choose a remote server, then a local peer. Whose MAC address goes on each frame?'
        ),
        'switch-lab': (
            'A switch learns where devices are by pairing each frame’s source MAC address with its arrival port.',
            'The switch looks up the destination. It floods an unknown unicast to other eligible VLAN ports. A known destination on another port gets one copy.',
            'A sends to B, then B replies. Why does the third port see only the first frame?'
        ),
        'virtualization': (
            'A virtual LAN (VLAN) groups switch ports into one broadcast domain. Different groups can share a physical switch.',
            'A VLAN tag identifies a group on a shared trunk. An overlay carries a frame inside another packet across an underlying network.',
            'Change the broadcast tag from VLAN 10 to VLAN 20. Which ports get a copy each time?'
        ),
        'datacenter': (
            'Many servers may reply to one request at once. This burst, called incast, can overwhelm the final link to the collector.',
            'Parallel paths can spread the load. If too many flows take the same path, one link can fill while another sits idle.',
            'Compare four workers replying at once with two. Can a larger queue solve a lasting overload?'
        ),
        'journey': (
            'To open a website, your device needs network access, IP settings, the server’s address and a connection to it.',
            'Here DHCP provides IPv4 settings. DNS supplies the website’s address. The browser then requests the page over HTTPS.',
            'Make DNS fail while Wi-Fi stays connected. Where does loading stop? Restore DNS and follow the request.'
        ),
    },
    7: {
        'wireless': (
            'Closing a door can weaken Wi-Fi even if the laptop stays still. Wireless describes the link. Mobility describes movement or a change of access point.',
            'Distance, obstacles and reflections affect received power. Noise and interference make it harder to distinguish the intended signal.',
            'Keep the laptop still and add an obstacle. How does received power change? A more negative dBm reading means less power.'
        ),
        'physical': (
            'A symbol is a signal pattern. Two possible patterns encode one bit per symbol. Four patterns can encode two bits, from 00 to 11.',
            'Modulation maps bits to signal patterns. Here the receiver reads positive samples as 1 and negative samples as 0. Noise can push a sample across zero.',
            'Move the phone farther away. Count the signal levels. How many bits can each symbol carry now?'
        ),
        'wifi': (
            'Joining Wi-Fi connects your phone to an access point. Opening a remote site by name also requires IP settings, a route and name resolution.',
            'A station listens and counts down a random backoff during idle slots. It freezes the counter on a busy channel and resumes after the required idle interval.',
            'Join Wi-Fi without a DHCP lease. What works before the phone gets its IPv4 settings?'
        ),
        'ran': (
            'Phones in a cell share radio resources. A 5G base station assigns each phone blocks of time and frequencies.',
            'A scheduler considers demand and channel quality. A phone with a clearer signal may carry more bits per block.',
            'Give A and B equal time, then give A an extra block. How do total bits and B’s share change?'
        ),
        'core': (
            'Before streaming over 5G, a phone registers with the network and requests a data session. The mobile core coordinates these steps.',
            'Control functions manage access and set up the session. The User Plane Function (UPF) forwards application traffic between the radio network and other networks.',
            'Compare an authorized session with a denied one. Which step stops the video from reaching the phone?'
        ),
        'mobility': (
            'A handover moves a phone’s radio connection to another cell so a call can continue as the user moves.',
            'Measurements help the network choose a new cell. A mobility anchor can keep the phone’s IP address stable while traffic switches paths.',
            'Move toward tower B. Does the call switch towers as soon as B’s signal becomes stronger?'
        ),
        'other': (
            'An hourly temperature reading can wait. Headset audio needs steady delivery. Each device balances power use against delay.',
            'A sleeping radio saves energy. An incoming message may have to wait until the radio wakes.',
            'Compare active slots. What would you hear if the headset slept as long as the sensor?'
        ),
    },
    8: {
        'goals': (
            'In a gradebook, confidentiality limits who can read grades. Integrity protects grades from unauthorized changes. Availability keeps the service accessible.',
            'Encryption protects private records. Message authentication helps detect edits. Access controls determine who may read or change a record.',
            'Authentication checks identity. Authorization checks permissions. Both users can sign in. Who can open the answer key?'
        ),
        'crypto': (
            'A shared secret can protect messages. A signing key pair lets one party sign with a private key and others verify with a trusted public key.',
            'A server can prove its identity with a digital signature. Shared session keys then protect the data exchanged over the connection.',
            'You have the publisher’s public key. Can you verify a signature? Can you create one for the publisher?'
        ),
        'integrity': (
            'A digest is a short value computed from a file. Comparing it with a trusted reference helps detect changes.',
            'A changed file can come with its own matching digest. A signature checked with the publisher’s trusted public key ties the signed data to that key.',
            'Compare a digest from the download site with a verified publisher signature. Which gives evidence of origin?'
        ),
        'authentication': (
            'A login must prove you control your credential now. A saved response from an earlier login should fail.',
            'The service sends a fresh challenge. The device uses its credential to produce a response bound to that challenge and session.',
            'The current challenge is R2. Compare a saved reply to R1 with a fresh reply to R2. Which passes?'
        ),
        'email': (
            'Email can remain on a server for years. Who can read a stored message depends on where encryption begins and ends.',
            'A signature helps verify the sender and detect changes. Encryption keeps content private. A message can use both.',
            'Mail TLS protects a connection. End-to-end encryption protects the message itself. Which keeps the stored body private from the mail provider?'
        ),
        'tls': (
            'HTTPS uses TLS to protect web traffic. The browser checks the server’s identity for the requested hostname.',
            'The browser checks the certificate chain, validity period and hostname. The server proves it holds the matching private key. Both sides establish traffic keys.',
            'Request news.example. What should the browser do if the certificate names a different site?'
        ),
        'ipsec': (
            'An IPsec tunnel can connect two offices. Their gateways protect packets as they cross the internet.',
            'The sending gateway checks its policy and wraps matching packets for the remote gateway. The receiving gateway verifies and unwraps them before forwarding.',
            'Find both tunnel endpoints. Add HTTPS. Which parts of the trip gain protection?'
        ),
        'wireless-security': (
            'Wi-Fi and cellular security protect the radio link. A request may cross several more links before reaching a website.',
            'The access network checks credentials and establishes radio protection. HTTPS protects a separate connection between browser and website.',
            'Follow the request beyond the Wi-Fi access point. What changes when you add HTTPS?'
        ),
        'operations': (
            'Segmentation separates services with different access needs. A campus can give guests web access while keeping administrative systems private.',
            'A firewall applies rules to traffic crossing a boundary. Logs help operators identify the rule that allowed or blocked a request.',
            'Keep the guest device fixed. Switch from the admin network to the public web. Which rule changes the outcome?'
        ),
    },
}
