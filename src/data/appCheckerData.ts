export interface PermissionInfo {
  id: string;
  label: string;
  riskWeight: number;
  plainExplanation: string;
  redFlagExample: string;
}

export const dangerousPermissions: PermissionInfo[] = [
  {
    id: 'sms',
    label: 'Read / Send SMS Messages',
    riskWeight: 28,
    plainExplanation: 'Allows an app to read incoming OTPs or send SMS messages without you tapping.',
    redFlagExample: 'A flashlight, weather, or wallpaper app asking for SMS access.',
  },
  {
    id: 'accessibility',
    label: 'Accessibility Service',
    riskWeight: 30,
    plainExplanation: 'Can see what is on your screen, read taps/text, and interact with other apps.',
    redFlagExample: 'Banking trojans abuse Accessibility to read PINs or approve transfers.',
  },
  {
    id: 'overlay',
    label: 'Display Over Other Apps (Screen Overlay)',
    riskWeight: 22,
    plainExplanation: 'Lets an app draw fake login screens or pop-ups on top of real apps.',
    redFlagExample: 'Overlay + Accessibility together is a common banking malware pattern.',
  },
  {
    id: 'device_admin',
    label: 'Device Administrator',
    riskWeight: 25,
    plainExplanation: 'Grants deep device privileges and can make the app hard to uninstall normally.',
    redFlagExample: 'A "battery booster" or "KYC update" APK requesting device admin rights.',
  },
  {
    id: 'install_unknown',
    label: 'Install Unknown Apps',
    riskWeight: 25,
    plainExplanation: 'Lets the app download and prompt installation of other APK packages.',
    redFlagExample: 'Side-loaded installer apps pushing follow-up malicious APKs.',
  },
  {
    id: 'call_logs',
    label: 'Read Call Logs / Phone State',
    riskWeight: 15,
    plainExplanation: 'Can view call history and device/SIM identifiers.',
    redFlagExample: 'Simple utility tools that have no business reading call logs.',
  },
  {
    id: 'contacts',
    label: 'Read Contacts',
    riskWeight: 15,
    plainExplanation: 'Can access your saved phone numbers and names.',
    redFlagExample: 'Used by spam/scam apps to harvest contacts or push fake messages.',
  },
  {
    id: 'camera_mic',
    label: 'Camera & Microphone',
    riskWeight: 15,
    plainExplanation: 'Can capture photos, video, or audio when active.',
    redFlagExample: 'An app requesting mic/camera access with no video, voice, or camera feature.',
  },
];

export const ifInfectedSteps = [
  {
    step: 1,
    title: 'Go Offline Immediately',
    detail: 'Turn on Airplane Mode or disconnect Wi-Fi and mobile data so malware cannot exfiltrate data or receive remote commands.',
  },
  {
    step: 2,
    title: 'Revoke Device Admin & Accessibility',
    detail: 'Open Settings > Security / Accessibility / Device Admin Apps and turn off suspicious permissions so the app cannot block removal.',
  },
  {
    step: 3,
    title: 'Uninstall via Safe Mode if Needed',
    detail: 'If an app will not uninstall normally, boot your Android phone into Safe Mode (third-party apps paused) and uninstall it from Settings > Apps.',
  },
  {
    step: 4,
    title: 'Alert Your Bank & Call 1930',
    detail: 'If you opened banking apps or shared OTPs/UPI PINs while the app was installed, contact your bank immediately to block cards/UPI and call 1930.',
  },
  {
    step: 5,
    title: 'Change Passwords from Another Safe Device',
    detail: 'From a clean phone or computer, reset banking, email, and UPI credentials and enable strong two-factor authentication (2FA).',
  },
  {
    step: 6,
    title: 'Run Google Play Protect & Check Files',
    detail: 'Turn on Google Play Protect to scan for harmful apps, and delete any suspicious .apk files from your Downloads folder.',
  },
];