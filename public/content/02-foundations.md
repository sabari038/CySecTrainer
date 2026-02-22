# 📘 Module 2 — Foundations of Cyber Security

> **Level:** Beginner | **Duration:** ~4 weeks | **Prerequisites:** None

---

## 2.1 What is Cyber Security?

### Definition
Cyber Security is the practice of protecting systems, networks, programs, and data from digital attacks, unauthorised access, damage, or theft.

### Key Domains
| Domain | Description |
|--------|-------------|
| **Network Security** | Protecting network infrastructure from intrusions |
| **Application Security** | Securing software from vulnerabilities during development and deployment |
| **Information Security** | Protecting data confidentiality, integrity, and availability |
| **Operational Security** | Processes for handling and protecting data assets |
| **Disaster Recovery** | Responding to and recovering from security incidents |
| **End-User Education** | Training people to follow security best practices |

### Why It Matters
- Cybercrime costs projected to reach **$10.5 trillion annually** by 2025 (Cybersecurity Ventures)
- Every organisation needs security — demand for professionals outstrips supply
- A single breach can cost millions in damages, fines, and reputation

---

## 2.2 CIA Triad

The three pillars of information security:

```
         ┌──────────────────┐
         │ CONFIDENTIALITY  │
         │   (Who can see)  │
         └────────┬─────────┘
                  │
    ┌─────────────┼─────────────┐
    │                           │
┌───┴──────────┐    ┌──────────┴───┐
│  INTEGRITY   │    │ AVAILABILITY │
│ (Who can     │    │ (Is it       │
│  change)     │    │  accessible) │
└──────────────┘    └──────────────┘
```

### Confidentiality
- **Goal:** Only authorised users can access data
- **Mechanisms:** Encryption, access controls, authentication
- **Threats:** Data breaches, eavesdropping, social engineering
- **Example:** Encrypting medical records so only doctors and patients can read them

### Integrity
- **Goal:** Data cannot be modified by unauthorised parties
- **Mechanisms:** Hashing, digital signatures, checksums, version control
- **Threats:** MITM attacks, malware, insider threats
- **Example:** Using SHA-256 checksums to verify file downloads haven't been tampered with

### Availability
- **Goal:** Systems and data are accessible when needed
- **Mechanisms:** Redundancy, backups, DDoS protection, load balancing
- **Threats:** DoS/DDoS attacks, hardware failure, ransomware
- **Example:** AWS multi-AZ deployments ensuring 99.99% uptime

### Extended Models
- **AAA:** Authentication, Authorisation, Accounting
- **Parkerian Hexad:** Adds Possession, Authenticity, Utility

---

## 2.3 Threat Landscape

### Threat Types

| Threat Type | Description | Example |
|-------------|-------------|---------|
| **Malware** | Malicious software | Viruses, worms, trojans, ransomware |
| **Phishing** | Social engineering via deceptive messages | Fake bank emails |
| **MITM** | Intercepting communication | WiFi eavesdropping |
| **DoS/DDoS** | Overwhelming services | Botnet traffic floods |
| **SQL Injection** | Database manipulation via input | `' OR 1=1 --` |
| **Zero-Day** | Exploiting unknown vulnerabilities | Before vendor patch |
| **Insider Threat** | Malicious or negligent employees | Data exfiltration |
| **APT** | Persistent, targeted attacks | State-sponsored hacking |

### Threat Actors

| Actor | Motivation | Sophistication |
|-------|-----------|----------------|
| Script Kiddies | Fun, notoriety | Low |
| Hacktivists | Political/social cause | Low–Medium |
| Cybercriminals | Financial gain | Medium–High |
| Insiders | Revenge, financial gain | Varies |
| Nation-States | Espionage, warfare | Very High |
| APT Groups | Strategic objectives | Very High |

### Attack Vectors
- **Email** — Phishing, spear-phishing, BEC
- **Web** — Drive-by downloads, watering holes
- **Network** — Unpatched services, exposed ports
- **Physical** — USB drops, tailgating
- **Supply Chain** — Compromised software updates (e.g., SolarWinds)
- **Social Engineering** — Pretexting, baiting, quid pro quo

---

## 2.4 Risk Assessment & Management

### Key Definitions
- **Asset:** Anything of value (data, hardware, software, people)
- **Vulnerability:** A weakness that can be exploited
- **Threat:** A potential cause of an unwanted incident
- **Risk:** Likelihood × Impact of a threat exploiting a vulnerability
- **Control:** A safeguard or countermeasure

### Risk Formula
```
Risk = Threat × Vulnerability × Impact
```

### Risk Assessment Process

```
1. Identify Assets
      ↓
2. Identify Threats & Vulnerabilities
      ↓
3. Analyse Likelihood & Impact
      ↓
4. Evaluate Risk Level
      ↓
5. Recommend Controls
      ↓
6. Document & Review
```

### Risk Matrix

|  | **Low Impact** | **Medium Impact** | **High Impact** |
|--|---------------|-------------------|-----------------|
| **High Likelihood** | Medium | High | Critical |
| **Medium Likelihood** | Low | Medium | High |
| **Low Likelihood** | Low | Low | Medium |

### Risk Treatment Options
1. **Avoid** — Eliminate the activity causing risk
2. **Mitigate** — Implement controls to reduce risk
3. **Transfer** — Shift risk (insurance, outsourcing)
4. **Accept** — Acknowledge and document the risk

### Frameworks
- **NIST RMF** (Risk Management Framework)
- **ISO 27005** (Information Security Risk Management)
- **FAIR** (Factor Analysis of Information Risk)

---

## 2.5 Cryptography Fundamentals

### Encoding vs Hashing vs Encryption

| Property | Encoding | Hashing | Encryption |
|----------|----------|---------|------------|
| **Purpose** | Data representation | Integrity verification | Confidentiality |
| **Reversible?** | Yes (decode) | No (one-way) | Yes (decrypt with key) |
| **Key required?** | No | No | Yes |
| **Example** | Base64, URL encoding | SHA-256, MD5, bcrypt | AES, RSA |

### Symmetric Encryption
- **Same key** for encryption and decryption
- Fast, suitable for bulk data
- Algorithms: **AES-256**, ChaCha20, 3DES (legacy)
- Problem: Key distribution

```
Plaintext → [ Encrypt with Key K ] → Ciphertext
Ciphertext → [ Decrypt with Key K ] → Plaintext
```

### Asymmetric Encryption
- **Key pair:** Public key (encrypt) + Private key (decrypt)
- Slower but solves key distribution
- Algorithms: **RSA**, ECC, Diffie-Hellman (key exchange)

```
Plaintext → [ Encrypt with Public Key ] → Ciphertext
Ciphertext → [ Decrypt with Private Key ] → Plaintext
```

### Hashing
- One-way function producing fixed-length output
- Any change in input → completely different hash (avalanche effect)
- Use cases: Password storage, file integrity, digital signatures

| Algorithm | Output Length | Status |
|-----------|-------------|--------|
| MD5 | 128-bit | **Broken** — do not use |
| SHA-1 | 160-bit | **Deprecated** |
| SHA-256 | 256-bit | **Secure** |
| SHA-3 | Variable | **Secure** |
| bcrypt | 184-bit | **Secure** (passwords) |

### Public Key Infrastructure (PKI)
- **Certificate Authority (CA):** Issues digital certificates
- **Digital Certificate:** Binds a public key to an identity
- **Certificate chain:** Root CA → Intermediate CA → End-entity
- **X.509:** Standard format for certificates

### Digital Signatures
```
1. Sender hashes the message
2. Sender encrypts hash with their PRIVATE key → Signature
3. Receiver decrypts signature with sender's PUBLIC key
4. Receiver hashes the received message
5. Compare: if hashes match → integrity + authenticity confirmed
```

---

## 2.6 Security Models

### Bell-LaPadula Model (Confidentiality)
- **No Read Up** — A subject cannot read data at a higher classification
- **No Write Down** — A subject cannot write data to a lower classification
- Focus: Preventing information leakage upward

### Biba Model (Integrity)
- **No Read Down** — A subject cannot read data at a lower integrity level
- **No Write Up** — A subject cannot write data to a higher integrity level
- Focus: Preventing corruption of high-integrity data

### Clark-Wilson Model (Integrity)
- Uses **Constrained Data Items (CDI)** and **Transformation Procedures (TP)**
- All modifications must go through well-formed transactions
- Separation of duties enforced
- More practical for commercial applications

### Other Models
| Model | Focus |
|-------|-------|
| **Brewer-Nash (Chinese Wall)** | Conflict of interest prevention |
| **Graham-Denning** | Secure creation/deletion of subjects and objects |
| **Harrison-Ruzzo-Ullman** | Access rights management |

---

## 2.7 Governance, Risk & Compliance (GRC)

### Governance
- **Definition:** Framework of policies, procedures, and controls that guide an organisation's security posture
- **Components:** Board oversight, security strategy, organisational structure, roles & responsibilities

### Key Frameworks

| Framework | Scope | Notes |
|-----------|-------|-------|
| **NIST CSF** | US standard, widely adopted | Identify, Protect, Detect, Respond, Recover |
| **ISO 27001** | International ISMS standard | Certification available |
| **COBIT** | IT governance | Focused on IT management |
| **SOC 2** | Service organisations | Trust Service Criteria |
| **PCI DSS** | Payment card data | Required for card processing |

### Compliance Regulations

| Regulation | Region | Focus |
|------------|--------|-------|
| **GDPR** | EU | Personal data protection |
| **HIPAA** | US | Health data |
| **SOX** | US | Financial reporting |
| **CCPA** | California, US | Consumer privacy |
| **FERPA** | US | Education records |

### NIST Cybersecurity Framework Functions
```
IDENTIFY → PROTECT → DETECT → RESPOND → RECOVER
```
1. **Identify** — Asset management, risk assessment
2. **Protect** — Access control, training, data security
3. **Detect** — Anomaly detection, monitoring
4. **Respond** — Incident response, communications
5. **Recover** — Recovery planning, improvements

---

## 2.8 Security Policies & Frameworks

### Types of Security Policies

| Policy | Purpose |
|--------|---------|
| **Acceptable Use Policy (AUP)** | Defines permitted use of systems |
| **Information Security Policy** | Overall security objectives |
| **Access Control Policy** | Who can access what |
| **Incident Response Policy** | How to handle incidents |
| **Data Classification Policy** | Labelling and handling of data |
| **BYOD Policy** | Personal device usage rules |
| **Password Policy** | Password complexity, rotation, MFA |
| **Remote Work Policy** | Security requirements for remote access |

### Policy Hierarchy
```
Laws & Regulations (GDPR, HIPAA)
      ↓
Standards (ISO 27001, NIST)
      ↓
Policies (Organisational rules)
      ↓
Procedures (Step-by-step how-to)
      ↓
Guidelines (Recommendations)
      ↓
Baselines (Minimum configurations)
```

### Key Standard Bodies
- **NIST** (National Institute of Standards and Technology)
- **ISO/IEC** (International Organization for Standardization)
- **CIS** (Center for Internet Security)
- **OWASP** (Open Web Application Security Project)
- **SANS** (SysAdmin, Audit, Network, Security)

---

## 2.9 Ethics & Cyber Law

### Professional Ethics
- **Authorisation:** Always get written permission before testing
- **Scope:** Stay within defined boundaries
- **Reporting:** Report all findings responsibly
- **Confidentiality:** Protect client data
- **Non-Maleficence:** Do no harm

### Key Cyber Laws

| Law | Region | Summary |
|-----|--------|---------|
| **Computer Fraud and Abuse Act (CFAA)** | US | Criminalises unauthorised access |
| **Computer Misuse Act 1990** | UK | Three offences: access, intent, modification |
| **IT Act 2000 / 2008 Amendment** | India | Covers cybercrime, e-commerce, data protection |
| **GDPR** | EU | Data protection, privacy |
| **DMCA** | US | Digital copyright protection |

### Responsible Disclosure
1. Discover vulnerability
2. Document with evidence
3. Report to vendor through official channels
4. Allow reasonable time for patching (typically 90 days)
5. Disclose publicly after patch (coordinated disclosure)

### Penetration Testing Legality
- **Always** have a signed scope/engagement letter
- **Rules of Engagement (RoE):** Define what you can and cannot do
- **Get Out of Jail Free letter:** Written authorisation from asset owner
- **Document everything:** Timestamps, actions taken, evidence

---

## 2.10 Beginner Exercises & Quizzes

### Exercise 1: CIA Triad Identification
For each scenario, identify which CIA principle is threatened:
1. An attacker modifies a financial database record (**?**)
2. A ransomware attack locks all company files (**?**)
3. An employee's credentials are stolen via phishing (**?**)
4. A DDoS attack takes down an e-commerce website (**?**)
5. An insider copies proprietary source code (**?**)

<details>
<summary>Answers</summary>

1. **Integrity** — Data was modified without authorisation
2. **Availability** — Files are inaccessible
3. **Confidentiality** — Credentials exposed
4. **Availability** — Service unavailable
5. **Confidentiality** — Proprietary data exposed
</details>

### Exercise 2: Threat Actor Classification
Classify each attacker:
1. A 15-year-old using downloaded tools to deface websites
2. A group disrupting a corporation's site for environmental protest
3. A foreign government stealing military secrets
4. A disgruntled employee deleting databases before resignation
5. An organised group stealing credit card data for profit

<details>
<summary>Answers</summary>

1. Script Kiddie
2. Hacktivist
3. Nation-State / APT
4. Insider Threat
5. Cybercriminal
</details>

### Exercise 3: Crypto Identification
Identify whether each is Encoding, Hashing, or Encryption:
1. `SGVsbG8gV29ybGQ=` (**?**)
2. `e3b0c44298fc1c149afbf4c8996fb924` (**?**)
3. AES-256-CBC applied to a file (**?**)
4. `%3Cscript%3Ealert(1)%3C/script%3E` (**?**)
5. bcrypt applied to a user password (**?**)

<details>
<summary>Answers</summary>

1. **Encoding** (Base64)
2. **Hashing** (MD5 — 32 hex chars)
3. **Encryption** (AES-256)
4. **Encoding** (URL encoding)
5. **Hashing** (bcrypt for password storage)
</details>

### Exercise 4: Risk Assessment
Scenario: A small e-commerce company stores customer credit card data in a database.
1. Identify 3 assets
2. List 3 potential threats
3. Identify 2 vulnerabilities
4. Calculate risk level for the top threat (use the risk matrix)
5. Recommend 2 controls

### Exercise 5: Policy Writing
Write a basic password policy for a small company covering:
- Minimum length
- Complexity requirements
- Rotation schedule
- MFA requirements
- Account lockout rules

### Quiz: Foundations Concept Check (20 Questions)

1. What does the "I" in CIA stand for?
2. Name 3 types of malware
3. What is the difference between a threat and a vulnerability?
4. Which encryption type uses a public/private key pair?
5. What hashing algorithm should NEVER be used for passwords?
6. What does NIST CSF stand for?
7. Name the 5 functions of the NIST Framework
8. What law governs data protection in the European Union?
9. What is the typical disclosure window in responsible disclosure?
10. What security model focuses on "No Read Up, No Write Down"?
11. What is the purpose of a digital signature?
12. Define "risk" in the context of information security
13. Name 3 risk treatment options
14. What is an APT?
15. What is the difference between encoding and encryption?
16. What does PKI stand for?
17. Name 2 compliance regulations and their regions
18. What is the purpose of an Acceptable Use Policy?
19. What document should you always have before performing a penetration test?
20. What is the Parkerian Hexad?

<details>
<summary>Answers</summary>

1. Integrity
2. Viruses, worms, trojans, ransomware, spyware (any 3)
3. Threat = potential danger; Vulnerability = weakness that can be exploited
4. Asymmetric encryption
5. MD5 (also SHA-1 is deprecated)
6. National Institute of Standards and Technology Cybersecurity Framework
7. Identify, Protect, Detect, Respond, Recover
8. GDPR (General Data Protection Regulation)
9. 90 days
10. Bell-LaPadula
11. Verify authenticity and integrity of a message
12. Risk = Likelihood × Impact of a threat exploiting a vulnerability
13. Avoid, Mitigate, Transfer, Accept (any 3)
14. Advanced Persistent Threat — a prolonged, targeted attack by sophisticated actors
15. Encoding transforms data format (reversible, no key); Encryption transforms data for confidentiality (reversible, requires key)
16. Public Key Infrastructure
17. GDPR (EU), HIPAA (US), PCI DSS (global), CCPA (California) — any 2
18. Defines what users are and are not allowed to do with company systems
19. A signed scope/engagement letter (Rules of Engagement, authorisation letter)
20. Extends CIA Triad with Possession, Authenticity, and Utility
</details>

---

> **Next → [03-networking.md](03-networking.md)** — Deep dive into networking for security.
