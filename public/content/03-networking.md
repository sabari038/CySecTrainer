# 📙 Module 3 — Networking Deep Mastery

> **Level:** Beginner–Intermediate | **Duration:** ~6 weeks | **Prerequisites:** Module 2

---

## 3.1 OSI Model — Layer-by-Layer Attack Mapping

### The Seven Layers

| Layer | Name | Function | Protocols | Common Attacks |
|-------|------|----------|-----------|----------------|
| 7 | **Application** | User interface / data | HTTP, HTTPS, DNS, FTP, SMTP, SSH | XSS, SQLi, phishing, DNS hijack |
| 6 | **Presentation** | Encoding / encryption | SSL/TLS, JPEG, ASCII | SSL stripping, crypto attacks |
| 5 | **Session** | Session management | NetBIOS, RPC, PPTP | Session hijacking, MITM |
| 4 | **Transport** | Reliable delivery | TCP, UDP | SYN flood, port scanning |
| 3 | **Network** | Routing / addressing | IP, ICMP, IGMP, IPSec | IP spoofing, ICMP redirect |
| 2 | **Data Link** | Framing / MAC addressing | Ethernet, ARP, PPP | ARP spoofing, MAC flooding |
| 1 | **Physical** | Bits on the wire | Cables, hubs, signals | Wiretapping, jamming |

### Attack Surface by Layer
```
Layer 7  ████████████████████████████  Largest attack surface
Layer 6  ████████████
Layer 5  ████████
Layer 4  ████████████████
Layer 3  ██████████████████
Layer 2  ████████████████
Layer 1  ████████
```

### Security Controls per Layer
- **L1:** Physical security, cable locks, EMI shielding
- **L2:** Port security, 802.1X, VLAN segmentation
- **L3:** ACLs, IPSec, network segmentation
- **L4:** Firewall rules, rate limiting
- **L5:** Session timeouts, mutual authentication
- **L6:** TLS, certificate pinning
- **L7:** WAF, input validation, authentication

---

## 3.2 TCP/IP Protocol Suite

### TCP/IP vs OSI Mapping

| TCP/IP Layer | OSI Layers | Key Protocols |
|-------------|------------|---------------|
| Application | 5, 6, 7 | HTTP, DNS, SMTP, FTP, SSH |
| Transport | 4 | TCP, UDP |
| Internet | 3 | IP, ICMP, ARP |
| Network Access | 1, 2 | Ethernet, Wi-Fi |

### TCP Three-Way Handshake
```
Client                    Server
  │                         │
  │──── SYN (seq=x) ──────→│
  │                         │
  │←── SYN-ACK (seq=y,      │
  │    ack=x+1) ───────────│
  │                         │
  │──── ACK (ack=y+1) ────→│
  │                         │
  │    CONNECTION ESTABLISHED│
```

### TCP vs UDP

| Feature | TCP | UDP |
|---------|-----|-----|
| Connection | Connection-oriented | Connectionless |
| Reliability | Guaranteed delivery | Best effort |
| Ordering | In-order delivery | No ordering |
| Speed | Slower | Faster |
| Header size | 20+ bytes | 8 bytes |
| Use cases | HTTP, SSH, FTP | DNS, VoIP, streaming |
| Attack vectors | SYN flood, session hijack | UDP flood, amplification |

### TCP Flags
| Flag | Purpose | Nmap Usage |
|------|---------|------------|
| SYN | Initiate connection | SYN scan (`-sS`) |
| ACK | Acknowledge data | ACK scan (`-sA`) |
| FIN | Terminate connection | FIN scan (`-sF`) |
| RST | Reset connection | Indicates closed port |
| PSH | Push data immediately | — |
| URG | Urgent data | — |
| XMAS | FIN+PSH+URG | Xmas scan (`-sX`) |

### Common Ports

| Port | Service | Protocol | Security Notes |
|------|---------|----------|----------------|
| 21 | FTP | TCP | Cleartext creds — use SFTP |
| 22 | SSH | TCP | Secure — use key-based auth |
| 23 | Telnet | TCP | Cleartext — never use |
| 25 | SMTP | TCP | Spam, open relays |
| 53 | DNS | TCP/UDP | DNS poisoning, tunnelling |
| 80 | HTTP | TCP | Unencrypted — use HTTPS |
| 110 | POP3 | TCP | Cleartext — use POP3S |
| 143 | IMAP | TCP | Cleartext — use IMAPS |
| 443 | HTTPS | TCP | Encrypted web traffic |
| 445 | SMB | TCP | EternalBlue, relay attacks |
| 3306 | MySQL | TCP | SQL injection target |
| 3389 | RDP | TCP | Brute force, BlueKeep |
| 5432 | PostgreSQL | TCP | SQL injection target |
| 8080 | HTTP Alt | TCP | Proxy / dev server |

---

## 3.3 Advanced Subnetting

### IPv4 Address Classes

| Class | First Octet | Default Mask | Range | Private Range |
|-------|------------|-------------|-------|---------------|
| A | 1–126 | /8 (255.0.0.0) | 1.0.0.0 – 126.255.255.255 | 10.0.0.0/8 |
| B | 128–191 | /16 (255.255.0.0) | 128.0.0.0 – 191.255.255.255 | 172.16.0.0/12 |
| C | 192–223 | /24 (255.255.255.0) | 192.0.0.0 – 223.255.255.255 | 192.168.0.0/16 |

### CIDR Notation Quick Reference

| CIDR | Subnet Mask | Hosts | Usable |
|------|------------|-------|--------|
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |
| /29 | 255.255.255.248 | 8 | 6 |
| /30 | 255.255.255.252 | 4 | 2 |

### Subnetting Calculation Method
```
Given: 192.168.1.0/26

1. Subnet mask: 255.255.255.192
2. Block size: 256 - 192 = 64
3. Subnets:
   - 192.168.1.0/26    (hosts: .1 – .62,  broadcast: .63)
   - 192.168.1.64/26   (hosts: .65 – .126, broadcast: .127)
   - 192.168.1.128/26  (hosts: .129 – .190, broadcast: .191)
   - 192.168.1.192/26  (hosts: .193 – .254, broadcast: .255)
```

### Subnetting Exercises
1. Subnet `10.0.0.0/8` into 4 equal subnets. What is the new mask?
2. How many usable hosts in a `/27` network?
3. What is the broadcast address of `172.16.50.0/25`?
4. Given `192.168.10.130/26`, what subnet does this host belong to?
5. Design a network for: 50 hosts (Sales), 20 hosts (HR), 10 hosts (IT)

<details>
<summary>Answers</summary>

1. /10 (255.192.0.0) — 4 subnets from a /8 requires 2 extra bits
2. 30 usable hosts (2^5 - 2 = 30)
3. 172.16.50.127 (block size 128, first subnet .0–.127)
4. 192.168.10.128/26 (block size 64: .128 is start of third subnet)
5. Sales: /26 (62 hosts), HR: /27 (30 hosts), IT: /28 (14 hosts)
</details>

---

## 3.4 Core Protocols: DNS, DHCP, ARP

### DNS (Domain Name System)

**How DNS Resolution Works:**
```
User types "example.com"
      ↓
1. Browser cache check
      ↓
2. OS cache (hosts file)
      ↓
3. Recursive resolver (ISP DNS)
      ↓
4. Root name server (.)
      ↓
5. TLD name server (.com)
      ↓
6. Authoritative name server (example.com)
      ↓
7. IP address returned → 93.184.216.34
```

**DNS Record Types:**

| Type | Purpose | Example |
|------|---------|---------|
| A | IPv4 address | `example.com → 93.184.216.34` |
| AAAA | IPv6 address | `example.com → 2606:2800:...` |
| CNAME | Alias | `www.example.com → example.com` |
| MX | Mail server | `example.com → mail.example.com` |
| NS | Name server | `example.com → ns1.example.com` |
| TXT | Text records | SPF, DKIM, DMARC |
| PTR | Reverse DNS | IP → hostname |
| SOA | Start of authority | Zone info |
| SRV | Service location | LDAP, SIP, XMPP |

**DNS Security Threats:**
- **DNS Spoofing/Poisoning:** Injecting false DNS records
- **DNS Tunnelling:** Exfiltrating data via DNS queries
- **DNS Hijacking:** Redirecting DNS queries
- **Zone Transfer Attack:** Extracting all records (`dig axfr`)

**DNS Defence:**
- DNSSEC (DNS Security Extensions)
- DNS-over-HTTPS (DoH) / DNS-over-TLS (DoT)
- Restrict zone transfers
- Monitor for anomalous DNS queries

### DHCP (Dynamic Host Configuration Protocol)

**DORA Process:**
```
Client                     DHCP Server
  │                            │
  │──── Discover (broadcast) ─→│
  │←──── Offer ────────────────│
  │──── Request ──────────────→│
  │←──── Acknowledge ──────────│
  │                            │
  │  Assigned: 192.168.1.100   │
  │  Mask:     255.255.255.0   │
  │  Gateway:  192.168.1.1     │
  │  DNS:      8.8.8.8         │
```

**DHCP Attacks:**
- **DHCP Starvation:** Exhaust IP pool with spoofed MAC addresses
- **Rogue DHCP Server:** Attacker issues false DHCP config (malicious gateway)

**Defence:** DHCP snooping, port security

### ARP (Address Resolution Protocol)

**How ARP Works:**
```
Host A needs MAC for 192.168.1.1
      ↓
1. ARP Request (broadcast): "Who has 192.168.1.1?"
      ↓
2. ARP Reply (unicast):     "192.168.1.1 is at AA:BB:CC:DD:EE:FF"
      ↓
3. Host A updates ARP cache
```

**ARP Attacks:**
- **ARP Spoofing/Poisoning:** Attacker sends fake ARP replies
- **Result:** Traffic routed through attacker (MITM)

**Defence:**
- Static ARP entries
- Dynamic ARP Inspection (DAI)
- ARP monitoring tools (arpwatch)

---

## 3.5 HTTP/HTTPS Internals

### HTTP Request Structure
```
GET /index.html HTTP/1.1
Host: www.example.com
User-Agent: Mozilla/5.0
Accept: text/html
Cookie: session=abc123
Authorization: Bearer eyJ...
```

### HTTP Response Structure
```
HTTP/1.1 200 OK
Content-Type: text/html
Set-Cookie: session=abc123; HttpOnly; Secure
X-Frame-Options: DENY
Strict-Transport-Security: max-age=31536000

<html>...</html>
```

### HTTP Methods & Security

| Method | Purpose | Security Risk |
|--------|---------|---------------|
| GET | Retrieve data | Parameters in URL (logged, cached) |
| POST | Submit data | Body data (still needs encryption) |
| PUT | Update/create resource | Unintended overwrites |
| DELETE | Remove resource | Data destruction |
| OPTIONS | Query supported methods | Information disclosure |
| TRACE | Echo request back | XST (Cross-Site Tracing) |
| PATCH | Partial update | Insufficient validation |

### HTTP Status Codes (Security-Relevant)

| Code | Meaning | Security Context |
|------|---------|-----------------|
| 200 | OK | Successful request |
| 301 | Moved Permanently | HTTP → HTTPS redirect |
| 302 | Found (Redirect) | Open redirect vulnerability |
| 400 | Bad Request | Malformed input |
| 401 | Unauthorised | Missing/invalid auth |
| 403 | Forbidden | Access denied |
| 404 | Not Found | Can confirm/deny resource existence |
| 405 | Method Not Allowed | Restrict dangerous methods |
| 500 | Internal Server Error | Potential information leak |
| 503 | Service Unavailable | DoS indicator |

### Security Headers

| Header | Purpose | Example |
|--------|---------|---------|
| `Strict-Transport-Security` | Force HTTPS | `max-age=31536000; includeSubDomains` |
| `Content-Security-Policy` | Prevent XSS/injection | `default-src 'self'` |
| `X-Frame-Options` | Prevent clickjacking | `DENY` |
| `X-Content-Type-Options` | Prevent MIME sniffing | `nosniff` |
| `X-XSS-Protection` | Legacy XSS filter | `1; mode=block` |
| `Referrer-Policy` | Control referrer info | `strict-origin-when-cross-origin` |

---

## 3.6 TLS Handshake Deep Dive

### TLS 1.3 Handshake (Simplified)
```
Client                                 Server
  │                                      │
  │── ClientHello ──────────────────────→│
  │   (supported cipher suites,          │
  │    key share, extensions)            │
  │                                      │
  │←── ServerHello ──────────────────────│
  │   (selected cipher suite,           │
  │    key share, certificate,           │
  │    CertificateVerify, Finished)      │
  │                                      │
  │── Finished ─────────────────────────→│
  │                                      │
  │←─────── Application Data ──────────→│
  │         (encrypted with             │
  │          session keys)              │
```

### TLS 1.3 vs TLS 1.2

| Feature | TLS 1.2 | TLS 1.3 |
|---------|---------|---------|
| Handshake round trips | 2 RTT | 1 RTT (0-RTT resumption) |
| Cipher suites | Many (some insecure) | Only 5 strong suites |
| Forward secrecy | Optional | **Mandatory** |
| RSA key exchange | Supported | **Removed** |
| Compression | Supported | **Removed** (CRIME) |

### Common TLS Attacks

| Attack | Description | Mitigation |
|--------|-------------|------------|
| POODLE | Exploits SSL 3.0 fallback | Disable SSL 3.0 |
| BEAST | CBC mode attack on TLS 1.0 | Use TLS 1.2+ |
| CRIME/BREACH | Compression side-channel | Disable compression |
| Heartbleed | OpenSSL buffer over-read | Patch OpenSSL |
| SSL Stripping | Downgrade HTTPS to HTTP | HSTS, preloading |
| DROWN | SSLv2 cross-protocol attack | Disable SSLv2 |

---

## 3.7 VPN Architecture

### VPN Types
| Type | Use Case | Protocol |
|------|----------|----------|
| **Site-to-Site** | Connect offices | IPSec |
| **Remote Access** | Employee from home | SSL/TLS, IPSec |
| **Client-to-Site** | Individual connection | OpenVPN, WireGuard |

### VPN Protocols

| Protocol | Security | Speed | Notes |
|----------|----------|-------|-------|
| **WireGuard** | Strong | Very Fast | Modern, lightweight |
| **OpenVPN** | Strong | Good | Open source, flexible |
| **IPSec/IKEv2** | Strong | Good | Native OS support |
| **L2TP/IPSec** | Moderate | Moderate | Double encapsulation |
| **PPTP** | **Weak** | Fast | **Broken — do not use** |

### IPSec Modes
- **Transport Mode:** Encrypts payload only (host-to-host)
- **Tunnel Mode:** Encrypts entire original packet (gateway-to-gateway)

### Split Tunnelling
- **Full tunnel:** All traffic through VPN → More secure
- **Split tunnel:** Only corporate traffic through VPN → Better performance
- **Security risk:** Split tunnel can expose corporate network via client's local network

---

## 3.8 NAT/PAT

### Network Address Translation
- **Purpose:** Translate private IP addresses to public IP addresses
- **Types:**
  - **Static NAT:** 1:1 mapping (private ↔ public)
  - **Dynamic NAT:** Pool of public IPs
  - **PAT (Port Address Translation):** Many:1 using port numbers (most common)

### PAT Example
```
Internal:    192.168.1.10:5000  →  203.0.113.1:40001
Internal:    192.168.1.11:5000  →  203.0.113.1:40002
Internal:    192.168.1.12:5000  →  203.0.113.1:40003
              (Private IPs)            (Single Public IP)
```

### Security Implications
- NAT provides **obscurity**, not security
- NAT can complicate packet inspection / forensics
- NAT traversal issues with IPSec, SIP, FTP

---

## 3.9 Firewalls

### Firewall Types

| Type | Description | Inspection Level |
|------|-------------|-----------------|
| **Packet Filter** | Rules on IP/port | L3–L4 |
| **Stateful** | Tracks connection state | L3–L4 |
| **Application/Proxy** | Inspects app-layer data | L7 |
| **NGFW** | Deep packet inspection + IPS | L3–L7 |
| **WAF** | Web application specific | L7 (HTTP) |

### Firewall Rule Anatomy
```
# Example iptables rules
iptables -A INPUT -p tcp --dport 22 -s 10.0.0.0/8 -j ACCEPT
iptables -A INPUT -p tcp --dport 22 -j DROP
iptables -A INPUT -p tcp --dport 80 -j ACCEPT
iptables -A INPUT -p tcp --dport 443 -j ACCEPT
iptables -A INPUT -j DROP                          # Default deny
```

### Firewall Best Practices
- **Default Deny:** Block everything, explicitly allow
- **Least Privilege:** Only open required ports
- **Egress Filtering:** Control outbound traffic too
- **Logging:** Log all denied/dropped packets
- **Regular Auditing:** Review and update rules

### Firewall Evasion Techniques (Red Team)
- Packet fragmentation
- Protocol tunnelling (DNS, ICMP)
- Port hopping
- SSL/TLS encryption
- Application layer protocols over allowed ports

---

## 3.10 IDS/IPS

### Intrusion Detection System (IDS)
- **Passive:** Monitors and alerts — does NOT block
- Deployed inline (span port) or via network tap
- Types:
  - **NIDS** (Network-based)
  - **HIDS** (Host-based)

### Intrusion Prevention System (IPS)
- **Active:** Monitors, alerts, AND blocks
- Deployed inline (must handle all traffic)
- Can drop, reset, or quarantine malicious packets

### Detection Methods

| Method | How It Works | Pros | Cons |
|--------|-------------|------|------|
| **Signature-based** | Match against known patterns | Low false positives | Misses zero-days |
| **Anomaly-based** | Detect deviations from baseline | Catches novel attacks | Higher false positives |
| **Heuristic-based** | Rule-based analysis | Flexible | Complex tuning |

### Popular IDS/IPS Tools
- **Snort** — Open source NIDS/NIPS
- **Suricata** — High-performance NIDS
- **OSSEC** — Open source HIDS
- **Zeek (Bro)** — Network analysis framework

### Example Snort Rule
```
alert tcp any any -> $HOME_NET 80 (
    msg:"SQL Injection Attempt";
    content:"' OR '1'='1"; nocase;
    sid:1000001;
    rev:1;
)
```

---

## 3.11 Packet Analysis & Wireshark Mastery

### Wireshark Essentials

**Capture Filters (BPF syntax — before capture):**
```
host 192.168.1.1                    # Traffic to/from specific host
port 80                              # HTTP traffic only
tcp port 443                         # HTTPS traffic
src net 10.0.0.0/8                   # Source from 10.x.x.x
not arp                              # Exclude ARP
```

**Display Filters (after capture):**
```
ip.addr == 192.168.1.1              # Traffic involving this IP
tcp.port == 80                       # HTTP traffic
http.request.method == "POST"        # POST requests only
dns.qry.name contains "evil"        # DNS queries matching pattern
tcp.flags.syn == 1 && tcp.flags.ack == 0  # SYN packets (scan detection)
frame.len > 1500                     # Oversized frames
tcp.analysis.retransmission          # Retransmissions
http.response.code == 500            # Server errors
tls.handshake.type == 1             # TLS ClientHello
```

### Common Analysis Scenarios

**1. Detecting a Port Scan:**
```
Filter: tcp.flags.syn == 1 && tcp.flags.ack == 0
Look for: Many SYN packets from one IP to different ports
```

**2. Identifying MITM Attack:**
```
Filter: arp
Look for: Duplicate IP→MAC mappings in ARP replies
```

**3. Finding Data Exfiltration:**
```
Filter: dns.qry.name
Look for: Unusually long DNS query names (DNS tunnelling)
Or: Large volumes of outbound DNS/ICMP
```

**4. Detecting Cleartext Credentials:**
```
Filter: http.request.method == "POST"
Or:     ftp.request.command == "PASS"
Follow TCP stream to see credentials
```

### Wireshark Lab Exercise
1. Open Wireshark, capture on your main interface
2. Browse to `http://testphp.vulnweb.com`
3. Apply filter: `http`
4. Find the GET/POST requests
5. Follow the TCP stream
6. Identify: Host, User-Agent, any form data
7. Export the HTTP objects (File → Export Objects → HTTP)

---

## 3.12 Network Attack Simulations

> ⚠️ **WARNING:** Perform these attacks ONLY in your lab environment. Never on networks you don't own.

### Man-in-the-Middle (MITM)

**Concept:** Attacker positions themselves between two communicating parties

```
Normal:    Victim ←→ Router ←→ Internet
Attack:    Victim ←→ ATTACKER ←→ Router ←→ Internet
```

**Lab: Using ettercap/arpspoof**
```bash
# Enable IP forwarding
echo 1 > /proc/sys/net/ipv4/ip_forward

# ARP spoof (tell victim you are the gateway)
arpspoof -i eth0 -t 192.168.1.100 192.168.1.1

# ARP spoof (tell gateway you are the victim)
arpspoof -i eth0 -t 192.168.1.1 192.168.1.100

# Capture traffic
wireshark -i eth0 -f "host 192.168.1.100"
```

**MITM Defence:**
- Use HTTPS everywhere
- HSTS preloading
- Certificate pinning
- VPN
- Dynamic ARP Inspection
- 802.1X

### ARP Spoofing

**Attack Flow:**
```
1. Attacker sends gratuitous ARP replies
2. Victim's ARP cache poisoned:
   Gateway IP → Attacker's MAC
3. All victim traffic flows through attacker
4. Attacker can sniff, modify, or drop packets
```

**Tool: arpspoof**
```bash
arpspoof -i eth0 -t <victim_ip> <gateway_ip>
```

**Detection:**
```bash
# Check for duplicate MACs
arp -a | sort
# Use arpwatch for monitoring
arpwatch -i eth0
```

### DNS Poisoning

**Attack Types:**
1. **Cache Poisoning:** Inject false records into DNS resolver cache
2. **DNS Spoofing:** Respond to DNS queries before legitimate server
3. **Hosts File Modification:** Alter local resolution on victim machine

**Lab: Using dnsspoof (Kali)**
```bash
# Create a hosts file
echo "192.168.1.50 *.google.com" > dns_hosts

# Run dnsspoof
dnsspoof -i eth0 -f dns_hosts
```

**Defence:**
- Use DNSSEC
- DNS-over-HTTPS (DoH)
- Monitor for DNS anomalies
- Flush DNS cache regularly: `ipconfig /flushdns` (Windows) or `systemd-resolve --flush-caches` (Linux)

### DoS/DDoS Attacks

**Types of DoS Attacks:**

| Attack | Layer | Method |
|--------|-------|--------|
| SYN Flood | L4 | Exhaust TCP connection table |
| UDP Flood | L4 | Overwhelm with UDP packets |
| ICMP Flood (Ping of Death) | L3 | Oversize ICMP packets |
| Slowloris | L7 | Keep connections open slowly |
| HTTP Flood | L7 | Legitimate-looking HTTP requests |
| DNS Amplification | L3/L7 | Abuse DNS resolvers for amplification |
| NTP Amplification | L3 | Abuse NTP monlist command |

**SYN Flood Explained:**
```
Attacker sends thousands of SYN packets with spoofed IPs
      ↓
Server opens half-open connections (SYN_RECEIVED)
      ↓
Server's connection table fills up
      ↓
Legitimate users cannot connect
```

**DDoS Defence:**
- Rate limiting
- SYN cookies
- Anycast network diffusion
- CDN / DDoS protection (Cloudflare, AWS Shield)
- Blackhole routing (last resort)
- Over-provisioning bandwidth

---

## 3.13 Lab Exercises & Attack-Defense Mapping

### Lab Environment Requirements
- Kali Linux (attacker)
- Ubuntu/Metasploitable (victim)
- Same virtual network (Host-Only or NAT Network)
- Wireshark installed on all machines

### Lab Exercise List

| # | Exercise | Tools | Difficulty |
|---|----------|-------|------------|
| 1 | Capture and analyse a TCP 3-way handshake | Wireshark | ⭐ |
| 2 | Identify open ports using packet capture | Wireshark, Nmap | ⭐ |
| 3 | Perform subnetting for a 3-department office | Calculator | ⭐ |
| 4 | Analyse DNS queries and find suspicious domains | Wireshark | ⭐⭐ |
| 5 | Perform ARP spoofing in lab and detect it | arpspoof, Wireshark | ⭐⭐ |
| 6 | Execute MITM attack and capture HTTP creds | ettercap, Wireshark | ⭐⭐ |
| 7 | Set up simple firewall rules with iptables | iptables | ⭐⭐ |
| 8 | Detect a port scan in Wireshark | Nmap, Wireshark | ⭐⭐ |
| 9 | Perform DNS spoofing in lab | dnsspoof | ⭐⭐⭐ |
| 10 | Simulate SYN flood and observe with tcpdump | hping3, tcpdump | ⭐⭐⭐ |
| 11 | Analyse a malicious pcap file (CTF-style) | Wireshark | ⭐⭐⭐ |
| 12 | Configure and test Snort IDS rules | Snort | ⭐⭐⭐ |

### Attack-Defense Mapping

| Attack | Layer | Detection | Prevention |
|--------|-------|-----------|------------|
| ARP Spoofing | L2 | arpwatch, Wireshark | DAI, static ARP |
| MAC Flooding | L2 | Port security alerts | Port security |
| DHCP Starvation | L2 | DHCP log monitoring | DHCP snooping |
| IP Spoofing | L3 | Ingress filtering | uRPF, ACLs |
| ICMP Flood | L3 | Traffic monitoring | Rate limiting |
| SYN Flood | L4 | SYN_RECEIVED count | SYN cookies |
| Port Scanning | L4 | IDS (Snort rule) | Firewall |
| DNS Poisoning | L7 | DNS log analysis | DNSSEC |
| HTTP Flood | L7 | WAF, anomaly detection | Rate limiting, CAPTCHA |
| MITM | L2/L3 | Certificate warnings | HSTS, cert pinning |

---

> **Next → [04-operating-systems.md](04-operating-systems.md)** — Master Linux and Windows security.
