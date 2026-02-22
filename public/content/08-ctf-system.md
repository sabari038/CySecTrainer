# 🚩 Module 8 — CTF System (Extended)

> **Level:** All Levels | **Pacing:** Weekly continuous | **Objective:** Applied practical training

---

## 8.1 The Psychology of CTFs
Capture The Flag (CTF) is not just a game; it's a high-stress simulation of a real-world cyber engagement. Top engineers use CTFs to stay intimately familiar with the command line under pressure.
*   **Jeopardy Style:** Categories like Web, Crypto, Pwn, Reverse Engineering, and Forensics. You solve challenges for points.
*   **Attack/Defense:** Every team is given an identical vulnerable server. You must patch your server while simultaneously exploiting other teams' servers. (Highly advanced).

## 8.2 Deep Dive: Exploitation Categories

### 1. Binary Exploitation (Pwn)
Attacking compiled C/C++ binaries.
*   **Buffer Overflows:** Overwriting the Instruction Pointer (`EIP`/`RIP`) to point to your custom shellcode.
*   **Return Oriented Programming (ROP):** When memory is non-executable (NX/DEP is enabled), you chain together small snippets of existing executable code ("gadgets") ending in `ret` instructions to bypass protections.
*   **Format String Vulnerabilities:** Exploiting `printf(user_input)` to read/write arbitrary memory locations (`%x`, `%n`).

### 2. Reverse Engineering (Rev)
Decompiling and understanding unknown binaries.
*   **Static Analysis:** Reading assembly in Ghidra or IDA Pro without running the program. Finding hardcoded flags, understanding logic branches.
*   **Dynamic Analysis:** Running the binary in a debugger (GDB/GEF) and setting breakpoints (`b main`) to observe memory registers `RAX`, `RDI`, etc.
*   **Tools to Master:** Ghidra, x64dbg, GDB (with GEF or Pwndbg), Radare2.

### 3. Cryptography (Crypto)
*   **Modern Crypto Flaws:** Exploiting RSA when `p` and `q` are too close together (Fermat's Factorization), or when the public exponent `e` is too small (Hastad's Broadcast Attack).
*   **Block Cipher Attacks:** Bit-flipping attacks in CBC mode, or Padding Oracle attacks.
*   **Math Required:** Modular arithmetic, XOR properties, prime factorization techniques. (Use SageMath for complex solving).

## 8.3 Advanced 60-Day Aggressive Training Plan

To move from beginner to competitive player:

**Phase 1: Tool Muscle Memory (Days 1-15)**
*   Play strictly on *PicoCTF* and live in the terminal.
*   Goal: Solve 50 introductory challenges without touching a mouse.
*   Focus: Basic Linux commands, basic python scripting (using `pwntools`), grep/awk.

**Phase 2: The HackTheBox Gauntlet (Days 16-45)**
*   Buy HTB VIP. Work entirely through the "Starting Point" paths.
*   Move to retired easy/medium Linux boxes.
*   Goal: Root 10 machines. Write a markdown writeup for *every* machine. Do not just blindly follow tutorials—understand the *why*.

**Phase 3: The Active Roster (Days 46-60)**
*   Register for team-based weekly CTFs on *CTFtime.org*.
*   Goal: Compete in 3 live weekend events. You will likely fail. The goal is to collect the writeups from the winners on Monday and study them fiercely.

## 8.4 Building Your CTF Arsenal

*   **OS:** Kali Linux or Parrot OS VM.
*   **Terminal:** Terminator or Tmux (you need split panes).
*   **The Golden Scripting Library:** Python `pwntools`. 

```python
# A simple pwntools script to automate connection and exploit delivery
from pwn import *

# Connect to the remote challenge server
target = remote('ctf.example.com', 1337)

# Receive output until a prompt
target.recvuntil(b"Enter your payload:")

# Craft a buffer overflow: 64 bytes of junk + the address of a 'win' function
payload = b"A" * 64 + p64(0x401156)

# Send the payload
target.sendline(payload)

# Drop to an interactive shell
target.interactive()
```

> **Next → [09-bug-bounty.md](09-bug-bounty.md)** — Start getting paid for your offensive skills.
