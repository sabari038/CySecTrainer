# 🧰 Module 13 — Tool Mastery Checklist (Extended)

> **Level:** All Levels | **Usage:** Reference & Tracking

The true mark of a professional isn't knowing *every* tool, but deeply mastering a core subset. Stop collecting tools; start mastering them.

---

## 13.1 Reconnaissance & OSINT

- [ ] **Nmap:** The undisputed king. You must know how to bypass firewalls `-f`, `--mtu`, save mass output `-oA`, and use the NSE scripts `--script=vuln`.
- [ ] **Masscan / Naabu:** For scanning /16 or /8 subnets (entire country IP ranges) in minutes. Nmap is too slow for this.
- [ ] **Amass:** Deep dive horizontal and vertical subdomain enumeration using ASN mapping.
- [ ] **Subfinder:** Extremely fast passive subdomain discovery.
- [ ] **Maltego:** Visualizing complex OSINT relationships (people, companies, domains).

## 13.2 Web Application Security

- [ ] **Burp Suite (Pro/Community):** The center of the universe for web hacking. Master the Repeater, Intruder (Sniper vs. Pitchfork), and writing Match/Replace rules.
- [ ] **Caido:** The lightweight, Rust-based alternative to Burp Suite gaining massive popularity.
- [ ] **ffuf (Fuzz Faster U Fool):** The best web directory/virtual host fuzzer written in Go.
- [ ] **sqlmap:** Automating SQL injections. Learn the `--os-shell` and `--tamper` scripts (for WAF bypass).
- [ ] **Nuclei:** Fast, template-based vulnerability scanner. Used heavily in bug bounties to scan thousands of hosts simultaneously for new CVEs.

## 13.3 Network & Infrastructure Attacks

- [ ] **Responder:** Capturing LLMNR/NBT-NS hashes on local Windows networks.
- [ ] **Impacket:** A massive collection of Python classes. You must know `secretsdump.py`, `psexec.py`, and `GetUserSPNs.py`.
- [ ] **Metasploit Framework (MSF):** Learn the database backend (`workspace`), `msfvenom` for generating payloads (`windows/x64/meterpreter/reverse_tcp`), and the `multi/handler`.
- [ ] **CrackMapExec (now NetExec):** The "Swiss Army Knife" for pentesting Active Directory. Spraying passwords, checking local admin access, and executing commands across /24 subnets.
- [ ] **BloodHound:** Graph theory applied to Active Directory. Finding the path of least resistance to Domain Admin.

## 13.4 Post-Exploitation & C2

- [ ] **Mimikatz:** Extracting plaintext passwords, hashes, and Kerberos tickets from memory (`lsass.exe`).
- [ ] **Chisel:** Setting up reverse SOCKS5 proxies to tunnel your Kali tools through a compromised Windows server into the internal network.
- [ ] **Ligolo-ng:** A modern, TUN interface-based pivoting tool (far superior to proxychains for complex routing).
- [ ] **Sliver / Mythic:** Open-source Command and Control (C2) frameworks. Used if you cannot afford Cobalt Strike.

## 13.5 Blue Team & Forensics

- [ ] **Wireshark:** Master display filters (`ip.addr == x.x.x.x && tcp.port == 443`), following TCP streams, and identifying plaintext credentials (HTTP/FTP logs).
- [ ] **Splunk:** The predominant SIEM. Learn SPL (Search Processing Language) to correlate authentication failures across multiple AD servers.
- [ ] **Volatility 3:** Extracting processes and network connections from RAM dumps (`.raw` / `.vmem` files).
- [ ] **Velociraptor:** Advanced endpoint visibility and digital forensics. Running VQL queries across 10,000 enterprise endpoints in seconds.
- [ ] **Ghidra / x64dbg:** For tearing apart malware executables and analyzing their behavior.

---

> **Next → [14-study-schedule-resources.md](14-study-schedule-resources.md)** — Structure a routine to master these tools.
