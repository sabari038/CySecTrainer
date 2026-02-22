# 🛡️ Module 5 — Red Team Operations (Extended)

> **Level:** Advanced | **Duration:** ~8 weeks | **Prerequisites:** Modules 2–4

---

## 5.1 The Red Team Methodology (Enhanced)

Red Teaming is about holistically testing an organization's detection and response capabilities, not just finding vulnerabilities like a standard penetration test.

### The Cyber Kill Chain (Lockheed Martin)
1. **Reconnaissance:** Harvesting email addresses, conference information, etc.
2. **Weaponisation:** Coupling exploit with backdoor into deliverable payload.
3. **Delivery:** Delivering weaponized bundle to the victim (e.g., email, web, USB).
4. **Exploitation:** Exploiting a vulnerability to execute code on victim's system.
5. **Installation:** Installing malware on the asset.
6. **Command and Control (C2):** Establishing a command channel for remote manipulation.
7. **Actions on Objectives:** Accomplishing the original goals (data exfiltration, encryption, etc.).

---

## 5.2 Advanced OSINT & Reconnaissance

### Passive Reconnaissance Mastery
Passive recon involves gathering information without directly interacting with the target's infrastructure.

*   **ASN Mapping:** Finding all IP space owned by a company using BGP/ASN databases via `bgp.he.net` or `amass intel`.
*   **Certificate Transparency (CT) Logs:** Monitoring SSL/TLS certificate issuance to find hidden subdomains (`crt.sh`, `certspotter`).
*   **Cloud Asset Discovery:** Finding misconfigured S3 buckets, Azure Blobs, or GCP buckets using tools like `cloud_enum` or `ScoutSuite`.
*   **Employee Profiling:** Using LinkedIn, Hunter.io, and breached data (DeHashed, Leak-Lookup) to build lists of target emails for phishing campaigns and password spraying.

**Advanced Subdomain Enumeration Script:**
```bash
#!/bin/bash
DOMAIN=$1
echo "[+] Running Subfinder..."
subfinder -d $DOMAIN -silent > subs.txt
echo "[+] Running Amass..."
amass enum -passive -d $DOMAIN >> subs.txt
echo "[+] Fetching CT Logs..."
curl -s "https://crt.sh/?q=%.$DOMAIN&output=json" | jq -r '.[].name_value' | sed 's/\*\.//g' >> subs.txt
cat subs.txt | sort -u > final_subs.txt
echo "[+] Found $(wc -l < final_subs.txt) unique subdomains."
```

### Active Reconnaissance Techniques
*   **WAF Bypassing during Scans:** Using slow scanning methodologies, randomized user agents, and fragmented packets in Nmap (`-f`, `--mtu 24`, `--data-length`).
*   **DNS Zone Transfers (AXFR):** Attempting to pull the entire DNS zone file (`dig axfr @ns1.target.com target.com`).

---

## 5.3 Initial Access Strategies

### Spear-Phishing Campaigns
Crafting highly targeted emails with malicious attachments or links.
*   **Payload Types:** Macro-enabled Office documents (VBA), HTML smuggling, malicious LNK files within ISO archives.
*   **Infrastructure:** Setting up domains with age, valid TLS certificates, and proper SPF/DKIM/DMARC records (using tools like GoPhish).

### Password Spraying & Credential Stuffing
Testing common weak passwords against external interfaces (O365, VPNs, OWA).
*   **Tool:** `TREVORspray` or `Blackfire`.
*   **Bypass:** Routing traffic through proxy networks (ProxyCannon, AWS API Gateway) to bypass IP-based rate limiting.

---

## 5.4 Active Directory Attack Deep-Dive

Once inside the network environment, Active Directory is the primary target.

### LLMNR/NBT-NS Poisoning (Responder)
When DNS fails, Windows broadcasts identifying requests.
1. Run `Responder -I eth0 -rdw`.
2. Wait for a user to mistype a share name (`\\filesrvvv`).
3. Capture the NTLMv2 hash.
4. Crack offline: `hashcat -m 5600 hash.txt rockyou.txt`.

### Kerberoasting
Extracting the service ticket (TGS) for service accounts (which often have weak passwords).
```bash
# Using GetUserSPNs.py (Impacket)
python3 GetUserSPNs.py lab.local/user:password -request -dc-ip 10.10.10.10

# Crack the TGS ticket offline
hashcat -m 13100 kerberoast_hash.txt rockyou.txt
```

### AS-REP Roasting
Targeting users without "Do not require Kerberos preauthentication" set.
```bash
python3 GetNPUsers.py lab.local/ -usersfile users.txt -format hashcat -outputfile asrep_hashes.txt
```

### BloodHound & Graph Theory
Using `BloodHound` to map complex trust relationships and find the shortest path to Domain Admin.
*   **Data Collection:** Execute `SharpHound.exe` via C2 or memory.
*   **Analysis:** Look for delegated privileges (GenericAll, WriteDacl) over high-value groups.

---

## 5.5 Advanced Privilege Escalation

### Windows Deep-Dive
*   **Unquoted Service Paths:** Services starting without quotes and containing spaces in their paths can be hijacked.
*   **Token Impersonation:** Exploiting `SeImpersonatePrivilege` using the PrintSpoofer or GodPotato techniques to get `NT AUTHORITY\SYSTEM`.
*   **UAC Bypass:** Using COM hijacking or silent cleanup tasks to execute high-privilege payloads without triggering User Account Control.

### Linux Deep-Dive
*   **SUID/SGID Binaries:** Finding custom binaries with the SUID bit set (`find / -perm -4000 2>/dev/null`). Exploiting via PATH manipulation or buffer overflows.
*   **Capabilities Exploitation:** Binaries with `cap_setuid` or `cap_sys_admin` (`getcap -r / 2>/dev/null`).
*   **Kernel Exploits:** E.g., DirtyPipe (CVE-2022-0847) or DirtyCow. Last resort due to instability risks.

---

## 5.6 Command & Control (C2) Mastery

### Frameworks Overview
*   **Cobalt Strike:** The industry standard. Uses Malleable C2 profiles to disguise traffic.
*   **Sliver / Mythic:** Open-source alternatives gaining massive popularity. Support modern features like BOFs (Beacon Object Files).

### Evasion & Operational Security (OPSEC)
*   **Domain Fronting:** Masking the true C2 destination by using high-reputation CDN domains (increasingly difficult to configure).
*   **In-Memory Loaders:** Executing payloads completely in memory (Reflective DLL Injection) without touching the disk, bypassing static AV signatures.
*   **Living Off The Land (LOLBins):** Using native binaries (`certutil`, `mshta`, `msbuild`) to download and execute payloads.

---

## 5.7 Post-Exploitation & Data Exfiltration

*   **Pivoting / Tunnelling:** Using `Chisel` or `Ligolo-ng` to route attacker tools deep into internal subnets.
*   **Data Exfiltration:** Tunneling data out over DNS (slow but stealthy) or using legitimate cloud services (e.g., uploading to an attacker-controlled S3 bucket to bypass proxy filtering).
*   **DCSync Attack:** Simulating a Domain Controller to extract all Active Directory password hashes (NTDS.dit) using `secretsdump.py`.

> **Next → [06-blue-team](06-blue-team.md)** — Learn how to defend against these advanced red team tactics.
