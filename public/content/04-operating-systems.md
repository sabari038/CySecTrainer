# 💻 Module 4 — Operating Systems Security (Extended)

> **Level:** Intermediate | **Duration:** ~4 weeks | **Prerequisites:** Modules 2–3

---

## 4.1 Linux Deep Dive & Hardening

### The Linux Filesystem Standard (FHS)
Understanding where to look for artifacts and vulnerabilities:
*   `/etc` — Configuration files (e.g., `/etc/passwd`, `/etc/shadow`)
*   `/var` — Variable data, especially logs (`/var/log/auth.log`) and web directories (`/var/www/html`)
*   `/tmp` & `/dev/shm` — World-writable directories, usually the staging ground for attacker payloads.
*   `/opt` — Optional third-party software (often configured insecurely by vendors).
*   `/proc` — Virtual filesystem providing kernel and process information (e.g., `/proc/sys/kernel/hostname`, or `/proc/1234/environ` to steal environment variables).

### Linux Permissions & ACLs
*   Standard Permissions: `rwxr-xr-x` (User: read/write/execute, Group: read/execute, Others: read/execute).
*   **SUID (Set User ID):** If an executable has the SUID bit set (`-rwsr-xr-x`), it executes with the privileges of the file *owner* (often root), regardless of who runs it. This is a primary vector for privilege escalation.
    *   Find SUIDs: `find / -perm -4000 2>/dev/null`
*   **SGID (Set Group ID):** Executes with file's group privileges (`-rwxr-sr-x`).
*   **Sticky Bit:** Ensures only the file owner can delete a file within a shared directory like `/tmp` (`drwxrwxrwt`).

### Advanced Linux Hardening (Kernel Level)
```bash
# Disable core dumps (prevents memory extraction via crashes)
echo "* hard core 0" >> /etc/security/limits.conf

# Randomize Virtual Address Space (ASLR)
sysctl -w kernel.randomize_va_space=2

# Restrict dmesg (kernel ring buffer) to root to hide kernel pointer addresses
sysctl -w kernel.dmesg_restrict=1

# Disable unprivileged eBPF (Extended Berkeley Packet Filter - often abused)
sysctl -w kernel.unprivileged_bpf_disabled=1

# Disable USB storage modules (for physical security)
echo "install usb-storage /bin/true" >> /etc/modprobe.d/disable-usb-storage.conf
```

### Mandatory Access Control (MAC)
Standard Linux uses Discretionary Access Control (DAC). MAC systems confine programs to a strict set of resources, even if the program runs as root.
*   **SELinux (Red Hat/CentOS):** Uses complex security contexts (`user_u:object_r:httpd_sys_content_t:s0`).
*   **AppArmor (Ubuntu/Debian):** Uses simpler path-based profiles.
*   *Red Team Note:* Always check if SELinux/AppArmor is enforcing before attempting complex exploits. (`sestatus` or `aa-status`).

---

## 4.2 Windows Architecture & Internals

### The Windows API & Syscalls
Windows applications don't talk directly to the hardware. They use the Win32 API (`kernel32.dll`, `user32.dll`), which calls the Native API (`ntdll.dll`), which then transitions to Kernel mode (Ring 0) via a **syscall**.
*   *Red Team Note:* Modern EDRs hook `ntdll.dll` to detect malicious API calls (like `CreateRemoteThread`). Attackers bypass this by making "Direct Syscalls" from their own code, completely skipping the hooked `ntdll.dll`.

### Windows Registry Mastery
The Registry is a hierarchical database storing low-level settings.
*   **HKEY_LOCAL_MACHINE (HKLM):** System-wide settings.
*   **HKEY_CURRENT_USER (HKCU):** User-specific settings.
*   **Persistence Vectors:** Run keys, Services, Scheduled Tasks, Image File Execution Options (IFEO).
    *   *Example:* Creating a key in `HKLM\Software\Microsoft\Windows NT\CurrentVersion\Image File Execution Options\sethc.exe` pointing to `cmd.exe` provides a SYSTEM shell at the login screen when pressing Shift 5 times (Sticky Keys).

### Windows Privilege Escalation Vectors
*   **Unquoted Service Paths:** Service `C:\Program Files\My App\service.exe` will attempt to execute `C:\Program.exe` if no quotes surround the path.
*   **Insecure Service Permissions:** Using `accesschk.exe` to see if `BUILTIN\Users` has `SERVICE_CHANGE_CONFIG` rights. If so, change the `binpath` to add the user to local admins.
*   **AlwaysInstallElevated:** If this registry key is set to 1, any standard user can install an MSI file... which executes as SYSTEM.
*   **Token Impersonation:** Exploiting `SeImpersonatePrivilege` (often held by IIS or SQL service accounts) to escalate to SYSTEM using tools like SweetPotato or PrintSpoofer.

---

## 4.3 Active Directory Deep Dive

Active Directory (AD) is the heart of 90% of corporate networks. If AD falls, the entire organization falls.

### Core AD Concepts
*   **Domain Controller (DC):** The server running AD DS. It holds the `NTDS.DIT` file (the database containing all hashes).
*   **Forests & Domains:** A domain is a logical boundary. A Forest is a collection of domains with trust relationships.
*   **Trusts:** Can be one-way or two-way. Example: "Domain A trusts Domain B" means Domain B users can access Domain A resources (but not vice versa).

### Authentication Protocols
*   **NTLM:** Legacy challenge-response protocol. Vulnerable to Relay attacks and Pass-the-Hash.
*   **Kerberos:** The modern standard. Uses a system of Tickets.
    1. User authenticates via password hash to the KDC (Key Distribution Center/Domain Controller) requesting a Ticket Granting Ticket (TGT) (AS-REQ).
    2. KDC verifies and returns the TGT (AS-REP).
    3. User presents TGT requesting access to a specific service (e.g., a File Share) (TGS-REQ).
    4. KDC provides a Ticket Granting Service (TGS) ticket (TGS-REP).
    5. User presents TGS to the File Share to gain access.

### Advanced AD Attacks
*   **Kerberoasting:** Requesting TGS tickets for accounts with Service Principal Names (SPNs) registered. The TGS is encrypted with the service account's NTLM hash. Attackers extract the ticket and crack it offline.
*   **AS-REP Roasting:** If a user doesn't require "Kerberos Preauthentication", an attacker can request an AS-REP for that user *without* a password, receiving a message encrypted with the user's hash (which is then cracked offline).
*   **Golden Ticket:** If an attacker compromises the `KRBTGT` account hash (the master key of the domain), they can forge TGTs for any user, granting total persistence even if passwords are changed.
*   **Silver Ticket:** Forging a TGS ticket for a specific service using the service account's hash.

---

> **Next → [05-red-team.md](05-red-team.md)** — Put these OS/AD vulnerabilities to the test in Red Team operations.
