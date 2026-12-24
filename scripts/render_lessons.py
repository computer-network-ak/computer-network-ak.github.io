"""Build the static illustrated course from the chapter introductions and scene notes."""
import json
from pathlib import Path
from concept_foundations import FOUNDATIONS
from lesson_checks import CHECKS, TRANSFER_CHECKS
from visual_prompts import PROMPTS
from scene_captions import SCENES

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist' if (ROOT / 'dist' / 'index.html').is_file() else ROOT
# Section | title | question | illustrated objects | three step headings | link labels | example caption
STORYBOARD = """
# 1
mental-model|What Is a Computer Network?|Why can you print when the internet is down?||||||||
access|Access Networks & ISPs|How does a device get from your home network to the rest of the Internet?|laptop:Device router:Gateway globe:ISP|The first link|How providers connect|From Wi-Fi to fiber|Wi-Fi|Fiber|Which network does the direct route skip?
switching|Packet vs. Circuit Switching|What happens when several devices need the same link at once?|packets:Packets switch:Switch server:Receiver|Two ways to share a link|Who gets the next turn?|When a sender goes quiet|A1 · B1|A2 · B2|Watch the second turn when B has nothing to send.
delay|Delay, Loss & Throughput|Why can a fast connection still feel slow?|laptop:Sender queue:Queue server:Receiver|Delay, throughput and loss|Transmission and propagation|The slowest link|1 Gb/s|10 Mb/s|At 100 Mb/s, which part of the delay stays at 5 ms?
layers|Layers & Encapsulation|How does a web request become signals on a wire?|envelope:Message layers:Layers packets:Frame|The five layers|Wrapping a message|Inside a web request|Add headers|Send frame|Which header tells the receiver which transport protocol to use?
security-history|Internet Security|What can go wrong between a browser and the server it talks to?|laptop:Browser lock:HTTPS server:Website|Threats and weaknesses|Layers of defense|Where HTTPS ends|Plaintext|Protected|Which defense protects a form? Which controls what can run?
# 2
processes|Processes & Sockets|How do two running programs talk across a network?|laptop:Client envelope:Socket server:Server|A program’s endpoint|Addresses and ports|One port, many connections|Port 51001|Port 443|Change the service port. Does the destination IP change?
transport-choice|Choosing a Transport|How do a video call and a file download differ in what they need?|phone:App packets:Transport server:Service|What an app needs|TCP, UDP and QUIC|A file versus a call|Live call|File|When item 2 is missing, can the app use item 3?
http|HTTP, Cookies & Caching|What happens when your browser asks for a page it has seen before?|laptop:Browser envelope:HTTP server:Website|A web conversation|What a status code means|Reusing a cached image|GET|Resource|A 404 still comes from a server. What did the browser reach?
quic|QUIC & HTTP/3|How can a browser keep receiving one file while another stalls?|laptop:Browser packets:Streams server:Server|Independent streams|How QUIC handles loss|Loading multiple resources|Stream A|Stream B|When the missing piece arrives, which waiting bytes can move?
dns|The Domain Name System|How does a familiar name lead to a server address?|laptop:Client server:Resolver server:Authority|Names and records|Following delegations|An IPv4 lookup|Query|Lookup|If the resolver knows the zone’s servers, where can it start?
mail-cdn|Email & Content Delivery|Where do messages and popular videos wait for you?|server:Origin server:Storage phone:User|Storing content|How mail waits for a reader|A nearby copy|Cache fill|Delivery|Can Lia’s server accept mail while her phone is offline?
streaming|Adaptive Streaming|How does a player adjust video quality while you watch?|server:Video packets:Segments phone:Player|Quality levels|Filling the buffer|Switching to a lower rate|6 Mb/s|3 Mb/s|Each turn plays 2 seconds. Does the buffer gain or lose time?
programming|Socket Programming|What do client and server programs do when they exchange bytes?|laptop:Client envelope:Data server:Server|Client and server roles|Using the socket API|An echo service|Send|Receive|Which socket keeps listening for new clients?
# 3
transport-model|Transport & Ports|How does a computer get incoming data to the right application?|server:Sender packets:Ports desktop:Apps|Delivery to a process|Choosing a socket|Web and DNS together|Web|DNS|Change the destination port. Which listening socket matches?
udp|UDP Datagrams|What does UDP do when an application sends a message?|laptop:Client packets:UDP server:DNS|A datagram service|What UDP checks|Waiting for a DNS answer|Query|Datagram|Does a failed checksum cause UDP to retransmit?
reliability|Reliable Data Transfer|How can a sender tell whether its data arrived?|laptop:Sender envelope:ACK server:Receiver|Making delivery reliable|Which frames need a retry?|A missing acknowledgment|Data|Receipt|What happens to frames 3 and 4 while frame 2 is missing?
tcp|TCP Byte Streams|Why can one application write arrive in several pieces?|laptop:Writer packets:Segments server:Reader|Ordered bytes|Sequencing and recovery|Splitting a large write|Write|Read|Why does ACK 1002 stay put when O arrives early?
handshake|The TCP Handshake|How do two hosts agree to open and close a conversation?|laptop:Client envelope:SYN server:Server|Two directions, one connection|How TCP opens a connection|A one-way close|Open|Confirm|Lose the final ACK. Which side retries, and why?
congestion|Congestion Control|How can senders avoid overloading the path they share?|laptop:Sender queue:Queue server:Receiver|Two kinds of limits|Fast recovery in TCP Reno|Which window limits sending?|Offered load|Capacity|Why does the sender retry before its timer expires?
evolution|Modern Transports|What can a network tell a sender before it drops a packet?|server:Sender switch:Router packets:ECN|A warning before loss|How the sender responds|Room for new data|Traffic|Feedback|Which bits change at the router, receiver and sender?
# 4
overview|The Data Plane|How does a router decide where one packet goes next?|packets:Packet switch:Router globe:Next-hop|Forwarding decisions|Looking up a prefix|Reusing a route|IP packet|Next hop|Change the destination. Which prefix matches the most bits?
router|Inside a Router|What happens between the input and output ports?|packets:Input switch:Fabric queue:Output|The forwarding path|Crossing the fabric|A busy output|Port 1|Port 2|Keep input 2 fixed. Which gate opens for output 1?
queues|Queues & Scheduling|Which packet leaves first when traffic backs up?|packets:Arrivals queue:Buffer switch:Output|Why queues form|Choosing the next packet|Demand above capacity|150 Mb/s|100 Mb/s|Which scheduler gives B an earlier turn?
ipv4|IPv4 & Subnets|Which part of an address identifies the network?|laptop:Host switch:Router globe:Subnet|Datagrams and addresses|Finding the network bits|Reading a /24|Address|Prefix|Why does the final byte 130 become 128 under /26?
nat-ipv6|NAT & IPv6|How do networks use and share addresses?|laptop:Private router:NAT globe:Public|Two address models|Translating a flow|Sharing one address|Private IP|Public IP|Which destination fields does the gateway rewrite on a reply?
match-action|Match & Action|How does a forwarding device apply a traffic policy?|packets:Header switch:Rules server:Service|Beyond the destination|Applying a rule|Filtering by service|Match|Action|Which packet makes the TCP rule’s counter rise from 12 to 13?
architecture|Internet Architecture|How can a common network layer support many kinds of links?|laptop:App layers:IP server:Peer|A shared interface|End-to-end checks|Reliable file delivery|Local link|End to end|How far does the Wi-Fi acknowledgment reach?
# 5
overview|The Control Plane|Who creates the routes that a router follows?|server:Control switch:Routes globe:Network|Building forwarding state|Sharing route information|After a link fails|Compute|Install|Which router detects the change first?
algorithms|Routing Algorithms|How do routers compare possible paths to a destination?|switch:A switch:B switch:C|Two views of the network|Computing path costs|Adding a neighbor’s cost|Cost 2|Cost 4|What does A need to learn in each method?
routing-lab|Shortest Paths|How does Dijkstra’s algorithm grow a tree of shortest paths?|switch:A switch:B switch:C|The shortest-path tree|Settling a node|A cheaper path through B|Cost 2|Cost 3|When B becomes final, can it lower C’s cost?
ospf|Routing with OSPF|How do routers in one organization agree on a network map?|switch:R1 switch:R2 switch:R3|Inside one routing domain|Which update is newer?|A change in link cost|Link state|Flooding|Which sequence number does A keep?
bgp|Routing with BGP|How do independent networks decide which routes to use?|globe:AS1 switch:Border globe:AS2|Reachability between networks|Rejecting a routing loop|A customer route|Advertise|Select|Which AS in the advertised path would create a loop?
sdn|Software-Defined Networking|How can software coordinate many forwarding devices?|desktop:Policy server:Controller switch:Switch|Separating control|Installing flow rules|Turning policy into action|Intent|Rules|Which device decides the policy and which forwards the packet?
icmp|ICMP & Traceroute|How do routers report problems along a path?|laptop:Source switch:Hop server:Target|Network feedback|Diagnostic messages|Tracing a path|TTL = 1|TTL = 2|Which router handles the probe when its TTL reaches zero?
management|Network Management|What can an operator learn from interface statistics?|switch:Device envelope:Telemetry desktop:Monitor|Observing a network|Configuration and telemetry|Following drop counters|Counters|Reports|After a change, which measurement would confirm recovery?
# 6
service|Frames & Links|How does data travel between two neighbors?|laptop:Host packets:Frame router:Neighbor|One hop at a time|Framing a datagram|Changing link types|Wi-Fi|Ethernet|Which fields surround the IP packet?
errors|Error Detection|How can a receiving device tell that bits have changed?|desktop:Sender packets:Frame server:Receiver|Redundant bits|Detecting a bit flip|A damaged Ethernet frame|Frame|Check|Count the ones before and after the bit flips.
access|Sharing a Channel|How do several stations take turns on a shared medium?|laptop:Station-A router:Channel phone:Station-B|Multiple access|Coordinating senders|Two stations start together|Station A|Station B|When B is idle, which method lets C go sooner?
ethernet|Ethernet & ARP|Which local address does a device need to reach a remote server?|laptop:Host switch:LAN router:Gateway|Local delivery|Resolving a MAC address|Sending beyond the LAN|ARP|Local MAC|Which messages disappear when the ARP cache has an entry?
switch-lab|Learning Switches|How does an Ethernet switch learn where devices are connected?|desktop:Host-A switch:Switch server:Host-B|The MAC table|Learning from arrivals|Forwarding to a known port|Port 1|Port 2|When A moves, which table entry changes?
virtualization|Virtual Networks|How can different networks share one physical infrastructure?|server:Tenant-A switch:Fabric server:Tenant-B|Logical links|Tags and tunnels|Keeping tenants separate|VLAN 10|VLAN 20|Where is the tag or outer wrapper removed?
datacenter|Data Center Networks|What happens when many servers respond to one machine at once?|server:Workers switch:Fabric server:Collector|Parallel paths|Balancing traffic|A burst of replies|Many flows|One link|How much traffic crosses each path when the load is balanced?
journey|A Web Request|Which protocols work together when you open a website?|laptop:Browser router:Gateway server:Website|The full journey|From address to response|Finding a failed step|Local hop|Web path|Which step can a fresh DNS cache entry save?
# 7
wireless|Wireless Channels|What changes when a radio replaces a cable?|phone:Phone router:Radio laptop:Laptop|A shared medium|How signals vary|Wireless versus mobile|Radio|Radio|Compare the signal with the noise at each distance.
physical|Coding & Modulation|How does a wireless link balance speed and reliability?|laptop:Bits router:Signal phone:Receiver|Bits and symbols|How noise changes a bit|Moving farther away|Encode|Decode|Which sample crosses the decision threshold as noise rises?
wifi|How Wi-Fi Works|How does a device join a network and get time to transmit?|phone:Station router:Wi-Fi server:DHCP|Joining a wireless LAN|Avoiding collisions|Connected without an address|Associate|Get an IP|What happens if both counters reach zero together?
ran|5G Radio Access|How does a base station divide airtime among phones?|phone:Phone-A switch:Base phone:Phone-B|The radio network|Scheduling resources|Different rates nearby|Slot 1|Slot 2|When B has no data, how many blocks can A use?
core|The 5G Core|Which functions manage a phone’s session and carry its traffic?|phone:Phone server:5G-core globe:Internet|Behind the radio|Control and user traffic|Following application data|Radio|User plane|What must the UPF receive before it can forward video?
mobility|Mobility & Handover|How can a call continue when your phone changes cells?|router:Cell-A phone:Phone router:Cell-B|Identity and location|Keeping a session alive|Walking during a call|Old cell|New cell|What happens to an active session if the IP address changes?
other|Wireless Technologies|How do range, energy and bandwidth shape a wireless design?|phone:Device router:Gateway server:Service|Different wireless needs|Sleeping between messages|A battery-powered sensor|Reading|Upload|Which setting keeps the radio awake longer?
# 8
goals|Security Goals|What does a system promise to protect, and from whom?|laptop:User lock:Access server:Files|Assets and guarantees|Matching controls to risks|Identity versus permission|Identify|Authorize|Is the risk unauthorized reading or an undetected edit?
crypto|Keys & Encryption|When should two parties share a secret and when can a key be public?|desktop:Sender lock:Keys server:Receiver|Two kinds of keys|Signing and session keys|Checking a signature|Sign|Verify|Which key checks the signature? Which protects the session data?
integrity|Integrity & Signatures|What evidence shows that a message came from the expected source?|server:Publisher envelope:File laptop:Reader|Evidence about a message|Checking a file|Trusting a download|Publish|Check|Where did the reference digest come from?
authentication|Authentication|How does a service check who is communicating with it now?|laptop:Client lock:Challenge server:Service|Proving identity|Matching the session|A one-time challenge|Challenge|Response|Does the response belong to the current session?
email|Secure Email|Who can read an email while it waits in a mailbox?|laptop:Sender envelope:Mail phone:Reader|Protecting a message|Signing and encrypting|Mail at rest|Transfer|Mailbox|Which operation lets the recipient check who signed the message?
tls|TLS & HTTPS|How does a browser establish a protected connection to a website?|laptop:Browser lock:TLS server:Website|The secure channel|Verifying the server|Checking a domain name|Handshake|Protected|Does trusting the issuer alone prove the site name matches?
ipsec|IPsec & VPNs|Where does protection begin and end in a network tunnel?|router:Site-A lock:Tunnel router:Site-B|Protecting IP traffic|Which packets enter the tunnel?|A site-to-site VPN|Encapsulate|Decapsulate|Which destination sends traffic through the tunnel?
wireless-security|Wi-Fi & 5G Security|What does protection on the radio link cover?|phone:Phone lock:Radio router:Access|Authenticating access|Protecting radio traffic|Wi-Fi together with HTTPS|Join|Encrypt|If access is denied, can the device establish a protected data link?
operations|Network Defenses|How can operators limit the impact of an incident?|laptop:Guest switch:Firewall server:Internal|Operational controls|Inspecting and isolating|Separating guest traffic|Guest LAN|Policy|Which rule matches the request first?
"""

def build():
    lessons = []
    for row in STORYBOARD.strip().splitlines():
        if row.startswith('# '):
            chapter = int(row[2:])
            continue
        slug, title, question, devices, *headings, left, right, example = row.split('|')
        content = FOUNDATIONS[chapter][slug]
        lessons.append(dict(number=len(lessons)+1, chapter=chapter, slug=slug, title=title,
            prompt=PROMPTS[f"{chapter}-{slug}"] if slug!="mental-model" else "",
            cues=SCENES.get(f"{chapter}-{slug}"), subtitle=question, flow=[d.split(':') for d in devices.split()], captions=headings, links=[left, right], example=example, text=content, check=CHECKS[f"{chapter}-{slug}"], apply=TRANSFER_CHECKS[f"{chapter}-{slug}"]))
    expected = {(ch, slug) for ch, sections in FOUNDATIONS.items() for slug in sections}
    assert {(lesson['chapter'], lesson['slug']) for lesson in lessons} == expected
    assert len(lessons) == len(expected) == len(CHECKS)
    return lessons

if __name__ == '__main__':
    data = ',\n'.join(json.dumps(item, ensure_ascii=False) for item in build())
    (DIST / 'lessons.js').write_text('// Generated by scripts/render_lessons.py\nconst courseLessons = [\n' + data + '\n];\n')
