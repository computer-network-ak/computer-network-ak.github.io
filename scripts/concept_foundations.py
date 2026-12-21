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
            'A request can travel by radio to the gateway, then by light through a fiber cable. Your provider passes traffic to other networks when the destination lies beyond its own.',
            'The fiber link carries 50 Mb/s. Change Wi-Fi from 100 to 12 Mb/s. Which link now limits the transfer?'
        ),
        'switching': (
            'A video call and a download can share a link. Packet switching gives each waiting packet a turn. Circuit switching reserves capacity for each conversation.',
            'A packet switch picks another waiting packet whenever the link is free. In a circuit with fixed time slots, a silent sender leaves its turns unused.',
            'Give A and B six turns to share. Then silence B. Count how many times A sends under each rule.'
        ),
        'delay': (
            'Delay is the time it takes data to reach a destination. Throughput is the amount delivered each second. Packet loss is the fraction of sent packets that never arrive.',
            'A router takes time to read each packet. The packet may wait in a queue, then takes time to enter the link and travel across it. A full queue can force a drop.',
            'A sender offers 100 megabits each second. The exit carries only 10. How much data must wait or be dropped in one second? Now widen the exit.'
        ),
        'layers': (
            'Five layers share the work of loading a page. The application asks for content. Transport serves the right program. IP routes packets. The link and physical layers carry them to the next device.',
            'Each layer adds the information it needs. This wrapping is called encapsulation. The receiver reads and removes the wrappers to recover the original message.',
            'Compare the first hop with the next. Which addresses change when the router puts the same IP packet into a new frame?'
        ),
        'security-history': (
            'Imagine someone reading your messages on public Wi-Fi. That risk is a threat. Sending private text without protection leaves a weakness they could exploit.',
            'Encryption hides content in transit. Authentication helps you check who is at the other end. Software updates fix known weaknesses on your device.',
            'Look at the same message on the wire and on the laptop. Where can you read it? Why does the browser need access to the original text?'
        )
    },
    2: {
        'processes': (
            'A running program is a process. It asks the operating system for a socket, a software endpoint it can use to send and receive data.',
            'A web server listens on a port. For each TCP connection, the system tracks both endpoints, including their IP addresses and ports. This keeps simultaneous conversations separate.',
            'Two clients contact port 443 on the same server. Switch between them and find the part of the address pair that tells their connections apart.'
        ),
        'transport-choice': (
            'A missing byte can ruin a file. A late syllable can interrupt a call. The best way to deliver data depends on what the application can afford to lose or wait for.',
            'TCP delivers bytes in order and retries missing data. UDP sends separate messages and leaves recovery to the app. QUIC uses UDP to carry multiple reliable streams.',
            'Lose a piece of a file, then a piece of live audio. Which application should wait for a replacement? Which can keep going?'
        ),
        'http': (
            'HTTP sets the rules for asking a server for content. A browser can save a response in its cache. A cookie can help a site recognize a returning session.',
            'A browser can ask whether its saved copy is current. The server checks the version and replies with a status code. It sends fresh content if the copy has changed.',
            'Reload the photo with and without an update. Compare 304 and 200. Which response carries the image itself?'
        ),
        'quic': (
            'A single page may need text, photos and scripts. HTTP/3 uses QUIC to carry them in separate streams within one secure connection.',
            'QUIC tracks missing bytes for each stream. It can deliver complete data from one stream while another waits for a retry. All streams still share the connection’s capacity.',
            'A piece of the photo goes missing. Compare QUIC with one ordered TCP byte stream. In which case can the browser use the text immediately?'
        ),
        'dns': (
            'You type a website name. Your device needs an address. The Domain Name System (DNS) lets it look up records for that name.',
            'A resolver checks its saved records first. If needed, it follows referrals from the root to the domain’s authoritative server, which publishes the answer.',
            'Look up the IPv4 address for www.example.com. Compare an expired record with a cached one. How many outside queries does the second lookup save?'
        ),
        'mail-cdn': (
            'A mail server holds a message until you read it. A content delivery network (CDN) stores copies of popular files closer to viewers. Both let you retrieve content later.',
            'Mail servers use SMTP to pass messages along. A CDN checks a nearby server for a usable copy. If none is available, it fetches the file from another server.',
            'Play the same video with a cache hit and a cache miss. When does the nearby server need to contact the original source?'
        ),
        'streaming': (
            'A streaming player downloads short pieces of video called segments. It keeps a few seconds ready in a buffer so playback can continue while the next segment arrives.',
            'The player estimates download speed and checks the buffer. If time is running out, it can choose a smaller version of the next segment and trade some detail for smoother playback.',
            'You have two seconds buffered and a 4 Mb/s link. Try a two-second segment at 6 Mb/s, then at 3 Mb/s. Which one arrives before the buffer empties?'
        ),
        'programming': (
            'An echo server sends back what it receives. The client starts the conversation. Both programs use sockets to exchange data through the operating system.',
            'The server binds to a port, listens and accepts a connection. The client connects and sends bytes. Each side may need several reads to collect a complete message.',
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
            'UDP sends one message at a time. Each message, called a datagram, keeps its boundaries. Datagrams can arrive late, out of order or never at all.',
            'Ports identify the endpoints. A checksum helps detect damage. If the receiver discards a damaged message, UDP leaves the decision to retry to the application.',
            'Lose the DNS reply and watch the timer. Who starts a second request? Compare that with a reply that arrives on time.'
        ),
        'reliability': (
            'A sender can ask for confirmation that data arrived. That confirmation is an acknowledgment, or ACK. What if the data arrives but the ACK gets lost?',
            'A timer tells the sender when to retry. A sequence number lets the receiver recognize a repeated piece, acknowledge it again and deliver it to the app only once.',
            'Lose the ACK for item 7. Count the copies that reach the receiver and the copies passed to the app. Then let the ACK through.'
        ),
        'tcp': (
            'TCP gives programs a stream of bytes in order. A program can write a whole block at once, even when the network needs several packets to carry it.',
            'TCP labels each segment with the position of its first byte. The receiver can spot gaps, hold later bytes and deliver a continuous stream after recovery.',
            'Split 5,000 bytes into segments of 1,250 bytes, then 1,000. Does the receiving program have to read the data in those same sizes?'
        ),
        'handshake': (
            'A TCP connection carries two streams, one in each direction. Either end can finish sending while it continues to receive.',
            'The SYN, SYN-ACK and ACK exchange sets starting sequence numbers. A FIN ends one direction after its data. A reset (RST) aborts the connection.',
            'The client finishes its request. Try a half-close, then an abort. Can the server still send a reply in both cases?'
        ),
        'congestion': (
            'A sender can overwhelm either the receiver or the network. Flow control protects the receiver’s buffer. Congestion control adjusts to conditions along the path.',
            'TCP tracks two limits called windows. Take the smaller of the receiver and congestion windows, then subtract the data already sent but still awaiting confirmation.',
            'With 12 KB in flight and a 20 KB limit, how much more can you send? Switch to a clear path and see which limit takes over.'
        ),
        'evolution': (
            'A growing queue can warn a sender about congestion before any packets are lost. Explicit Congestion Notification (ECN) lets a router mark packets to signal that pressure.',
            'When both ends support ECN, the receiver reports the mark to the sender. The sender adjusts its congestion window. The size of that adjustment depends on the algorithm.',
            'Start with room for eight segments and three already in flight. Compare the sender’s remaining allowance with and without an ECN mark.'
        )
    },
    4: {
        'overview': (
            'Every router makes a local decision. It checks the packet’s destination and uses its forwarding table to choose the next link. This work belongs to the data plane.',
            'Each table entry describes a group of addresses with the same starting bits, called a prefix. If several entries match, the router uses the longest matching prefix.',
            'Follow two packets that match the same network prefix. Now fail a link. After the table updates, does the next packet take the same exit?'
        ),
        'router': (
            'Two packets arrive at once. Can both leave immediately? A router reads each destination, chooses an output port and checks whether that port is free.',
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
            'The number after the slash counts the leading bits in a network prefix. A /24 fixes three groups of eight bits. The last eight bits can vary within that network.',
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
            'A Wi-Fi acknowledgment confirms one local delivery. Only the receiving application can check that the whole file arrived and is usable.',
            'Lose the second piece after the first hop. Which checks can still pass? Restore it and see when the receiver can confirm the complete file.'
        )
    },
    5: {
        'overview': (
            'When a link breaks, routers need a new path. The control plane learns about network changes and decides which routes to install. The data plane uses those routes.',
            'Routers exchange reachability information or receive updates from a controller. While updates spread, different routers may briefly disagree about the best path.',
            'Break the link through B, then restore it. Compare the direct path from A to C with the route through B. When does A change its next hop?'
        ),
        'algorithms': (
            'How can a router find a low-cost path? Link-state routing builds a map of the network. Distance-vector routing uses cost estimates from neighbors.',
            'For each neighbor, add the cost of reaching it to its advertised cost for the rest of the path. Compare the totals to choose a next hop.',
            'B first reports a cost of 4, then 9. Include the cost of reaching B. At which value does the direct route become cheaper?'
        ),
        'routing-lab': (
            'A direct link can cost more than two short links combined. Dijkstra’s algorithm finds the lowest total cost from one starting point when all link costs are nonnegative.',
            'Start at cost zero. Select the closest unsettled node, finalize its cost and check whether going through it improves the route to any neighbor. Repeat.',
            'A to B costs 2. Change B to C from 3 to 9. Add the two costs and compare them with the direct route to C.'
        ),
        'ospf': (
            'OSPF lets routers within one organization learn how links connect. Each router uses that information to calculate its own routes.',
            'A router advertises changes to its links. Other routers in the area pass the update along, refresh their maps and run the shortest-path calculation again.',
            'Raise the link cost from 3 to 9. Watch which router announces the change and when the next hop changes.'
        ),
        'bgp': (
            'The internet connects networks run by different organizations. They use BGP to advertise which address groups they can reach and to choose routes that fit their policies.',
            'A network can assign a higher local preference to customer routes. If those preferences and earlier criteria tie, the route through fewer independent networks can win.',
            'Compare a three-hop customer path with a two-hop provider path. Give both the same priority, then favor the customer. Which route wins each time?'
        ),
        'sdn': (
            'Suppose a campus wants the same guest access policy on many switches. Software-defined networking (SDN) lets a controller coordinate those decisions.',
            'The controller turns policy into rules for each switch. A switch can then handle matching packets locally without asking the controller about every arrival.',
            'Allow web traffic, then isolate the guest. Look for the first rule that changes. Does the same policy require identical output ports on every switch?'
        ),
        'icmp': (
            'When a router cannot forward a packet, it may send a message explaining why. The Internet Control Message Protocol (ICMP) carries this feedback.',
            'Each router reduces an IPv4 packet’s time to live (TTL). At zero, it discards the packet and may report that time expired. Traceroute increases the starting TTL to reveal successive hops.',
            'Make one router stay silent. Can a later hop still reply? A missing reply alone does not tell you where traffic stopped.'
        ),
        'management': (
            'A router reports thousands of dropped packets. Are packets still being lost? A total records past events. Two readings show what changed in between.',
            'Configuration sets how a device behaves. Telemetry reports what happened. To find drops per second, subtract the earlier counter from the later one and divide by elapsed seconds.',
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
            'An IP address names the destination across networks. An Ethernet frame also needs the local hardware address, called a MAC address, of the next device.',
            'For a local IPv4 destination, your device looks up the peer. For a remote destination, it looks up the gateway. ARP asks which MAC address belongs to that next-hop IP.',
            'Choose a remote server, then a local device. Whose MAC address goes on the frame for each trip?'
        ),
        'switch-lab': (
            'An Ethernet switch learns where devices are connected by watching frames arrive. Its table pairs each source MAC address with the port where it appeared.',
            'The switch looks up the destination. If it knows the port, it can send the frame there. For an unknown destination it sends copies to other eligible ports in the same local network.',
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
            'On a typical home network, DHCP supplies an address and gateway. DNS finds a server address. The browser then sets up a protected connection and requests the page.',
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
            'A radio sends patterns called symbols. If the receiver can distinguish four patterns, each can represent two bits. With two patterns, each carries one bit.',
            'Modulation maps bits to signal patterns. Coding adds extra information to help recover from errors. When noise rises, a radio can choose patterns that are easier to tell apart.',
            'Move the phone away from the tower. Count the signal levels before and after the change. How many bits does each symbol carry now?'
        ),
        'wifi': (
            'Your phone can join a Wi-Fi network and still fail to load a page. Reaching a website also takes a usable network address, a route and a way to find the server.',
            'A device associates with an access point. To share airtime, it listens for activity and waits a random number of idle slots before transmitting when contention rules require it.',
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
            'The phone reports measurements. The network can prepare a target cell, move the connection and update the path for data. Real networks also use timing and thresholds to avoid switching too often.',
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
            'Authentication checks who signed in. Authorization checks whether that person may perform a specific action, such as editing a grade.',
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
            'A service needs evidence that the person or device signing in can prove its identity now. A saved reply from an earlier sign-in should fail.',
            'The service sends a fresh challenge. The device uses its credential to produce a response tied to that challenge. The service verifies the proof for this session.',
            'The service issues challenge R2. Compare a saved reply to R1 with a fresh reply to R2. Which one belongs to this sign-in?'
        ),
        'email': (
            'Email can sit on a server long after the sender disconnects. To know who can read it, check where encryption begins and ends.',
            'Transport Layer Security (TLS) protects a connection to a mail server. With end-to-end encryption, the sender protects the message itself for the intended reader.',
            'Pause at the mailbox. Compare transport protection with an encrypted message. Which version keeps the message body private from the mail provider?'
        ),
        'tls': (
            'HTTPS uses TLS to protect communication between your browser and a website. The browser must also check that it reached the site you asked for.',
            'The browser checks the certificate’s trust chain, validity and site name. The server proves it holds the matching private key. The handshake establishes keys to protect application data.',
            'Request news.example. Compare a certificate for another site with one for the requested name. Why should the browser stop on a mismatch?'
        ),
        'ipsec': (
            'A site-to-site VPN can connect two offices over the internet. With IPsec, gateways can protect packets while they cross the network between offices.',
            'The sending gateway wraps the original packet in a protected packet for the remote gateway. That gateway checks it, removes the wrapper and forwards the original packet locally.',
            'Find the endpoints of the tunnel. Now add HTTPS. Which parts of the trip from the computer to the site gain protection?'
        ),
        'wireless-security': (
            'Joining a protected Wi-Fi or cellular network gives you protection over the radio link. A website request usually continues across several more links.',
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
