// Project order, project details and About page copy.
exports.projects = [
  {
    title: 'ShareMate', field: 'Encrypted file sharing',
    stack: 'React  /  Web Crypto  /  Cloudflare R2',
    intro: 'Send an encrypted file with a one-time code. The recipient can open it in a browser, and the sender decides when access expires.',
    detail: 'ShareMate encrypts uploads in the browser with AES-256-GCM. Senders can limit how many times a file is downloaded. I designed the flow in English, Hindi and Marathi.',
    note: 'FACTPROBE Investigation recognised the project with a Letter of Appreciation in February 2026.',
    url: 'https://www.sharemate.live/'
  },
  {
    title: 'SecuroKey', field: 'Hardware security',
    stack: 'ESP32-S3 / BME / ESP-IDF / USB HID',
    intro: 'SecuroKey uses BME to encrypt credentials in an offline vault. The encrypted vault lives on a USB drive, while the ESP32-S3 holds the key.',
    detail: 'I built the firmware around two modes. One unlocks the offline vault with a PIN. The other uses USB HID and CTAP2 for a prototype security key.',
    note: 'Second place at both Bizence ’26 Startup Simulation and Venture Verse ’26.'
  },
  {
    title: 'BME', field: 'Bitwise Manipulation Encryption',
    stack: 'JavaScript / TensorFlow.js / Web Crypto',
    intro: 'I built BME to encrypt and restore files in the browser. It exports a .bme file and a separate key. I now use the same encryption method in SecuroKey.',
    detail: 'The browser app samples a file’s byte distribution and entropy. A TensorFlow.js model uses those features to guide how BME splits the bitstream into groups.',
    note: 'For multiple files, the app creates a ZIP archive before encryption. The recipient selects the .bme file and supplies the key to restore the archive.'
  },
  {
    title: 'ChainTrace', field: 'Blockchain forensics',
    stack: 'C++17  /  FastAPI  /  React  /  SQLite',
    intro: 'Follow funds from a wallet through a network of transfers. ChainTrace highlights paths to known exchanges and other service providers.',
    detail: 'I built a C++ graph engine and a Python API to follow transaction paths across Bitcoin, Ethereum and other EVM networks, TRON and Solana. The goal is to connect an unknown wallet to a nearby exchange or service provider.',
    note: 'Built with Team BlazeTech for Smart India Hackathon 2026. We qualified for Round 2.'
  },
  {
    title:'PhishShield',field:'Phishing detection',stack:'Python / Flask / scikit-learn',
    intro:'Inspect a suspicious email without opening its links. PhishShield checks the message and flags signs of phishing in a browser extension or web app.',
    detail:'I trained a gradient boosting classifier on features extracted from email text and links. A Flask API connects the model to both interfaces.',
    note:'The prediction helps prioritise messages for review. A low score still needs human judgement.'
  },
  {
    title:'Study Quest',field:'Windows desktop app',stack:'Electron / JavaScript / Node.js',
    intro:'A study timer that turns focused minutes into XP, streaks and a year of activity. A compact overlay keeps the timer visible while you work.',
    detail:'I built a Windows desktop app that saves sessions locally and works offline. The full dashboard shows daily missions and a calendar of past sessions.',
    note:'The timer and progress history work without an account. Friends and leaderboards are optional.'
  }
]
exports.experience = [
  ['2026','Cybersecurity intern & trainee','Cyber Smart AI Prime','In April I studied endpoint protection and vulnerability analysis. I returned in August for training in incident response and security governance through NIIT Foundation, DSCI and Cisco CSR.'],
  ['2024 — Present','Freelance visual designer','Lord × Design','I’ve made more than 50 pieces for clients, from YouTube thumbnails to brand identities. My favourite part is finding the one detail that makes someone pause mid-scroll.'],
  ['2024 — Present','Design Head & Creative Head','CSESA and ISTE (IoT)','I lead visual design for technical events and hackathons at LTCE. The work spans the first announcement, the social campaign and the graphics people see on the day.'],
  ['2023 — 2027','Computer Science & Engineering','Lokmanya Tilak College of Engineering','I’m completing my B.E. in Navi Mumbai, specialising in IoT and cybersecurity including blockchain technology. I expect to graduate in 2027.']
]
