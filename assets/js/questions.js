/*
 * questions.js
 * CyberSafe Early Learning Quiz
 * Author: Kit Leong (Weikitleong)
 * Description: Question bank with 20 cyber safety questions for early learning
 *              educators and the families they work with.
 * Question types: multiple-choice, true/false, fill-in-the-blank
 */

const questions = [
  // ── Multiple Choice ──────────────────────────────────────────────────────
  {
    type: "multiple-choice",
    question: "A parent receives an email that looks like it is from the centre's fee provider. It says 'Urgent: confirm your bank details using this link.' What is the best action?",
    options: [
      "Click the link and check whether the page looks real",
      "Reply with the bank details to avoid a late fee",
      "Contact the provider using a phone number or website you already know",
      "Forward the email to other families as a warning"
    ],
    answer: "Contact the provider using a phone number or website you already know",
    explanation:
      "Urgent requests for bank details are a classic phishing sign. Never use the contact details or links in the message itself. Check with the organisation through a number or website you already trust."
  },
  {
    type: "multiple-choice",
    question: "Which password is the strongest choice for an educator's account?",
    options: [
      "A child's name and birth year",
      "A long passphrase made of several unrelated words",
      "Password123!",
      "The same password used elsewhere with a number added"
    ],
    answer: "A long passphrase made of several unrelated words",
    explanation:
      "Length matters most. A long passphrase of unrelated words is hard to guess but easier to remember than a short, complex password. Names, dates and common patterns are easy for attackers to guess."
  },
  {
    type: "multiple-choice",
    question: "An educator wants to photograph children for learning documentation. What is the safest approach?",
    options: [
      "Use a personal phone and delete the photos later",
      "Use a centre-approved device or app, with consent on file for each child",
      "Take photos on any device and post them to a private group chat",
      "Ask a parent to take the photos instead"
    ],
    answer: "Use a centre-approved device or app, with consent on file for each child",
    explanation:
      "Centre-approved devices keep children's images within managed, secured systems. Photos on personal phones can be backed up to personal clouds or lost, and consent should always be checked before images are taken or shared."
  },
  {
    type: "multiple-choice",
    question: "What is 'phishing'?",
    options: [
      "A virus that slows down a computer",
      "A fake message that tricks people into giving away information or clicking a harmful link",
      "A tool that blocks unwanted websites",
      "A way of backing up files to the internet"
    ],
    answer: "A fake message that tricks people into giving away information or clicking a harmful link",
    explanation:
      "Phishing messages pretend to come from a trusted source, such as a bank, a government agency or a colleague, to steal passwords, payment details or personal information. They arrive by email, text message, phone call or social media."
  },
  {
    type: "multiple-choice",
    question: "Why should you use a different password for every account?",
    options: [
      "So that websites run faster",
      "Because passwords expire every week",
      "So that if one account is breached, the others stay protected",
      "Because it is required by law"
    ],
    answer: "So that if one account is breached, the others stay protected",
    explanation:
      "Attackers take passwords leaked from one service and try them on others. This is called credential stuffing. Unique passwords stop one breach from becoming many. A password manager makes this practical."
  },
  {
    type: "multiple-choice",
    question: "Under the Australian Privacy Act, what must a covered organisation do when a data breach is likely to cause serious harm?",
    options: [
      "Wait to see whether anyone complains",
      "Notify the OAIC and the affected individuals",
      "Delete all records of the breach",
      "Only notify the organisation's insurer"
    ],
    answer: "Notify the OAIC and the affected individuals",
    explanation:
      "The Notifiable Data Breaches scheme requires covered organisations to notify the Office of the Australian Information Commissioner (OAIC) and affected people when an eligible data breach is likely to result in serious harm."
  },
  {
    type: "multiple-choice",
    question: "A parent needs to log in to the family portal while at a busy café. What is the safest option?",
    options: [
      "Use the café's free public Wi-Fi",
      "Use their mobile data or a personal hotspot",
      "Use a Wi-Fi network with no password so no one is blocked",
      "Wait until someone nearby shares their login"
    ],
    answer: "Use their mobile data or a personal hotspot",
    explanation:
      "Public Wi-Fi can be set up or monitored by attackers. Mobile data or a personal hotspot gives a much safer connection when handling personal or financial information."
  },
  {
    type: "multiple-choice",
    question: "The front-desk sign-in tablet holds family contact details. Which setting best protects them?",
    options: [
      "Leave it unlocked so families can sign in quickly",
      "Auto-lock after a short time and require a PIN or passcode",
      "Hide the tablet under the desk",
      "Turn off all software updates so nothing changes"
    ],
    answer: "Auto-lock after a short time and require a PIN or passcode",
    explanation:
      "Shared devices in public areas should lock automatically and require a PIN or passcode. A tablet left open could expose children's and families' personal information to anyone nearby."
  },
  {
    type: "multiple-choice",
    question: "A staff member has left the centre. What should happen to their system access?",
    options: [
      "It should stay active in case they return",
      "It should be removed or disabled promptly",
      "It should be shared with their replacement",
      "It should be reviewed at the end of the year"
    ],
    answer: "It should be removed or disabled promptly",
    explanation:
      "Accounts belonging to former staff are a common weak point. Disabling access on the day someone leaves protects children's records and prevents misuse of old logins."
  },
  {
    type: "multiple-choice",
    question: "What is the main purpose of installing software updates (patches)?",
    options: [
      "To change how the app looks",
      "To fix known security weaknesses",
      "To use more storage space",
      "To remove the need for passwords"
    ],
    answer: "To fix known security weaknesses",
    explanation:
      "Updates often repair security flaws that attackers already know about. Delaying them leaves devices open to attacks that have an easy fix available."
  },

  // ── True / False ─────────────────────────────────────────────────────────
  {
    type: "true-false",
    question: "A one-off verbal 'okay' from a parent is enough to post their child's photo on the centre's public social media page.",
    options: ["True", "False"],
    answer: "False",
    explanation:
      "Consent for sharing children's images should be informed, specific and documented, and families should be able to withdraw it. Public posts can be copied and shared far beyond the original audience."
  },
  {
    type: "true-false",
    question: "Multi-factor authentication can still protect an account when the password has been stolen.",
    options: ["True", "False"],
    answer: "True",
    explanation:
      "With multi-factor authentication, a stolen password is not enough. The attacker also needs a second factor, such as a code from an authenticator app or a security key."
  },
  {
    type: "true-false",
    question: "If a website shows a padlock icon, it is always safe and genuine.",
    options: ["True", "False"],
    answer: "False",
    explanation:
      "The padlock only means the connection is encrypted. Criminals can also get padlocks for fake websites, so always check the address and how you arrived at the page."
  },
  {
    type: "true-false",
    question: "Keeping a backup that is stored separately from the main system helps an organisation recover from ransomware.",
    options: ["True", "False"],
    answer: "True",
    explanation:
      "A separate or offline backup means files can be restored without paying a ransom. A backup connected to the same network may be encrypted by the attack as well."
  },
  {
    type: "true-false",
    question: "Scam emails always contain obvious spelling mistakes, so they are easy to spot.",
    options: ["True", "False"],
    answer: "False",
    explanation:
      "Many scam messages are well written and use real logos and names. Check the sender, be wary of urgency, and verify requests through a separate trusted channel."
  },

  // ── Fill in the Blank ─────────────────────────────────────────────────────
  {
    type: "fill-blank",
    question: "A fake message designed to trick you into revealing personal information is called ___.",
    options: ["Phishing", "Firewall", "Backup", "Cookie"],
    answer: "Phishing",
    explanation:
      "Phishing relies on deception rather than technical hacking. It targets people, which is why awareness and training are so important."
  },
  {
    type: "fill-blank",
    question: "Using a password plus a code from an authenticator app is an example of multi-factor ___.",
    options: ["Authentication", "Encryption", "Compression", "Registration"],
    answer: "Authentication",
    explanation:
      "Multi-factor authentication combines two or more proofs of identity: something you know (a password), something you have (a phone or key), or something you are (a fingerprint)."
  },
  {
    type: "fill-blank",
    question: "___ is a type of malware that locks files and demands payment to unlock them.",
    options: ["Ransomware", "Spyware", "Adware", "Freeware"],
    answer: "Ransomware",
    explanation:
      "Ransomware encrypts files and demands payment, usually in cryptocurrency. For a centre, this could mean losing access to enrolment records, rosters and developmental documentation."
  },
  {
    type: "fill-blank",
    question: "The principle of least ___ means people only get the access they need to do their job.",
    options: ["Privilege", "Effort", "Privacy", "Passwords"],
    answer: "Privilege",
    explanation:
      "Limiting access reduces the damage if an account is compromised and keeps sensitive records, such as children's details and health information, visible only to those who need them."
  },
  {
    type: "fill-blank",
    question: "Scams can be reported to the Australian Government's ___ website.",
    options: ["Scamwatch", "Weatherzone", "MyGov Stories", "Trove"],
    answer: "Scamwatch",
    explanation:
      "Scamwatch, run by the National Anti-Scam Centre through the ACCC, collects scam reports and publishes warnings. Reporting helps protect other people."
  }
];

/* ── Shuffle utility ─────────────────────────────────────────────────────── */
/**
 * Fisher-Yates shuffle - returns a new shuffled array.
 * @param {Array} arr
 * @returns {Array}
 */
function shuffleArray(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/* questions and shuffleArray are available globally via script tag ordering. */
