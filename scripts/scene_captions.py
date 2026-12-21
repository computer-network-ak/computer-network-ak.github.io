"""Narration for the opening diagrams. One cue per visible event, in order.
The interactive cutaways supply their own captions from the simulation state.
"""
CUES = """
1-access|Home:Your gateway passes the request to your provider.|ISP:The provider forwards it toward the web server.|Server:The server sends the requested page back.|Return:The response reaches your home network.
1-switching|Slot 1:A sends first in both rows.|Slot 2:The shared link lets A go again. B owns the fixed slot.|Slot 3:B gets the shared link. The circuit gives A its turn.|Slot 4:B sends in both rows.|Slot 5:Both schedules give A this turn.|Slot 6:Both use all six slots. Only one fixes the order.
1-delay|Arrive:Two packets wait while the output is busy.|Build:A third arrives before the first one can leave.|Queue:Four packets now share five waiting spaces.|Full:The next arrival fills the last free space.|Send:Packet 1 leaves. Four packets still have to wait.
1-layers|App:HTTP describes what the browser wants.|TCP:TCP adds ports and tracks the order of the bytes.|IP:IP supplies the source and destination addresses.|Link:The frame adds local addresses and an error check.|Signal:The physical layer carries the bits as signals.
1-security-history|Compose:The browser starts with readable form data.|Encrypt:TLS protects the contents as they cross the network.|Read:The website decrypts the message to process it.
2-processes|Client A:A connects from port 51001 to server port 443.|Client B:B uses port 51002. Both connections reach port 443.
2-transport-choice|Start:Two applications receive the first pieces in order.|Gap:Both are missing piece 3. What can each use now?|Decide:Audio can skip a late piece. A file needs every byte.
2-http|Request:GET names the photo the browser wants.|Response:The server returns 200 OK and the image bytes.|Cache:If caching is allowed, the browser can save a copy.
2-quic|Streams:A carries the photo. B carries the page text.|Loss:A3 is missing. B3 has arrived in order.|Deliver:The text can appear while the photo waits for A3.
2-dns|Ask:The browser needs an IP address for the site.|Root:A root server points the resolver to .com.|Domain:A .com server identifies the domain’s name servers.|Answer:The authoritative server supplies an IPv4 address.|Return:The resolver can cache the answer and return it.
2-mail-cdn|Store:A service can save a message or a copy of a file.|Mail:A mailbox holds mail until the reader opens it.|Video:A nearby cache can serve a segment to the viewer.
2-streaming|Duration:Each box represents one second of video.|Size:At 6 Mb/s, each second needs six megabits.|Choice:The 3 Mb/s version needs half as many bits.
2-programming|Send:The client writes five bytes to its socket.|Echo:The server sends those same bytes back.
3-transport-model|Read:The host checks the protocol and transport ports.|Web:A TCP connection carries the web conversation.|DNS:This lookup uses UDP and the DNS service on port 53.
3-udp|Query:The resolver sends one question in a UDP datagram.|Reply:The server sends a separate datagram with its answer.
3-reliability|Send:Send item 1 and wait for its acknowledgment.|Confirm:ACK 1 confirms item 1 in this example.|Advance:The sender can move on to item 2.
3-tcp|Start:One application write supplies 5,000 bytes.|First:At most 1,460 data bytes fit in each segment here.|Split:Three full segments carry 4,380 bytes.|Finish:The last segment carries the remaining 620 bytes.
3-handshake|SYN:The client proposes its starting sequence number.|SYN-ACK:The server acknowledges it and supplies its own.|ACK:The client acknowledges the server’s start number.
3-congestion|Arrive:The sender has more data ready than the exit can serve.|Queue:Each waiting packet adds delay for later arrivals.|Wait:The sender cannot see the queue directly.|Signal:Growing delay or loss can signal congestion.|Adapt:The sender can reduce the amount of data in flight.
3-evolution|Start:This connection supports congestion marking.|Build:More packets arrive while the output is busy.|Mark:The router marks packet 1 before the queue fills.|Report:The receiver sets the ECN-Echo flag (ECE) in its ACK.|React:The sender can slow down even if the data arrived.
4-ipv4|Address:Each of these four numbers represents eight bits.|Mask:A /24 keeps the first three groups of eight bits.|Network:Applying the mask gives the network address 192.168.10.0.
4-nat-ipv6|Inside:Two private hosts choose the same source port.|Map:The gateway assigns a different public port to each.|Reply:The public port helps the gateway find the right host.
4-match-action|Read:The device checks fields in the incoming packet.|Allow:The web connection matches a permit rule.|Drop:Other traffic hits the drop rule and stops here.
4-architecture|First hop:A Wi-Fi retry can repair a loss on the local link.|Next hop:The next link handles its own transmission errors.|Verify:Only the destination can check the assembled file.
5-overview|A to B:A’s forwarding entry points to B for destination C.|B to C:B forwards to C. The full path costs 2 + 3 = 5.
5-algorithms|Direct:The direct link from A to C costs 8.|Compare:Going through B costs 2 + 4 = 6, so it is cheaper.
5-routing-lab|Start:The direct route gives C an initial cost of 8.|Improve:A can reach C through B for 2 + 3 = 5.
5-ospf|First hop:A reaches B for a cost of 2.|Next hop:B adds 3. This path beats the direct cost of 8.
5-bgp|Policy:AS 1 prefers a route learned from its customer.|Forward:The selected route reaches AS 3 through that customer.
5-sdn|Intent:An operator tells the controller which traffic to allow.|Switch A:The controller installs a rule on the first switch.|Switch B:The second switch gets a rule for its own ports.
5-icmp|Probe:Ping sends an ICMP Echo Request to the destination.|Reply:The returning Echo Reply lets ping measure round-trip time.
5-management|Measure:A device counts events such as dropped packets.|Report:The agent reports its counters to a monitoring system.|Configure:An operator can send new settings back to the device.
6-service|Wi-Fi:A wireless frame carries the IP packet to the gateway.|Route:The gateway reads the packet inside that frame.|Ethernet:A new frame carries the packet on the wired link.
6-errors|Send:The sender includes a check value with the data.|Change:One group changes from 1101 to 1001 in transit.|Check:The receiver’s calculation no longer matches the FCS.
6-access|Listen:Both stations share the same radio channel.|Take turns:Only one station sends in each slot shown here.|Compare:If both start together, their signals can interfere.
6-ethernet|Ask:The host broadcasts an ARP question on its LAN.|Reply:The gateway replies with its local MAC address.|Send:The host can now address a frame to the gateway.
6-virtualization|Classify:One switch carries traffic for two groups.|VLAN 10:Frames for VLAN 10 stay in the first group.|VLAN 20:The second group has a separate broadcast domain.
6-datacenter|Burst:Two workers send replies toward one collector.|Converge:Both paths feed the same outgoing link.|Queue:Replies arrive faster than this link can serve them.|Full:Five packets now fill the output buffer.|Drain:One reply leaves, making room for one more packet.
6-journey|Ask:The browser needs the website’s address.|Resolve:DNS returns an address the browser can use.|Request:After connection setup, the browser requests the page.|Display:The server returns the content for the browser to show.
7-wireless|Transmit:Station A sends a radio signal to the access point.|Relay:The access point relays the data to station B.
7-physical|Encode:In this example, 0 and 1 use opposite wave phases.|Transmit:The radio carries a changing waveform through the air.|Decode:The receiver estimates which symbols were sent.
7-wifi|Join:The phone asks to join the wireless network.|Associate:The access point confirms the wireless association.|Configure:In this example, DHCP supplies the IPv4 settings.|Ready:The phone can now use its assigned address.
7-ran|Allocate:The base station gives the phones radio resources.|Alternate:Here, A and B take turns using the same channel.|Count:Each gets three turns. Their bit rates may still differ.
7-core|Access:The phone reaches a base station over the radio.|Control:The core sets up the session and forwarding rules.|User data:The user plane function carries the phone’s traffic.
7-mobility|Serving:Cell A currently carries the call.|Measure:The phone also measures nearby cell B.|Decide:The network uses those reports to plan a handover.
7-other|Wake:The sensor wakes to send one small reading.|Relay:The gateway forwards the reading to the monitor.
8-goals|Identity:The service checks who is asking for the file.|Login:The user has a valid account.|Permission:The account lacks permission, so the file stays closed.
8-crypto|Sign:The signer creates a signature with a private key.|Send:The reader receives the message and its signature.|Verify:A trusted public key lets the reader check both.
8-integrity|Compute:The reader calculates a digest of the received file.|Compare:Compare it with a digest from a trusted source.|Decide:A mismatch means the file needs investigation.
8-authentication|Request:The client asks to sign in.|Challenge:The server sends a fresh, unpredictable challenge.|Prove:The client signs a response bound to this session.|Verify:The server checks the proof before granting access.
8-email|Write:The sender prepares a message for its recipient.|Store:The mailbox holds an encrypted copy in this example.|Read:The recipient decrypts the message to read it.
8-tls|Offer:The browser proposes TLS settings and a key share.|Agree:The server selects parameters and sends its key share.|Identity:The server supplies its certificate and a signed proof.|Server:The browser checks the server’s Finished message.|Client:The client sends Finished to complete this handshake.
8-ipsec|Enter:The first gateway receives the original IP packet.|Tunnel:IPsec protects the packet between these gateways.|Exit:The second gateway removes the tunnel wrapper.
8-wireless-security|Wi-Fi:The phone uses both Wi-Fi encryption and HTTPS.|Boundary:Wi-Fi protection ends at the access point.|HTTPS:HTTPS still protects the content on the next link.
8-operations|Inspect:The firewall checks the guest’s intended destination.|Public:This policy lets guests reach the public web server.|Private:The rule blocks guest access to the admin network.
"""
SCENES = {}
for line in CUES.strip().splitlines():
    key, *items = line.split('|')
    assert key not in SCENES
    SCENES[key] = [item.split(':', 1) for item in items]
