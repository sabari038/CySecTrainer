# 🚀 Module 11 — Advanced Topics (Extended)

> **Level:** Expert | **Duration:** Ongoing | **Prerequisites:** Modules 1–10

---

## 11.1 Zero Trust Architecture (ZTA)

Zero Trust assumes the network is automatically compromised. "Never Trust, Always Verify."

*   **Identity First:** Strong MFA, Device Posture checking (Is the device patched? Is EDR running?).
*   **Micro-segmentation:** Replacing flat networks. If Server A is compromised, it cannot natively talk to Server B without an explicit policy allowing it.
*   **Continuous Analytics:** Monitoring user behavior continuously after login, not just at the authentication gate. Tools like BeyondCorp, Zscaler, or Palo Alto Prisma Access.

## 11.2 Cloud Security Deep-Dive (AWS, Azure, GCP)

### AWS Security Mastery
*   **IAM (Identity & Access Management):** The core of AWS security. Least Privilege is critical.
    *   *Attack Vector:* Over-permissive roles (e.g., `s3:*` or `iam:PassRole`) allowing privilege escalation.
*   **CloudTrail & GuardDuty:** CloudTrail logs every API call made in the account. GuardDuty uses ML to detect malicious activity (like a known tor exit node calling your API).
*   **VPC Security:** Security Groups (Stateful) vs. Network ACLs (Stateless).

### Azure Security Mastery
*   **Entra ID (formerly Azure AD):** Synchronized with on-prem AD. Attackers often pivot from on-prem to the cloud using tools like `AADInternals`.
*   **Conditional Access Policies (CAP):** "If user is from outside the US, require MFA and block legacy authentication."
*   **Azure Key Vault:** Centralized storage for secrets and certificates.

### Cloud Attack Vectors (The Pivot)
1.  **SSRF to Metadata:** Compromise an EC2 instance via Web Security (Module 7). Hit `169.254.169.254` to steal the IAM role token.
2.  **S3 Bucket Enumeration:** Using tools like `AWSBucketDump` to find open buckets containing `.env` files or PII.
3.  **Shadow Admins:** Users with `iam:AttachUserPolicy` who can grant themselves `AdministratorAccess`.

---

## 11.3 Container & Kubernetes Security

### Docker Security
Docker runs containers that share the host OS kernel.
*   **Namespaces:** Isolate processes (PID), networking (NET), and mount points (MNT).
*   **Cgroups:** Limit resource usage (CPU/Memory) to prevent Denial of Service.
*   *Attack Vector:* Running a container privileged (`--privileged`). Privileged containers have almost all Linux capabilities and can mount the host filesystem, resulting in instant escape to the host node.

### Kubernetes (K8s) Security
K8s orchestrates thousands of containers across many nodes.
*   **RBAC (Role-Based Access Control):** Controlling who can execute `kubectl exec` or create new pods.
*   **Network Policies:** The "firewall" of K8s. By default, any pod can talk to any other pod. Network Policies must explicitly restrict traffic (e.g., Frontend Pod can talk to Backend Pod, but nothing else).
*   **Secrets Management:** By default, K8s secrets are just Base64 encoded (not encrypted). Attackers who compromise the `etcd` database can steal all cluster secrets.
*   *Attack Vector:* Compromising a worker node, extracting the Kubelet certificate, and using it to query the API server for secrets from *other* namespaces.

---

## 11.4 DevSecOps & Secure CI/CD Pipelines

Security should not be a gate at the end of development. It must "Shift Left."

*   **SAST (Static Application Security Testing):** Analyzing source code for vulnerabilities (SonarQube, Semgrep, Checkmarx) *before* the code is compiled.
*   **SCA (Software Composition Analysis):** Scanning `package.json` or `requirements.txt` for known vulnerable third-party libraries (Snyk, Dependabot).
*   **DAST (Dynamic Application Security Testing):** Scanning the running application for vulnerabilities in staging (OWASP ZAP).
*   **Pipeline Security:** Protecting the CI/CD server itself (GitHub Actions, Jenkins, GitLab CI). If an attacker compromises Jenkins, they can inject malicious code directly into the production builds (Supply Chain Attack, ala SolarWinds).

---

## 11.5 Advanced Cryptography & Post-Quantum Prep

### Modern Cryptography Flaws
*   **Implementation Errors:** Cryptography is rarely broken mathematically; it is broken in implementation (e.g., hardcoded IVs, reusing a nonce in AES-GCM).
*   **Key Management:** Secrets stored in GitHub repositories instead of Hashicorp Vault or AWS KMS.

### Post-Quantum Cryptography (PQC)
Quantum computers (using Shor's Algorithm) will eventually break RSA and Elliptic Curve Cryptography.
*   **Symmetric Systems (AES-256):** Safe against quantum attacks (Grover's algorithm halves the bit strength, so AES-256 effectively becomes AES-128).
*   **Asymmetric Systems (RSA-2048):** Dead. Must transition to Lattice-based cryptography (e.g., CRYSTALS-Kyber, CRYSTALS-Dilithium) as standardized by NIST.

---

> **Next → [12-certifications.md](12-certifications.md)** — Prove your advanced knowledge to the industry.
