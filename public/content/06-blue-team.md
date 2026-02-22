# 🔵 Module 6 — Blue Team & Defensive Operations (Extended)

> **Level:** Intermediate–Advanced | **Duration:** ~6 weeks | **Prerequisites:** Modules 2–4

---

## 6.1 Advanced SOC Operations & Architecture

### The SOAR Ecosystem (Security Orchestration, Automation, and Response)
While SIEMs correlate data, SOAR platforms execute automated playbooks.
*   **Ingestion:** Alert triggered in SIEM (Splunk/Sentinel).
*   **Enrichment:** SOAR automatically queries VirusTotal for the IP, pulls user details from Active Directory, and checks Threat Intelligence platforms.
*   **Response:** SOAR executes a script to isolate the host via EDR API, disable the user account, and create a Jira ticket for the analyst.
*   **Tools:** Splunk SOAR (Phantom), Cortex XSOAR, Tines, Shuffle (Open Source).

### Threat Intelligence Platforms (TIP)
Centralizing Threat Intel (IOCs, TTPs, Strategic Intel).
*   **MISP (Malware Information Sharing Platform):** Open-source TIP for gathering, sharing, and correlating indicators of compromise.
*   **STIX/TAXII:** The standard language and transport protocol for sharing threat intel between systems.

---

## 6.2 Advanced Threat Hunting & Proactive Defense

### Hypothesis-Driven Hunting
Moving away from reacting to alerts to actively looking for adversaries.
1.  **Hypothesis:** "Adversaries are bypassing MFA using session hijacking (Pass-the-Cookie)."
2.  **Data Source:** Web proxy logs, Azure AD sign-in logs, host process executions.
3.  **Procedure:** Hunt for multiple simultaneous logins from geographically distant IPs within the same session ID, or `chrome.exe` launching with `--remote-debugging-port`.

### Advanced Log Analysis (Sysmon Deep-Dive)
System Monitor (Sysmon) provides detailed process execution data that standard Windows logs miss.

| Event ID | Focus | Detection Use Case |
| :--- | :--- | :--- |
| **Event 1** | Process Creation | Catching LOLBins (`certutil.exe -urlcache`), suspicious parent-child relationships (Word spawning `cmd.exe`). |
| **Event 3** | Network Connection | Malicious processes calling out to unknown IPs over port 443. |
| **Event 8** | CreateRemoteThread | Process Injection (e.g., malware injecting code into `explorer.exe`). |
| **Event 10** | ProcessAccess | Catching Mimikatz dumping credentials by monitoring access to `lsass.exe`. |
| **Event 22** | DNSEvent | Identifying malicious domain lookups or DNS exfiltration. |

---

## 6.3 Windows & Network Forensics

### The Windows Registry (The Forensic Goldmine)
*   **ShimCache / AppCompatCache:** Proves a file was *executed* on the system, even if it's currently deleted.
*   **Amcache.hve:** Tracks deeply detailed execution history and SHA1 hashes of run files.
*   **UserAssist:** Tracks GUI application execution and last execution time.
*   **Run/RunOnce Keys:** Standard persistence mechanisms (`HKCU\Software\Microsoft\Windows\CurrentVersion\Run`).

### Advanced Memory Forensics (Volatility 3 Profiles)
Memory (RAM) forensics is critical for finding file-less malware, unmapped executables, and extracted encryption keys.
```bash
# Detect hollowed or injected processes
vol -f memory.raw windows.malfind

# Dump cracked passwords straight from memory (if WDigest is enabled)
vol -f memory.raw windows.hashdump
vol -f memory.raw windows.lsadump

# Find hidden network connections the OS API isn't reporting
vol -f memory.raw windows.netscan
```

---

## 6.4 Detection Engineering & Sigma Mastery

### Detection-as-Code
Writing detections that can be version-controlled, tested via CI/CD pipelines, and deployed across different SIEMs automatically.

### Advanced Sigma Rule Construction
Detecting an attacker clearing the Windows Event Logs.
```yaml
title: Security Event Log Cleared
id: 12345678-abcd-1234-abcd-1234567890ab
description: Detects clearing of the Security log via wevtutil or Event Viewer
logsource:
    category: process_creation
    product: windows
detection:
    selection_wevtutil:
        Image|endswith: '\wevtutil.exe'
        CommandLine|contains|all:
            - 'cl'
            - 'Security'
    selection_powershell:
        Image|endswith: '\powershell.exe'
        CommandLine|contains: 'Clear-EventLog'
    condition: selection_wevtutil or selection_powershell
falsepositives:
    - Legitimate administrative script (should be whitelisted)
level: high
tags:
    - attack.defense_evasion
    - attack.t1070.001
```

---

## 6.5 Deception Technology (Honey-Infrastructure)

Deploying fake assets designed expressly to trap attackers. If *anything* touches these assets, it is a high-fidelity alert.

*   **Honeytokens (Fake Credentials):** Placing a fake "Administrator" password in a `sysprep.inf` file or injecting fake AWS Keys into memory. If utilized anywhere globally, an alarm fires.
*   **Honeypots (Fake Services):** Running `cowrie` to simulate a vulnerable SSH server. It logs attacker keystrokes, downloaded malware, and TTPs.
*   **Honey-Shares:** Open SMB shares filled with interesting-looking (but fake) files. When ransomware attempts to encrypt these files, a trigger immediately isolates the host network.

---

## 6.6 Practical Incident Response (Tabletop Enhancements)

### The OODA Loop in IR
*   **Observe:** Gather telemetry from EDR, SIEM, and firewalls.
*   **Orient:** Understand the context (Is this a zero-day? A known ransomware gang? An insider?).
*   **Decide:** Choose the containment strategy (Isolate host vs. Shut down port vs. Monitor silently).
*   **Act:** Execute the containment script.

**Containment Strategy Decision Matrix:**
*   *Malware Infection:* Immediate Endpoint Isolation via EDR.
*   *Compromised Domain Admin Creds:* Reset KRBTGT password (twice), reboot all DCs, reset all admin passwords simultaneously.
*   *Data Exfiltration in Progress:* Blackhole the destination IP/Domain at the core firewall immediately.

> **Next → [07-web-security.md](07-web-security.md)** — Complete OWASP coverage and web attack labs.
