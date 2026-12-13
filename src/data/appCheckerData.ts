export interface PermissionInfo {
  id: string;
  label: string;
  riskWeight: number;
  plainExplanation: string;
  redFlagExample: string;
  riskPoints: number;
  reason: string;
}

const permissionData = [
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
    plainExplanation: 'Lets an app download and prompt installation of other APK packages.',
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

export const dangerousPermissions: PermissionInfo[] = permissionData.map(
  (permission) => ({
    ...permission,
    riskPoints: permission.riskWeight,
    reason: permission.plainExplanation,
  })
);

export const appPermissions = dangerousPermissions;

export const ifInfectedSteps = [
  {
    step: 1,
    title: 'Go Offline Immediately',
    detail: 'Disconnect Wi-Fi and mobile data if you suspect an app is compromised.',
  },
  {
    step: 2,
    title: 'Review Suspicious Permissions',
    detail: 'Review device administrator and accessibility permissions in your phone settings.',
  },
  {
    step: 3,
    title: 'Seek Help Removing the App',
    detail: 'If an app cannot be removed normally, ask a trusted technician or device support service for help.',
  },
  {
    step: 4,
    title: 'Alert Your Bank & Call 1930',
    detail: 'If you shared banking details or suspect financial fraud, contact your bank immediately and call 1930.',
  },
  {
    step: 5,
    title: 'Change Passwords from Another Safe Device',
    detail: 'Use a trusted device to change important passwords and enable two-factor authentication.',
  },
  {
    step: 6,
    title: 'Run a Security Scan',
    detail: 'Use Google Play Protect or your device security settings to check for harmful apps.',
  },
];
