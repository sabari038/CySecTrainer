# 📅 Cyber Security Learning Roadmap — 18-Month Plan

> **From absolute beginner to industry-ready professional.**
> ~15–20 hours/week recommended. Adjust timelines to your pace.

---

## Skill Progression Map

```
┌─────────────────────────────────────────────────────────────────────┐
│  BEGINNER (Months 1–4)                                              │
│  Foundations · Networking · Linux/Windows basics · Lab setup         │
├─────────────────────────────────────────────────────────────────────┤
│  INTERMEDIATE (Months 5–9)                                          │
│  Web Security · Red Team intro · Blue Team intro · First CTFs       │
├─────────────────────────────────────────────────────────────────────┤
│  ADVANCED (Months 10–14)                                            │
│  Advanced exploitation · Threat hunting · Bug bounty · OSCP prep    │
├─────────────────────────────────────────────────────────────────────┤
│  ELITE (Months 15–18)                                               │
│  Cloud/Container sec · DevSecOps · Portfolio · Certs · Specialise   │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Phase 1 — Foundations & Environment (Months 1–4)

### Month 1: Security Fundamentals

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | CIA Triad, threat types, security models | [02-foundations](02-foundations.md) §2.1–2.3 | Notes + quiz |
| 2 | Risk assessment, cryptography basics | [02-foundations](02-foundations.md) §2.4–2.5 | Crypto exercises |
| 3 | Governance, compliance, ethics, cyber law | [02-foundations](02-foundations.md) §2.6–2.9 | Policy draft |
| 4 | Full lab environment build | [10-lab-setup](10-lab-setup.md) | Working lab |

**Phase Gate:** Complete foundations quiz with ≥ 80%. Lab fully operational.

### Month 2: Networking Core

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | OSI model, TCP/IP, subnetting | [03-networking](03-networking.md) §3.1–3.3 | Subnet calculator exercise |
| 2 | DNS, DHCP, ARP, HTTP/HTTPS | [03-networking](03-networking.md) §3.4–3.5 | Protocol analysis |
| 3 | TLS, VPN, NAT/PAT, firewalls | [03-networking](03-networking.md) §3.6–3.9 | TLS handshake diagram |
| 4 | IDS/IPS, Wireshark basics | [03-networking](03-networking.md) §3.10–3.11 | First pcap analysis |

**Phase Gate:** Analyse a provided pcap file and identify 5 anomalies.

### Month 3: Networking Attacks + Linux

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | Network attacks: MITM, ARP spoof | [03-networking](03-networking.md) §3.12 | Attack lab write-up |
| 2 | DNS poisoning, DoS/DDoS | [03-networking](03-networking.md) §3.12–3.13 | Defense mapping |
| 3 | Linux FS, permissions, SUID/SGID | [04-operating-systems](04-operating-systems.md) §4.1–4.2 | PrivEsc exercise |
| 4 | Bash scripting, log analysis, hardening | [04-operating-systems](04-operating-systems.md) §4.3–4.6 | Hardening checklist |

**Phase Gate:** Complete a basic Linux privilege escalation challenge.

### Month 4: Windows + Active Directory

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | AD architecture, Kerberos/NTLM | [04-operating-systems](04-operating-systems.md) §4.7–4.8 | AD lab build |
| 2 | GPO, Registry, PowerShell basics | [04-operating-systems](04-operating-systems.md) §4.9–4.11 | PowerShell scripts |
| 3 | Windows priv-esc, domain attacks | [04-operating-systems](04-operating-systems.md) §4.12–4.13 | Attack chain doc |
| 4 | Review & consolidation | All Phase 1 modules | Phase 1 portfolio write-up |

**Phase Gate:** Compromise an AD lab from foothold to Domain Admin.

---

## Phase 2 — Offensive & Defensive Fundamentals (Months 5–9)

### Month 5: Web Security (OWASP)

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | Broken Access Control, Cryptographic Failures | [07-web-security](07-web-security.md) §A01–A02 | DVWA exercises |
| 2 | Injection (SQLi all forms) | [07-web-security](07-web-security.md) §A03 | SQLi lab write-up |
| 3 | XSS (Reflected, Stored, DOM), CSRF | [07-web-security](07-web-security.md) §A05 | XSS vectors doc |
| 4 | SSRF, Misc config, remaining OWASP | [07-web-security](07-web-security.md) §A04–A10 | OWASP checklist |

**Phase Gate:** Solve all DVWA challenges on Medium difficulty.

### Month 6: Red Team — Recon & Scanning

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | Passive recon, OSINT automation | [05-red-team](05-red-team.md) §5.2–5.3 | OSINT report |
| 2 | Active recon, Nmap mastery | [05-red-team](05-red-team.md) §5.4 | Scan analysis |
| 3 | Enumeration, Gobuster, service fingerprinting | [05-red-team](05-red-team.md) §5.4 | Enumeration playbook |
| 4 | Exploitation basics, Metasploit | [05-red-team](05-red-team.md) §5.5 | First exploit write-up |

**Phase Gate:** Successfully enumerate and exploit a Metasploitable target.

### Month 7: Red Team — Advanced Exploitation

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | Web exploitation: SQLi, XSS, file upload bypass | [05-red-team](05-red-team.md) §5.6 | Burp Suite labs |
| 2 | Priv-esc (Linux + Windows) | [05-red-team](05-red-team.md) §5.7 | PrivEsc cheat sheet |
| 3 | Lateral movement, post-exploitation | [05-red-team](05-red-team.md) §5.8–5.9 | Pivot lab write-up |
| 4 | Password cracking: Hashcat, John, Hydra | [13-tool-mastery](13-tool-mastery.md) | Cracking exercise |

**Phase Gate:** Root a HackTheBox Easy machine and document the full chain.

### Month 8: Blue Team Foundations

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | SOC operations, SIEM concepts | [06-blue-team](06-blue-team.md) §6.1–6.2 | SOC workflow doc |
| 2 | Log analysis, Splunk basics | [06-blue-team](06-blue-team.md) §6.3, §6.12 | Splunk queries |
| 3 | Threat hunting, MITRE ATT&CK | [06-blue-team](06-blue-team.md) §6.4, §6.9 | Hunting hypothesis |
| 4 | Incident response lifecycle | [06-blue-team](06-blue-team.md) §6.5 | IR runbook draft |

**Phase Gate:** Investigate a simulated incident and produce an IR report.

### Month 9: Blue Team Advanced + CTF Start

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | Digital forensics, memory forensics | [06-blue-team](06-blue-team.md) §6.6–6.7 | Volatility lab |
| 2 | Malware analysis basics, detection engineering | [06-blue-team](06-blue-team.md) §6.8, §6.10 | YARA rules |
| 3 | ELK Stack, EDR/XDR | [06-blue-team](06-blue-team.md) §6.11, §6.13 | ELK dashboard |
| 4 | CTF orientation, first challenges | [08-ctf-system](08-ctf-system.md) §8.1–8.3 | 5 CTF solves |

**Phase Gate:** Complete the 30-day CTF training plan from Module 8.

---

## Phase 3 — Specialisation & Real-World Application (Months 10–14)

### Month 10: Advanced Red Team + Malware/RE

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | Malware basics, payload crafting | [05-red-team](05-red-team.md) §5.10 | Custom payload |
| 2 | Reverse engineering basics | [05-red-team](05-red-team.md) §5.11 | CrackMe solutions |
| 3 | BloodHound, CrackMapExec, AD attacks | [05-red-team](05-red-team.md) §5.12 | AD attack graph |
| 4 | Persistence techniques | [05-red-team](05-red-team.md) §5.9 | Persistence lab |

**Phase Gate:** Complete an AD attack chain using BloodHound.

### Month 11: Bug Bounty Launch

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | Recon methodology & automation | [09-bug-bounty](09-bug-bounty.md) §9.1–9.2 | Recon automation script |
| 2 | Target selection, payload crafting | [09-bug-bounty](09-bug-bounty.md) §9.3–9.4 | Target analysis |
| 3 | Bypass techniques, API/JWT/GraphQL | [09-bug-bounty](09-bug-bounty.md) §9.5 + [07-web-security](07-web-security.md) §7.2–7.4 | Bypass cheat sheet |
| 4 | Report writing, first submissions | [09-bug-bounty](09-bug-bounty.md) §9.6–9.8 | First bounty report |

**Phase Gate:** Submit your first valid bug bounty report.

### Month 12: Advanced CTF + Certification Prep Start

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | Crypto + stego CTF challenges | [08-ctf-system](08-ctf-system.md) | CTF write-ups |
| 2 | Binary exploitation / pwn | [08-ctf-system](08-ctf-system.md) | Pwn solutions |
| 3 | Security+ or eJPT study begins | [12-certifications](12-certifications.md) | Study plan |
| 4 | Practice exams, weak-area review | [12-certifications](12-certifications.md) | Practice score |

**Phase Gate:** Score ≥ 75% on practice certification exam.

### Month 13: Certification Exam + API Security

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | Final cert prep (Security+ or eJPT) | [12-certifications](12-certifications.md) | Exam attempt |
| 2 | API security deep dive | [07-web-security](07-web-security.md) §7.2 | API pentest report |
| 3 | JWT attacks, GraphQL exploitation | [07-web-security](07-web-security.md) §7.3–7.4 | Exploitation lab |
| 4 | Cloud security basics (AWS) | [07-web-security](07-web-security.md) §7.5 | AWS sec audit |

**Phase Gate:** Pass first certification. Complete API security module.

### Month 14: OSCP / PNPT Prep Start

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | OSCP methodology, Proving Grounds | [12-certifications](12-certifications.md) §12.3 | 2 PG boxes |
| 2 | Buffer overflow basics | — | BOF exercises |
| 3 | AD exploitation for OSCP | [04-operating-systems](04-operating-systems.md) §4.13 | AD chain |
| 4 | Report writing practice | [09-bug-bounty](09-bug-bounty.md) §9.6 | Full pentest report |

**Phase Gate:** Root 10 Proving Grounds/HTB machines with full write-ups.

---

## Phase 4 — Elite & Portfolio (Months 15–18)

### Month 15: Advanced Topics — Cloud + Containers

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | Zero Trust architecture | [11-advanced-topics](11-advanced-topics.md) §11.1 | ZT design doc |
| 2 | Cloud security (AWS, Azure) | [11-advanced-topics](11-advanced-topics.md) §11.2 | Cloud audit |
| 3 | Docker security | [11-advanced-topics](11-advanced-topics.md) §11.3 | Container hardening |
| 4 | Kubernetes security | [11-advanced-topics](11-advanced-topics.md) §11.4 | K8s pentest |

**Phase Gate:** Audit and harden a containerised application.

### Month 16: DevSecOps + Emerging Threats

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | DevSecOps pipeline | [11-advanced-topics](11-advanced-topics.md) §11.5 | CI/CD sec pipeline |
| 2 | Secure coding practices | [11-advanced-topics](11-advanced-topics.md) §11.6 | Code review exercise |
| 3 | IoT security | [11-advanced-topics](11-advanced-topics.md) §11.7 | IoT threat model |
| 4 | Mobile security | [11-advanced-topics](11-advanced-topics.md) §11.8 | Mobile pentest report |

**Phase Gate:** Build a DevSecOps pipeline with SAST/DAST integration.

### Month 17: AI Security + Portfolio Build

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | AI/ML security risks | [11-advanced-topics](11-advanced-topics.md) §11.9 | AI threat analysis |
| 2 | Portfolio project #1 | [15-portfolio-projects](15-portfolio-projects.md) | GitHub repo live |
| 3 | Portfolio project #2 | [15-portfolio-projects](15-portfolio-projects.md) | GitHub repo live |
| 4 | Portfolio project #3 | [15-portfolio-projects](15-portfolio-projects.md) | GitHub repo live |

**Phase Gate:** 3 polished portfolio projects on GitHub.

### Month 18: Final Polish + Job Readiness

| Week | Focus | Module | Deliverable |
|------|-------|--------|-------------|
| 1 | Resume & LinkedIn optimisation | — | Updated profiles |
| 2 | Blog writing (write-ups, research) | — | 3 published posts |
| 3 | Mock interviews, CTF competition | — | Interview prep |
| 4 | OSCP/PNPT exam attempt (if ready) | [12-certifications](12-certifications.md) | Exam submission |

**Phase Gate:** Portfolio complete. Job applications started. Cert exams passed or scheduled.

---

## Weekly Study Cadence (Template)

| Day | Block (2–3 hrs) | Focus |
|-----|-----------------|-------|
| Mon | Theory | Read module, take notes |
| Tue | Lab | Hands-on exercises |
| Wed | Tools | Practise with tools |
| Thu | CTF / Bug Bounty | Solve challenges |
| Fri | Blue Team | Detection / IR practice |
| Sat | Project / Portfolio | Build, document, push |
| Sun | Review | Quiz, revise weak areas |

---

## Milestones Summary

| Milestone | Target Month | Validation |
|-----------|-------------|------------|
| Lab environment fully operational | 1 | All VMs running |
| First network attack simulation | 3 | Lab write-up |
| AD compromise (foothold → DA) | 4 | Attack chain document |
| OWASP Top 10 complete | 5 | DVWA Medium cleared |
| First HTB root | 7 | Published write-up |
| First IR report | 8 | Simulated incident |
| First cert (Security+ / eJPT) | 13 | Pass certificate |
| First bug bounty submission | 11 | Valid report accepted |
| 3 portfolio projects live | 17 | GitHub repos |
| OSCP / PNPT attempt | 18 | Exam |

---

> **Next → [02-foundations.md](02-foundations.md)** — Start your journey with security fundamentals.
