# 🖥️ Module 10 — Lab Environment Setup (Extended)

> **Level:** All Levels | **Duration:** Ongoing | **Objective:** Build safe environments to execute live malware and exploits.

---

## 10.1 The Philosophy of the Homelab

You cannot learn cybersecurity by reading. You must break things. A homelab provides a legally safe, isolated environment to detonate malware, simulate Active Directory environments, and practice incident response.

**The Golden Rules of Lab Building:**
1.  **Isolation:** The vulnerable lab network MUST NOT be able to route traffic to your host OS network or the internet (unless explicitly needed for a specific tool setup). Use Host-Only adapters or Internal Networks in your hypervisor.
2.  **Snapshots:** Always take a snapshot of a configured vulnerable machine *before* you attack it. Exploits often break the underlying services.
3.  **Documentation:** Document your network topology. IP spaces matter when practicing pivoting and routing.

---

## 10.2 Type 1 vs Type 2 Hypervisors

### Type 2 (Desktop Virtualization)
Runs on top of your existing OS (Windows/Mac/Linux). Perfect for beginners and laptops.
*   **VirtualBox:** Free, open-source, massive community support. Setup is simple but performance can lag under heavy load.
*   **VMware Workstation Pro / Fusion:** Now free for personal use! Much better performance and networking capabilities than VirtualBox. Recommended.

### Type 1 (Bare-Metal Virtualization)
Installs directly onto the hardware, acting as the OS. Used in enterprise environments.
*   **Proxmox VE:** Free, incredibly powerful. Best if you have an old desktop PC or a dedicated mini-PC (like an Intel NUC) to run 24/7.
*   **VMware ESXi:** The corporate standard, but the free tier has restrictions.

---

## 10.3 The Attack Box (Kali / Parrot)

Your primary offensive platform.
1.  **Download:** Do not install Kali as a primary OS. Download the pre-built VMware/VirtualBox image from Offensive Security.
2.  **Networking:** Set network adapter to `NAT` for initial updates, then switch to `Internal Network` for attacking.
3.  **Mandatory Customizations:**
    *   Setup `tmux` or `terminator` for split-pane terminal workflow.
    *   Install `Seclists` (the ultimate wordlist repository): `sudo apt install seclists`.
    *   Configure `zsh` with autosuggestions and syntax highlighting to save time.

---

## 10.4 The Vulnerable Web Infrastructure

Don't attack public websites. Build your own.

### Docker-based Labs
The fastest way to spin up web apps. Run these inside an isolated Ubuntu VM.
*   **OWASP Juice Shop:** A massive, modern web application riddled with the entire OWASP Top 10.
    ```bash
    docker run --rm -p 3000:3000 bkimminich/juice-shop
    ```
*   **DVWA (Damn Vulnerable Web App):** A PHP/MySQL app designed to practice very specific SQLi and XSS scenarios.
*   **bWAPP:** Extensive "buggy web application" covering hundreds of scenarios.

---

## 10.5 The Active Directory Enterprise Lab

Building a mini-corporate network to practice Red Team and Blue Team actions.

### 1. The Domain Controller (DC)
*   **OS:** Windows Server 2019/2022 (Evaluation ISO is free for 180 days).
*   **Configuration:** Install Active Directory Domain Services (AD DS). Promote the server to a DC. Create a forest (e.g., `marvel.local`).
*   **Network:** Assign a static IP (`192.168.10.10`).

### 2. The Workstation (Windows 10/11)
*   **OS:** Windows 10 Enterprise (Evaluation ISO).
*   **Configuration:** Join the machine to the domain. Create vulnerable misconfigurations (Add users to local administrators, create file shares with weak permissions).

### 3. Automated Lab Deployment (Advanced)
If you don't want to click through 50 Windows installation screens:
*   **GOAD (Game of Active Directory):** A vulnerable Active Directory environment that can be deployed automatically via Vagrant and Ansible using VirtualBox or Proxmox. Contains multiple forests, trusts, and hundreds of intentional misconfigurations.
*   **DetectionLab:** (Blue Team focused) Deploys Windows machines pre-configured with Sysmon, Splunk, Zeek, and Fleet/Osquery to immediately start hunting attackers.

---

## 10.6 The Cloud Security Lab (Terraform)

Practicing Cloud Security requires real cloud infrastructure. You must be extremely careful to avoid generating a massive AWS bill.

*   **Infrastructure as Code (IaC):** Use Terraform to deploy and destroy your vulnerable infrastructure automatically.
*   **CloudGoat:** Developed by Rhino Security Labs. A "Vulnerable by Design" AWS deployment tool. It sets up scenarios like "Compromise an EC2 instance to escalate to full Admin rights."
    *   *Usage:* `cloudgoat create rce_web_app` -> Attack -> `cloudgoat destroy rce_web_app`.
*   **Terraform-Goat:** Similar concept, covering AWS, Azure, and GCP multi-cloud vulnerable scenarios.

> **Next → [11-advanced-topics.md](11-advanced-topics.md)** — Dive deep into DevSecOps, Cloud APIs, and Advanced Networks.
