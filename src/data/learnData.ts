import type { Article, ScamAlertItem } from '../types';

export const glossaryTerms: { term: string; meaning: string }[] = [
  {
    term: 'Phishing',
    meaning: 'Fake messages, emails, or websites pretending to be trusted organizations to steal login details, OTPs, or money.',
  },
  {
    term: 'Smishing',
    meaning: 'Phishing delivered over SMS or text messages, often using urgent deadlines and suspicious links.',
  },
  {
    term: 'Vishing',
    meaning: 'Voice phishing—scam calls where fraudsters impersonate banks, support agents, or officials.',
  },
  {
    term: 'Quishing',
    meaning: 'QR-code phishing—tricking people into scanning malicious or fraudulent QR codes.',
  },
  {
    term: 'Digital Arrest',
    meaning: 'A non-existent legal term used in scams where fraudsters pose as police/CBI/ED on video call to extort money.',
  },
  {
    term: 'APK & Sideloading',
    meaning: 'An Android installation file (.apk). Sideloading means installing apps outside official app stores, such as from WhatsApp links.',
  },
  {
    term: 'OTP & UPI PIN',
    meaning: 'One-Time Password and UPI PIN—secret verification codes. Entering a UPI PIN sends money out, never receives it.',
  },
  {
    term: '2FA (Two-Factor Authentication)',
    meaning: 'An extra security step beyond your password—such as an authenticator code or hardware/passkey check.',
  },
  {
    term: 'KYC',
    meaning: 'Know Your Customer—identity verification. Banks do not ask you to complete KYC through random SMS links.',
  },
  {
    term: 'Golden Hour',
    meaning: 'The critical first hour right after financial fraud occurs, when reporting quickly to 1930 and your bank matters most.',
  },
];

export const scamAlerts: ScamAlertItem[] = [
  {
    id: 'a1',
    title: 'Fake Traffic Challan & "mParivahan" APK Files on WhatsApp',
    domain: 'malicious-apps',
    summary: 'Scammers send urgent e-challan notices with an .apk attachment that steals SMS OTPs once installed.',
    date: 'Dec 2026',
  },
  {
    id: 'a2',
    title: 'Parcel & Customs Video Call "Digital Arrest" Scripts',
    domain: 'digital-arrest',
    summary: 'Callers claim a parcel in your name was seized and pressure you to stay on camera and transfer funds to a "safe account."',
    date: 'Dec 2026',
  },
  {
    id: 'a3',
    title: 'QR Code "Refund / Advance Payment" Traps on Marketplaces',
    domain: 'phishing',
    summary: 'Fraudsters ask sellers or buyers to scan a QR code and enter a UPI PIN to "receive" money.',
    date: 'Nov 2026',
  },
];

export const learnArticles: Article[] = [
  {
    slug: 'spot-bank-kyc-phishing',
    title: 'How to Spot Fake Bank KYC & Account-Block Messages',
    category: 'Phishing',
    readTime: '3 min read',
    quickTip: 'Never click a link in a "KYC expiring" SMS—open your bank’s official app directly.',
    keyTakeaways: [
      'Scammers rely on panic deadlines like "blocked in 2 hours."',
      'Lookalike domains often add extra words or use unfamiliar extensions.',
      'Always verify account status inside your official banking app or branch.',
    ],
    content: [
      'Fake KYC alerts are among the most common SMS and WhatsApp scams. They claim your account, card, or UPI will be frozen immediately unless you update details through a link.',
      'Check the sender and the web address carefully. Fraudulent links often use hyphenated lookalike domains or ask for sensitive details like OTPs, PINs, and card CVVs.',
      'If unsure, ignore the message, open your official banking app or call the verified customer care number printed on your card.',
    ],
  },
  {
    slug: 'qr-code-scams-upi-safety',
    title: 'UPI & QR Code Safety: Why You Never Enter PIN to Receive Money',
    category: 'UPI and Banking',
    readTime: '3 min read',
    quickTip: 'Entering your UPI PIN is for sending money—never to receive a refund or payment.',
    keyTakeaways: [
      'Receiving money via UPI does not require entering your UPI PIN.',
      'Be cautious of strangers rushing you during online sales or refunds.',
      'Double-check recipient name and amount before confirming any payment.',
    ],
    content: [
      'A common misconception in UPI scams is that scanning a QR code or entering a UPI PIN brings money into your bank account.',
      'In reality, your UPI PIN authorizes money to leave your account. Scammers frequently use fake buyer stories, cashback claims, or refund excuses to trick people into typing their PIN.',
      'Pause whenever someone asks you to scan a code or enter a PIN to get paid.',
    ],
  },
  {
    slug: 'truth-about-digital-arrest',
    title: 'The Truth About "Digital Arrest" Scams in India',
    category: 'Digital Arrest',
    readTime: '4 min read',
    quickTip: 'There is no "digital arrest" in India—hang up, refuse transfers, and call 1930.',
    keyTakeaways: [
      'Police, CBI, ED, customs, or courts do not arrest people over video calls.',
      'Demanding isolation or secrecy is a deliberate manipulation tactic.',
      'There is no legitimate "safe account" for moving money during an investigation.',
    ],
    content: [
      'Digital arrest scams typically start with a frightening claim about a parcel, SIM card, or legal case, followed by a video call from someone pretending to be an officer.',
      'Fraudsters use staged backgrounds, uniforms, and fake documents to intimidate victims into staying on call and transferring savings to a "safe account."',
      'Remember: real law enforcement does not conduct video-call arrests or ask citizens to transfer funds to clear their name.',
    ],
  },
  {
    slug: 'protect-parents-and-seniors',
    title: 'Helping Parents & Senior Citizens Stay Safe from Phone Scams',
    category: 'Digital Arrest',
    readTime: '4 min read',
    quickTip: 'Create a simple family rule: "If a call creates panic or asks for secrecy, hang up and call family first."',
    keyTakeaways: [
      'Scammers target high-trust authority figures like "police" or "bank officers."',
      'Keep emergency numbers (1930, 112, and trusted family contacts) easy to find.',
      'Encourage calling a family member before acting on urgent calls or messages.',
    ],
    content: [
      'Scammers often sound calm, authoritative, and urgent—making intimidating calls especially stressful for senior citizens and first-time smartphone users.',
      'Instead of lecturing, share simple rules of thumb: never share OTPs/PINs, never transfer money under threat, and always talk to a trusted family member first.',
      'Putting a printed family safety card near home or saving key contacts helps everyone act calmly.',
    ],
  },
  {
    slug: 'dangers-of-whatsapp-apk-files',
    title: 'Why You Should Never Install APK Files from WhatsApp or Telegram',
    category: 'Malicious Apps',
    readTime: '3 min read',
    quickTip: 'Official apps are installed from trusted app stores—not from random chat attachments.',
    keyTakeaways: [
      'APK files from chat apps bypass standard app-store vetting.',
      'Malicious APKs can abuse permissions to read SMS OTPs or overlay screens.',
      'Delete unexpected APK files immediately without opening them.',
    ],
    content: [
      'Attackers regularly send disguised .apk files—pretending to be traffic challans, bank updates, wedding invites, or delivery trackers—through messaging apps.',
      'Once installed and granted permissions, harmful apps can monitor notifications, read SMS messages, or display fake login screens.',
      'Keep "Install unknown apps" disabled by default and only install trusted apps from official sources.',
    ],
  },
  {
    slug: 'understanding-dangerous-permissions',
    title: 'App Permissions Explained: SMS, Accessibility & Screen Overlay',
    category: 'Malicious Apps',
    readTime: '4 min read',
    quickTip: 'Ask yourself: "Does this simple app really need SMS or Accessibility access?"',
    keyTakeaways: [
      'Accessibility and overlay permissions carry high risk if abused by malware.',
      'SMS access can expose one-time verification codes.',
      'Review app permissions periodically and remove unused access.',
    ],
    content: [
      'Modern phones rely on permission prompts to protect privacy, but users sometimes tap "Allow" out of habit.',
      'Permissions like Accessibility Services and Display Over Other Apps can be misused to observe screen activity or place fake prompts over real apps.',
      'Audit permissions in your phone settings and uninstall apps you do not recognize or need.',
    ],
  },
  {
    slug: 'what-to-do-if-phone-infected',
    title: 'Suspect a Malicious App? Step-by-Step Recovery Checklist',
    category: 'Malicious Apps',
    readTime: '4 min read',
    quickTip: 'Go offline first, remove risky permissions/apps, alert your bank, and call 1930 if needed.',
    keyTakeaways: [
      'Turning on Airplane Mode helps pause ongoing network activity while you act.',
      'Revoke Device Admin/Accessibility or use Safe Mode if an app resists removal.',
      'Change important passwords from a separate, clean device.',
    ],
    content: [
      'If you installed a suspicious APK or notice strange pop-ups or battery drain, act quickly and methodically.',
      'Disconnect from Wi-Fi and mobile data, revoke admin or accessibility permissions, uninstall the suspicious app (using Safe Mode if needed), and run a security scan.',
      'If banking apps or OTPs may have been exposed, contact your bank right away and call 1930.',
    ],
  },
  {
    slug: 'golden-hour-1930-reporting',
    title: 'The "Golden Hour": What to Do Immediately After Financial Fraud',
    category: 'UPI and Banking',
    readTime: '3 min read',
    quickTip: 'If money is lost to cyber fraud, call 1930 right away and save all transaction proofs.',
    keyTakeaways: [
      'Speed matters in the first hour after an unauthorized transfer.',
      'Call 1930, file on cybercrime.gov.in, and notify your bank immediately.',
      'Keep screenshots, UTR/transaction IDs, and phone numbers intact.',
    ],
    content: [
      'When fraud happens, time is critical. Reporting quickly to 1930 and your bank helps authorities flag suspicious transactions early.',
      'Do not delete SMS alerts, UPI receipts, call logs, or chat threads—these details help when filing your report.',
      'Also block compromised cards, UPI IDs, or accounts so no further unauthorized debits occur.',
    ],
  },
  {
    slug: 'job-and-task-scam-red-flags',
    title: 'Work-From-Home & "Like-and-Earn" Task Scams: How They Trap People',
    category: 'Phishing',
    readTime: '3 min read',
    quickTip: 'If a job asks you to pay money to earn money, walk away immediately.',
    keyTakeaways: [
      'Small initial payouts are often used to build false trust.',
      'Scammers quickly move chats to messaging/task platforms and demand deposits.',
      'Legitimate employers do not ask candidates to pay "registration" or "task" fees.',
    ],
    content: [
      'Online task scams typically promise easy daily income for simple actions like rating items or liking posts.',
      'Victims may receive a small amount at first, encouraging them to deposit larger sums for higher-tier tasks—only to lose their money when withdrawal conditions or "tax/fee" demands appear.',
      'Treat unsolicited high-pay chat offers with heavy skepticism.',
    ],
  },
  {
    slug: 'parcel-and-courier-scam-tactics',
    title: 'Courier & Parcel Scams: Small Fees and Fake Customs Calls',
    category: 'Phishing',
    readTime: '3 min read',
    quickTip: 'Verify delivery status directly on the courier’s official website—not via random links.',
    keyTakeaways: [
      'Small "redelivery fees" are often a cover to harvest card or UPI details.',
      'Fake customs or courier calls frequently lead into extortion scripts.',
      'Check tracking numbers through official channels you look up yourself.',
    ],
    content: [
      'Courier scams appear in two forms: a text asking for a tiny fee to redeliver a package, or a call claiming a parcel contains illegal goods.',
      'Small-fee links can capture payment details for unauthorized charges, while parcel-threat calls are used to scare victims into paying scammers.',
      'Always verify shipments independently through official portals.',
    ],
  },
  {
    slug: 'strong-passwords-and-2fa',
    title: 'Passwords & 2FA: Building a Strong Defense for Everyday Accounts',
    category: 'Passwords and 2FA',
    readTime: '3 min read',
    quickTip: 'Use unique passwords for important accounts and turn on 2FA wherever available.',
    keyTakeaways: [
      'Reusing the same password across email, shopping, and banking increases risk.',
      'Authenticator apps or passkeys are stronger than SMS codes alone.',
      'Protect your email account first—it often controls password resets.',
    ],
    content: [
      'If one online service suffers a data breach or you fall for a phishing page, reusing passwords puts your other accounts at risk.',
      'Create distinct, strong passwords and enable Two-Factor Authentication (2FA) on your email, banking, and social accounts.',
      'Keep your email secure with strong 2FA so attackers cannot use it to reset other logins.',
    ],
  },
  {
    slug: 'social-media-account-takeovers',
    title: 'Protecting Social Media Accounts & Spotting "Friend in Trouble" Requests',
    category: 'Social Media',
    readTime: '3 min read',
    quickTip: 'If a friend messages asking for urgent money or OTPs, call them on a known number first.',
    keyTakeaways: [
      'Hacked accounts are often used to message friends for emergency transfers.',
      'Never share login verification codes sent to your phone.',
      'Enable login alerts and 2FA on social profiles.',
    ],
    content: [
      'When a scammer takes over someone’s social account, they often message the victim’s contacts claiming an emergency and asking for money or a code.',
      'Always verify unusual requests through a quick voice call on a number you already trust.',
      'Enabling two-factor authentication on social accounts makes unauthorized logins much harder.',
    ],
  },
  {
    slug: 'safe-browsing-and-lookalike-links',
    title: 'Safe Browsing: Checking Domains, HTTPS & Shortened URLs',
    category: 'Safe Browsing',
    readTime: '3 min read',
    quickTip: 'Read the actual domain name before the first single slash—not just the brand name inside the text.',
    keyTakeaways: [
      'Watch for misspelled brand names, extra hyphens, or unusual domains.',
      'HTTPS encrypts traffic, but scammers can still get HTTPS on fake sites.',
      'Bookmark important sites or use trusted official apps.',
    ],
    content: [
      'Phishing pages often copy familiar colors, logos, and forms so they look convincing at a glance.',
      'Train yourself to read the real domain name carefully and avoid entering credentials on links sent via unsolicited messages.',
      'Using bookmarks or official apps reduces the chance of landing on a lookalike site.',
    ],
  },
  {
    slug: 'vishing-and-fake-customer-care',
    title: 'Vishing & Fake Customer Care Numbers Found on Search Engines',
    category: 'Phishing',
    readTime: '3 min read',
    quickTip: 'Find customer care numbers on official websites or your card/statement—not random ad results.',
    keyTakeaways: [
      'Fraudsters sometimes post fake support numbers or impersonate agents.',
      'Never install screen-sharing or remote-control tools at a caller’s request.',
      'Real support agents will not ask for your PIN or OTP.',
    ],
    content: [
      'When people need quick help with a payment, refund, or booking, they sometimes search online and call an unverified number.',
      'Scammers posing as customer care frequently ask callers to share their screen, install an app, or reveal sensitive codes.',
      'Always verify support contact details from official sources.',
    ],
  },
  {
    slug: 'preserving-evidence-after-scam',
    title: 'How to Collect Evidence Before Filing a Cyber Crime Report',
    category: 'Safe Browsing',
    readTime: '3 min read',
    quickTip: 'Take clear screenshots of messages, URLs, call details, and payment references right away.',
    keyTakeaways: [
      'Save transaction IDs/UTR numbers, dates, times, and amounts.',
      'Capture sender numbers, handles, email headers, and links.',
      'Keep a calm timeline so reporting on 1930 or cybercrime.gov.in is smooth.',
    ],
    content: [
      'After a suspicious interaction or financial fraud, scammers may delete chats or deactivate accounts.',
      'Taking screenshots of messages, payment confirmations, and URLs—and noting exact dates, times, and amounts—helps when submitting your report.',
      'Store your notes safely and share details only through official reporting channels.',
    ],
  },
];
