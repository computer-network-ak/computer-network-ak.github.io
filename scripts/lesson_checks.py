"""Short retrieval questions, with one plausible distractor and explanatory feedback.
Fields are chapter and section, prompt, correct choice, distractor, feedback.
"""
BANK = """
1-mental-model|Your internet goes down. Can you still print this photo over home Wi-Fi?|Yes, the local network still works|No, the photo needs the internet|The photo stays on the home network. The laptop and printer can still reach each other.
1-access|Your laptop uses Wi-Fi. Can your home still have a fiber connection?|Yes, they cover different links|No, only one medium is possible|Wi-Fi reaches the home router. Fiber can carry data from there to the provider.
1-switching|A is busy and B is silent. Which method lets A use every available turn?|Packet switching|Fixed time slots|Packet switching gives an available slot to waiting data. A fixed schedule reserves B’s slots even when B is silent.
1-delay|A 1 Gb/s sender reaches a 10 Mb/s link. What limits a long download?|The 10 Mb/s link|The 1 Gb/s sender|The slowest link caps the end-to-end rate. A queue can absorb only a temporary burst.
1-layers|Which header helps a router choose the next hop?|IP|HTTP|The IP header carries the destination address. HTTP describes the application request.
1-security-history|Can HTTPS keep malware on the sender from reading a draft?|No, the draft exists before encryption|Yes, HTTPS protects the whole laptop|HTTPS protects data in transit. The application still handles the original text.
2-processes|Can two clients connect to the same server port at once?|Yes, their connections are distinct|No, each needs a new server port|TCP uses both endpoint addresses and ports to tell connections apart.
2-transport-choice|A voice sample arrives after its playback time. What usually helps a live call?|Skip the late sample|Pause the whole conversation|Interactive audio has a deadline. A file download, by contrast, needs every byte.
2-http|A server replies with 304. Where does the image come from?|The browser’s cached copy|A new image in the response|The saved tag matched. The server sends 304 without the image, so the browser reuses its copy.
2-quic|Stream A loses a packet. Can ready data on stream B reach the app?|Yes, streams have separate ordering|No, all streams must wait|QUIC tracks ordering within each stream. Both streams still share network capacity.
2-dns|Which record gives an IPv4 address for a website name?|A record|MX record|An A record maps a name to IPv4. An MX record identifies a mail server.
2-mail-cdn|How can a CDN make a popular video load faster?|Serve it from a nearby cache|Always fetch it from the origin|A nearby copy can reduce distance and avoid repeated trips to the origin.
2-streaming|A player can sustain 4 Mb/s. Which version is less likely to stall?|3 Mb/s|6 Mb/s|The 3 Mb/s version leaves spare capacity. At 6 Mb/s, playback can drain the buffer.
2-programming|A TCP read returns only part of a message. What should the app do?|Keep reading to the message boundary|Assume the message ends here|TCP delivers a byte stream. The application uses its own rule to recognize a complete message.
3-transport-model|A web response reaches your laptop. What helps select the receiving socket?|The transport ports|The next hop’s MAC address|Transport protocols use ports, addresses and connection state to deliver data to the right application.
3-udp|A DNS query over UDP gets no reply. Who can decide to retry?|The DNS resolver|UDP itself|UDP does not retry missing datagrams. The resolver can set a timeout and send a new query.
3-reliability|An acknowledgment gets lost. Must the original data also be missing?|No, the receiver may already have it|Yes, the data must be missing|Sequence numbers let a receiver recognize data it has already accepted when the sender retries.
3-tcp|Does one TCP write guarantee one matching read?|No, reads can split or combine data|Yes, each write stays separate|TCP preserves byte order. A read can return any available portion of the stream.
3-handshake|Which message normally follows the opening SYN?|SYN + ACK|FIN|If the client sends SYN 10, the server replies ACK 11 because SYN uses one sequence number. The reply also carries the server’s SYN.
3-congestion|The receiver has space but a router queue is full. Which control matters here?|Congestion control|Receiver flow control|Congestion control responds to the path. Flow control protects the receiving buffer.
3-evolution|Can ECN signal congestion before a packet is lost?|Yes, a router can mark a packet|No, it requires a timeout|An ECN-capable endpoint can report a congestion mark so the sender can adjust its rate.
4-overview|A destination matches both /16 and /24. Which installed prefix wins?|The /24|The /16|The /24 specifies more destination bits. This is longest-prefix matching.
4-router|Two inputs need the same busy output. Can both use the full output rate at once?|No, they share the output|Yes, they have separate inputs|The output link still has one transmission rate. Waiting packets need a queue.
4-queues|150 Mb/s arrives and 100 Mb/s leaves. How fast does the backlog grow before drops?|50 Mb/s|250 Mb/s|Subtract the outgoing rate from the incoming rate. Each second adds 50 megabits to the backlog.
4-ipv4|How many address bits does an IPv4 /24 leave for the host part?|8 bits|24 bits|An IPv4 address has 32 bits. The first 24 are the prefix, leaving 8.
4-nat-ipv6|Two clients share a public IPv4 address. What can distinguish their translated flows?|Different port mappings|The same public IP alone|The gateway keeps a mapping so replies can reach the correct private endpoint.
4-match-action|A packet matches a rule whose action is drop. What happens?|The device discards it|It always goes to the default route|A matching rule can explicitly discard traffic, change a field or choose an output.
4-architecture|A wireless hop reports success. Does that prove the whole file arrived intact?|No, the receiver must still check|Yes, the first hop confirmed it|A local acknowledgment covers one hop. Only an end-to-end check covers the complete transfer.
5-overview|A path fails. Which plane computes a replacement route?|Control plane|Data plane|The control plane updates forwarding state. The data plane applies that state to packets.
5-algorithms|A neighbor offers a route of cost 4. It costs 2 to reach that neighbor. Total cost?|6|4|The route includes the local link and the remaining path. Add 2 and 4.
5-routing-lab|Direct costs 8. Going through B costs 2 plus 3. Which route is cheaper?|Via B|Direct|The two links cost 5 in total. Fewer hops do not always mean a lower cost.
5-ospf|One OSPF link becomes expensive. What can affected routers do?|Recompute the shortest path|Keep the old route indefinitely|Routers share changed link information and recalculate paths inside the routing domain.
5-bgp|Must BGP always select the path with fewer networks?|No, policy can take priority|Yes, shortest always wins|A provider can rank a customer route above another route using local policy.
5-sdn|Who turns a network policy into forwarding rules in this example?|The controller|The receiving browser|The controller translates policy into rules that the switches can apply.
5-icmp|A traceroute hop stays silent. Does that prove the router stopped forwarding?|No, it might suppress replies|Yes, the path ends there|A router can forward ordinary traffic while filtering or limiting diagnostic replies.
5-management|Which measurement gives evidence of packets being discarded?|A rising drop counter|A successful configuration update|Interface counters show observed behavior. A configuration acknowledgment only confirms the change.
6-service|A router moves a packet from Wi-Fi to Ethernet. What must it replace?|The link frame|The application message|The next link needs its own framing around the IP packet.
6-errors|An Ethernet frame fails its FCS check. Does the check itself resend it?|No, the check detects corruption|Yes, FCS sends another copy|The frame check sequence detects errors. Recovery depends on another mechanism.
6-access|Two radios sense an idle channel. Could their next transmissions collide?|Yes, they could start together|No, sensing reserves the channel|Both stations may start before hearing the other. Random backoff reduces repeated collisions.
6-ethernet|A host sends to a distant website. Whose local MAC address does it usually need?|The gateway’s|The distant server’s|The Ethernet frame goes to the next hop. The IP destination can still be the remote server.
6-switch-lab|A switch receives a frame on port 1. Which address does it learn on that port?|The source MAC|The destination MAC|The source tells the switch where that sender can be reached. The destination guides forwarding.
6-virtualization|Can two VLANs share one physical switch?|Yes, they are logical segments|No, each requires its own switch|The switch can separate traffic by VLAN even when devices share hardware.
6-datacenter|Many workers reply to one collector together. Where can a queue form?|At the shared output|Only inside the sending apps|The combined replies can exceed the rate of the collector’s link.
6-journey|Wi-Fi works but names fail to resolve. Which service would you check first?|DNS|The access point’s radio channel|DNS supplies the address a browser needs before contacting a site by name.
7-wireless|A laptop stays on a desk using Wi-Fi. Is it wireless?|Yes, radio carries its data|No, wireless means moving|Wireless describes the medium. Mobility describes a change of location or attachment.
7-physical|A signal becomes weak. Which adjustment may keep the connection usable?|Use a more robust lower rate|Always force the highest rate|A more robust coding and modulation choice can reduce errors on a weak link.
7-wifi|Association succeeds. Does the device already have a usable IP address?|Not necessarily|Always|Joining Wi-Fi and obtaining IP configuration are separate steps.
7-ran|Can two phones in one cell receive different data rates?|Yes, signal and scheduling vary|No, all phones get identical rates|The scheduler shares radio resources. A phone with a stronger signal can often carry more bits per resource.
7-core|Which function carries application packets in the 5G core?|User plane function|Session management function|The UPF forwards user traffic. Control functions manage the session.
7-mobility|A phone moves into a neighboring cell mid-call. What helps the call continue?|A handover|A fresh DNS lookup|A handover transfers the active connection to a new serving cell.
7-other|A sensor reports once an hour. Which design best preserves its battery?|Sleep between readings|Transmit continuously|The radio can stay off for most of the hour when reports are infrequent.
8-goals|You sign in successfully. Can a file still be off limits?|Yes, permission is a separate check|No, signing in grants all access|Authentication checks identity. Authorization determines allowed actions.
8-crypto|Which key lets a reader verify a publisher’s digital signature?|The publisher’s public key|The reader’s private key|The publisher signs with its private key. Readers verify with its authenticated public key.
8-integrity|A file and its digest arrive from the same untrusted source. Is the publisher confirmed?|No, the digest needs a trusted source|Yes, a matching digest proves identity|The file and digest could have changed together. An authenticated digest or verified signature adds evidence.
8-authentication|Why issue a fresh challenge each time?|To make old responses unusable|To shorten the message|A valid response must be tied to the new challenge and the intended session.
8-email|Mail travels over TLS. Does that guarantee encrypted storage in the mailbox?|No, storage is a separate concern|Yes, the message stays encrypted|The TLS channel ends at a server. Message encryption can protect the content beyond that connection.
8-tls|A valid certificate names a different website. Should the browser accept it here?|No, the name must match|Yes, any valid certificate works|The browser checks that the certificate covers the requested host as well as checking its trust chain.
8-ipsec|Where does a site-to-site VPN tunnel protect traffic?|Between its two gateways|Everywhere beyond both gateways|The gateways define the tunnel boundaries. Other links need their own protection.
8-wireless-security|Does a protected Wi-Fi link replace HTTPS for a website?|No, Wi-Fi covers the local hop|Yes, Wi-Fi protects the whole route|Wi-Fi protects radio traffic. HTTPS extends protection to the website.
8-operations|Should a guest device be able to reach the admin network by default?|No, keep the networks separate|Yes, both use the same router|A firewall can allow guest web access while blocking access to administrative systems.
"""

def parse_checks(bank=BANK):
    result = {}
    for row in bank.strip().splitlines():
        key, prompt, correct, distractor, explanation = row.split('|')
        assert key not in result
        result[key] = [prompt, correct, distractor, explanation]
    return result

CHECKS = parse_checks()

# A second question transfers the idea to a new situation after the experiment.
APPLICATIONS = """
1-mental-model|A web page loads, but the local printer is offline. What should you check first?|Printer power and local connection|Your provider’s internet link|The browser reached a remote site. Check whether the printer is awake and reachable on the local network.
1-access|Wi-Fi can carry 80 Mb/s and fiber can carry 40 Mb/s. If you double Wi-Fi speed, what is the new path limit?|40 Mb/s|80 Mb/s|The upload still crosses the 40 Mb/s fiber link. Both links must carry every byte.
1-switching|A and B each reserve four slots. B uses just one. How many slots sit idle if A is busy?|3|0|B leaves three of its four slots unused. A cannot borrow them under this fixed schedule.
1-delay|An empty queue receives 60 Mb/s and sends 40 Mb/s for 2 s. How much waits if nothing drops?|40 Mb|20 Mb|Each second adds 60 − 40 = 20 megabits. After two seconds the queue holds 40 megabits.
1-layers|A router builds a new Ethernet frame without NAT. Which destination stays the same?|The server’s IP address|The next hop’s MAC address|The IP destination still names the server. Each Ethernet frame targets the next device on its link.
1-security-history|You submit a form over HTTPS. Who normally needs the original answers to process it?|The receiving web service|The Wi-Fi access point|The service decrypts the request. An access point can forward the encrypted traffic without reading the answers.
2-processes|Two laptops use the same source port to reach a server on one LAN. What can still distinguish their connections?|Their different source IPs|The server’s shared port|TCP identifies each connection by both endpoints. The clients can have different IP addresses even when their ports match.
2-transport-choice|A live call and its recording both lose a syllable. Which can usually wait longer for a replacement?|The recording download|The live conversation|The recording can finish later. Live speech has a short playback deadline.
2-http|A saved photo has tag v1. The server now has v2. What should a successful conditional GET return here?|200 with the new photo|304 with no photo|The saved tag v1 no longer matches v2. The server sends 200 with the new image.
2-quic|Bytes 1 and 3 arrive on the same ordered QUIC stream. Can the app read byte 3 before byte 2?|No, the gap is in this stream|Yes, every byte is independent|QUIC separates streams. Within one ordered stream, delivery still waits at a gap.
2-dns|A resolver caches a record for 60 s. After 15 s, how much time remains without a refresh?|45 s|60 s|The remaining lifetime is 60 − 15. Serving the cached record does not restart its timer.
2-mail-cdn|An empty edge cache fetches a segment. A second viewer asks while it is fresh. How many origin requests in total?|1|2|The first request fills the cache. The second viewer can use that saved copy.
2-streaming|A player has 3 seconds buffered. A 16 Mb segment downloads at 4 Mb/s. How long does playback stall?|1 second|4 seconds|Downloading takes 16 ÷ 4 = 4 seconds. Three seconds are covered by the buffer, leaving a one-second gap.
2-programming|A server expects five bytes and has read HE. How many bytes does it still need?|3|5|HE accounts for two bytes. The server keeps them and reads the remaining three, even if they arrive in several reads.
3-transport-model|Can a TCP service and a UDP service both use port 53 on the same host?|Yes, each protocol has its own ports|No, ports are shared across protocols|The operating system checks the protocol before selecting the socket. TCP 53 and UDP 53 identify different endpoints.
3-udp|A UDP query times out. Does that prove the request never reached the server?|No, the reply could be late or lost|Yes, a timeout identifies the lost packet|A timeout only tells the client that a matching reply did not arrive in time.
3-reliability|A receiver already delivered item 7. The same item arrives again. What should it do here?|Acknowledge it again without redelivery|Deliver it again and move on|The sequence number identifies the duplicate. Another ACK can stop retries without giving the app a second copy.
3-tcp|A TCP stream has received byte offsets 0 through 1,999 in order. Which offset comes next?|2,000|1,999|These are relative byte offsets. Bytes 0 through 1,999 fill 2,000 positions, so the next offset is 2,000.
3-handshake|A client finishes sending a request but still needs the answer. Which action fits?|Close only its sending direction|Reset the connection|A half-close allows the server to see the end of the request while the client keeps reading.
3-congestion|The two windows are 32 KB and 24 KB. With 10 KB in flight, how much more can be sent?|14 KB|22 KB|The smaller window limits outstanding data to 24 KB. Subtract 10 KB already in flight.
3-evolution|An ECN-marked packet arrives intact. Does the mark alone require retransmission?|No, report congestion|Yes, the mark means loss|A mark can warn the sender while the original packet is delivered successfully.
4-overview|10.1.8.7 matches 10.1.0.0/16. Does it also match 10.1.2.0/24?|No, the third byte differs|Yes, the first two bytes match|A /24 fixes three bytes. The destination has 8 in the third position, while the route requires 2.
4-router|Three packets arrive for one free output that sends one per turn. How many still wait after turn one?|2|0|One packet leaves. The other two share that same output and must wait for later turns.
4-queues|A 100 Mb buffer starts empty. Arrivals exceed service by 25 Mb/s. When does it fill?|4 seconds|2.5 seconds|Divide the free space by the growth rate. 100 Mb ÷ 25 Mb/s = 4 s.
4-ipv4|Do 192.168.10.7 and 192.168.11.7 share a /24 network?|No, the third byte differs|Yes, both end in 7|The first three bytes identify a /24. These two addresses do share the broader 192.168.0.0/16 prefix.
4-nat-ipv6|A gateway has no matching translation or forwarding rule. Can the public IP alone identify which laptop should get a reply?|No, the mapping is missing|Yes, every reply goes to both|A shared address identifies the gateway. The translation table associates a return flow with its private endpoint.
4-match-action|A firewall drops one SSH request and allows two web requests. Which counter rises by two?|The web rule|The SSH rule|Each request increments the counter of the matching rule in this example.
4-architecture|A file crosses five links. Which check can cover the complete trip?|Verify the file at the destination|Check only the first frame|A successful first hop leaves four more links and the final assembly unchecked.
5-overview|The only path through B fails. A direct link to C is still working. What can A install for C?|A route using the direct link|The same route through B|Once the failure is known, A can use the remaining direct path even if it costs more.
5-algorithms|Reaching B costs 2 and B advertises 7 to C. The direct cost is 8. Which path wins?|Direct to C|Through B|The route through B costs 2 + 7 = 9. The direct cost of 8 is lower.
5-routing-lab|A–B costs 2 and A–C costs 8. Which B–C cost makes both paths to C equal?|6|8|The two paths tie when 2 plus the cost from B to C equals 8.
5-ospf|A router has version 8 of a link update. Version 7 arrives late. Which should it keep in this example?|Version 8|Version 7|A newer sequence number identifies the more recent information here. Arrival order alone can mislead.
5-bgp|Two BGP routes tie on local preference and all earlier checks. Their AS paths have lengths 2 and 3. Which wins here?|The two-system route|The three-system route|With higher-priority criteria tied, the shorter AS path wins here.
5-sdn|Two switches enforce one guest policy. Must the physical output port numbers match?|No, their wiring can differ|Yes, the policy fixes the port|The controller translates one policy into local actions based on how each switch is connected.
5-icmp|Probe 2 times out, but probe 3 gets a reply. What do you know?|A later probe reached a responder|The path ends at hop 2|A router may forward traffic even when it sends no diagnostic reply. The probes can also follow different paths.
5-management|A counter rises from 120 to 168 over 10 seconds. What is the average drop rate?|4.8 drops/s|16.8 drops/s|Subtract the earlier reading first. The 48 new drops over ten seconds give 4.8 drops per second.
6-service|A router receives a valid Wi-Fi frame and forwards the packet over Ethernet. Which check must it generate for the new frame?|A fresh Ethernet FCS|A copy of the Wi-Fi FCS|The outgoing header and frame format differ. The new check covers the outgoing frame.
6-errors|A frame fails its check. Can the receiver tell which bit changed from that failure alone?|No, it only knows the check failed|Yes, it always knows the position|Ethernet discards the damaged frame. Its receiver does not use the FCS to locate and repair a bit.
6-access|A station has two backoff slots left when another begins transmitting. What should it do in this example?|Freeze the countdown|Count the busy slots too|The station resumes after the channel is idle for the required interval. Busy time does not consume the remaining slots.
6-ethernet|A laptop sends to two remote sites through one gateway. What can the first Ethernet frames share?|The gateway’s destination MAC|The sites’ destination IP|The IP destinations differ. Both first hops use the same local gateway.
6-switch-lab|A switch sees B send a reply on port 2. What new entry can it learn?|B is reachable on port 2|A is reachable on port 2|B is the source of the arriving reply. The switch learns from the source and looks up the destination.
6-virtualization|A broadcast enters VLAN 10. Should a port assigned only to VLAN 20 receive a copy?|No, the groups are separate|Yes, both use the switch|The switch limits the broadcast to eligible ports in VLAN 10.
6-datacenter|Four workers send 40 Mb/s each to one 100 Mb/s output. How fast does the backlog grow before drops?|60 Mb/s|40 Mb/s|Together they offer 160 Mb/s. The output handles 100 Mb/s, leaving 60 Mb/s to queue.
6-journey|A browser has a valid cached address for a site. Which step can it usually skip on a new connection?|An external DNS query|Checking the site’s TLS identity|The saved address tells the browser where to connect. It still needs to authenticate the secure connection.
7-wireless|Which reading means more received power?|−45 dBm|−80 dBm|Both values are below zero on this scale. The less negative value represents the stronger signal.
7-physical|A receiver can tell eight symbol patterns apart. How many bits can one symbol represent?|3|8|Three binary choices give 2 × 2 × 2 = 8 possible patterns.
7-wifi|A phone joins Wi-Fi. DHCP never replies and there is no other IPv4 configuration. What is missing?|The lease and gateway settings|The Wi-Fi association|Association succeeded. The missing reply prevents this phone from learning its usual IPv4 settings.
7-ran|A carries four bits per block. B carries two. Both get three blocks. How many bits move in total?|18|12|A carries 12 bits and B carries 6. Adding them gives 18 bits.
7-core|A session is denied before a forwarding rule is installed. Can this session carry video?|No, its data path is unavailable|Yes, radio coverage is enough|A radio link alone does not give the phone an authorized path through the core.
7-mobility|Can a call keep its IP address while moving between cells?|Yes, if the network preserves the session|No, every new cell needs a new IP|The network can redirect the data path to a new cell while keeping the session address.
7-other|A sensor is awake in one of six equal slots. What fraction of the time can it sleep?|Five sixths|One sixth|One active slot leaves five sleeping slots. The headset needs more frequent radio access.
8-goals|A signed-in student cannot open an answer key. Which check failed in this example?|Authorization|Authentication|The login established identity. The access rule denied the requested action.
8-crypto|You have only a publisher’s trusted public signing key. What can you do?|Verify its signatures|Sign on its behalf|Verification uses the public key. Creating the publisher’s signature requires its private signing key.
8-integrity|A file matches a digest from an unverified page. What still needs checking?|Who supplied the reference digest|Whether the two digests match|The comparison already succeeded. You still need trustworthy evidence linking the file to its publisher.
8-authentication|A service expects a response bound to R2. Why reject a valid response for R1?|It belongs to a different challenge|It is necessarily corrupt|The proof for R1 can be genuine and still fail to establish identity for the current session.
8-email|Mail is encrypted for the intended reader before it leaves the sender. What can the mailbox store without the reader’s key?|The encrypted message|Only a decrypted message|A mailbox can retain encrypted content for later retrieval. The reader decrypts it with the appropriate key.
8-tls|A trusted certificate covers only mail.example. Can it authenticate news.example?|No, the requested name differs|Yes, the issuer is trusted|The certificate must also identify the requested service. A trusted issuer alone does not establish that match.
8-ipsec|Where does the office-to-office IPsec tunnel end?|At the receiving gateway|Always at the final website|The receiving gateway removes the tunnel wrapper. Any protection beyond it depends on other controls, such as HTTPS.
8-wireless-security|Which protection still covers a web request after it leaves the Wi-Fi access point?|HTTPS|The original Wi-Fi link encryption|The access point ends that radio hop. HTTPS can continue to the website.
8-operations|A guest reaches a public site but cannot open an admin page. What does that suggest here?|A destination rule blocked access|All internet access has failed|The public request worked. Check the rule that separates guest traffic from the admin network.
"""
TRANSFER_CHECKS = parse_checks(APPLICATIONS)
assert TRANSFER_CHECKS.keys() == CHECKS.keys()
