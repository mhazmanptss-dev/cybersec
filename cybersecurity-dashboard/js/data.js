// data.js — Centralised data for Cybersecurity Fundamentals Dashboard
// All variables are global (no export) — accessible from other JS files.

// ─────────────────────────────────────────────
// 1. TOPICS
// ─────────────────────────────────────────────
const topics = [
  {
    id: 1,
    name: "CIA Triad",
    description: "Confidentiality, Integrity, and Availability — the three core principles of information security."
  },
  {
    id: 2,
    name: "Cryptography Basics",
    description: "Symmetric and asymmetric encryption, hashing algorithms, digital signatures, and PKI fundamentals."
  },
  {
    id: 3,
    name: "Network Security",
    description: "Securing network infrastructure including protocols, VPNs, SSL/TLS, and common network attack vectors."
  },
  {
    id: 4,
    name: "Malware & Threats",
    description: "Types of malware (viruses, worms, ransomware, trojans) and modern threat landscape including APTs."
  },
  {
    id: 5,
    name: "Firewalls & IDS",
    description: "Packet filtering, stateful inspection, intrusion detection and prevention systems (IDS/IPS)."
  },
  {
    id: 6,
    name: "Social Engineering",
    description: "Human-based attack techniques including phishing, pretexting, baiting, and tailgating."
  }
];

// ─────────────────────────────────────────────
// 2. QUIZ DATA (10 MCQ)
// answer = index of correct option (0–3)
// explanation = shown after submit
// ─────────────────────────────────────────────
const quizData = [
  {
    id: 1,
    question: "Which component of the CIA Triad ensures that information is accessible to authorised users when needed?",
    options: ["Confidentiality", "Integrity", "Availability", "Authentication"],
    answer: 2,
    explanation: "Availability ensures that systems, networks, and data are accessible to authorised users whenever needed. DoS attacks typically target this component."
  },
  {
    id: 2,
    question: "Which of the following best describes Confidentiality in the CIA Triad?",
    options: [
      "Ensuring data is accurate and unaltered",
      "Ensuring data is accessible at all times",
      "Ensuring data is only accessible to authorised individuals",
      "Ensuring data is backed up regularly"
    ],
    answer: 2,
    explanation: "Confidentiality means protecting information from being accessed by unauthorised parties. Encryption and access controls are common mechanisms."
  },
  {
    id: 3,
    question: "AES (Advanced Encryption Standard) is an example of which type of encryption?",
    options: ["Asymmetric encryption", "Symmetric encryption", "Hashing", "Digital signature"],
    answer: 1,
    explanation: "AES is a symmetric encryption algorithm — the same key is used for both encryption and decryption. It is widely used in protocols like TLS and file encryption."
  },
  {
    id: 4,
    question: "Which cryptographic algorithm is commonly used for creating digital signatures?",
    options: ["AES", "MD5", "RSA", "DES"],
    answer: 2,
    explanation: "RSA (Rivest–Shamir–Adleman) is an asymmetric algorithm widely used for digital signatures and key exchange. The sender signs with a private key; receivers verify with the public key."
  },
  {
    id: 5,
    question: "What is the primary purpose of a VPN (Virtual Private Network)?",
    options: [
      "To increase internet speed",
      "To block malware from entering a network",
      "To create an encrypted tunnel over a public network",
      "To assign IP addresses dynamically"
    ],
    answer: 2,
    explanation: "A VPN creates an encrypted tunnel between the client and server over a public network (e.g., the internet), protecting data confidentiality and integrity in transit."
  },
  {
    id: 6,
    question: "Which type of malware encrypts a victim's files and demands payment for the decryption key?",
    options: ["Spyware", "Adware", "Ransomware", "Rootkit"],
    answer: 2,
    explanation: "Ransomware encrypts victim files and demands a ransom (usually cryptocurrency) for the decryption key. Notable examples include WannaCry and CryptoLocker."
  },
  {
    id: 7,
    question: "A Trojan horse differs from a virus because it:",
    options: [
      "Replicates itself across the network",
      "Disguises itself as legitimate software",
      "Directly attacks hardware components",
      "Only targets mobile devices"
    ],
    answer: 1,
    explanation: "A Trojan horse masquerades as a legitimate program to trick users into executing it. Unlike a virus, it does not self-replicate — it relies on the user to install it."
  },
  {
    id: 8,
    question: "Which type of firewall inspects both the packet headers and the state of active connections?",
    options: ["Packet filtering firewall", "Stateful inspection firewall", "Application-layer gateway", "Proxy firewall"],
    answer: 1,
    explanation: "A stateful inspection firewall tracks the state of active connections and makes decisions based on the context of traffic, not just individual packet headers."
  },
  {
    id: 9,
    question: "An Intrusion Detection System (IDS) primarily:",
    options: [
      "Blocks malicious traffic before it enters the network",
      "Encrypts outbound traffic",
      "Monitors and alerts on suspicious network activity",
      "Assigns firewall rules automatically"
    ],
    answer: 2,
    explanation: "An IDS monitors network traffic and generates alerts when suspicious patterns are detected. Unlike an IPS, it does not block traffic — it only detects and reports."
  },
  {
    id: 10,
    question: "Which social engineering technique involves sending fraudulent emails that appear to come from a trusted source?",
    options: ["Pretexting", "Baiting", "Tailgating", "Phishing"],
    answer: 3,
    explanation: "Phishing uses deceptive emails (or messages) that impersonate trusted entities to trick victims into revealing credentials or clicking malicious links."
  }
];

// ─────────────────────────────────────────────
// 3. RESOURCES (9 entries)
// type: "PDF" | "Video" | "Link"
// topic: must match a name in the topics array
// ─────────────────────────────────────────────
const resources = [
  {
    id: 1,
    title: "NIST Guide to Information Security — CIA Triad Overview",
    type: "PDF",
    topic: "CIA Triad",
    url: "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-12r1.pdf"
  },
  {
    id: 2,
    title: "CIA Triad Explained (YouTube)",
    type: "Video",
    topic: "CIA Triad",
    url: "https://www.youtube.com/results?search_query=CIA+triad+cybersecurity"
  },
  {
    id: 3,
    title: "Cloudflare — What is Encryption?",
    type: "Link",
    topic: "Cryptography Basics",
    url: "https://www.cloudflare.com/learning/ssl/what-is-encryption/"
  },
  {
    id: 4,
    title: "Public Key Cryptography — Computerphile (YouTube)",
    type: "Video",
    topic: "Cryptography Basics",
    url: "https://www.youtube.com/watch?v=GSIDS_lvRv4"
  },
  {
    id: 5,
    title: "Cloudflare — What is Network Security?",
    type: "Link",
    topic: "Network Security",
    url: "https://www.cloudflare.com/learning/security/what-is-network-security/"
  },
  {
    id: 6,
    title: "Wikipedia — Malware",
    type: "Link",
    topic: "Malware & Threats",
    url: "https://en.wikipedia.org/wiki/Malware"
  },
  {
    id: 7,
    title: "Types of Malware Explained (YouTube)",
    type: "Video",
    topic: "Malware & Threats",
    url: "https://www.youtube.com/results?search_query=types+of+malware+explained"
  },
  {
    id: 8,
    title: "Cloudflare — What is a Firewall?",
    type: "Link",
    topic: "Firewalls & IDS",
    url: "https://www.cloudflare.com/learning/security/what-is-a-firewall/"
  },
  {
    id: 9,
    title: "Social Engineering Attacks — SANS Reading Room (PDF)",
    type: "PDF",
    topic: "Social Engineering",
    url: "https://www.sans.org/white-papers/social-engineering-attack-vectors/"
  }
];
