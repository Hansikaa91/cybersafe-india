export interface DigitalArrestStep {
  stepNumber: number;
  title: string;
  whatScammersDo: string;
  realityCheck: string;
}

export interface BranchOption {
  text: string;
  outcome: 'safe' | 'risky' | 'trap';
  feedback: string;
  points: number;
  nextNodeId?: string;
}

export interface CallNode {
  id: string;
  speaker: string;
  role: string;
  message: string;
  options: BranchOption[];
}

export const digitalArrestSteps: DigitalArrestStep[] = [
  {
    stepNumber: 1,
    title: 'The Panic Call (Parcel or SIM Claim)',
    whatScammersDo:
      'You get an automated or live call claiming a courier parcel in your name contains illegal drugs/passports, or your Aadhaar/SIM was used in illegal acts.',
    realityCheck:
      'Real agencies do not threaten instant criminal cases over cold calls. Customs or police never ask you to settle matters by phone.',
  },
  {
    stepNumber: 2,
    title: 'Transfer to Fake "Police / CBI / ED" on Video Call',
    whatScammersDo:
      'They transfer you to WhatsApp or Skype video call with someone wearing a police/paramilitary uniform against a staged office or fake backdrop.',
    realityCheck:
      'There is NO legal concept of "digital arrest" in India. Arrests cannot happen over video call.',
  },
  {
    stepNumber: 3,
    title: 'Fake Warrants & Secrecy Pressure',
    whatScammersDo:
      'They flash forged court/arrest warrants or RBI/CBI letters and order you to stay on video call, stay alone, and tell no family member or lawyer.',
    realityCheck:
      'Demanding isolation and secrecy is a classic scam control tactic to stop you from verifying the story with trusted people.',
  },
  {
    stepNumber: 4,
    title: 'Demand to Transfer Money to a "Safe Account"',
    whatScammersDo:
      'They claim your funds must be transferred to a "government/RBI/court safe account" for verification and will be returned later.',
    realityCheck:
      'No court, RBI, CBI, ED, or police force ever asks citizens to transfer money to a "safe account." Any transfer goes straight to scammers.',
  },
];

export const digitalArrestCallNodes: CallNode[] = [
  {
    id: 'start',
    speaker: 'Unknown Caller (+91 90XXX-XX412)',
    role: 'Automated / Courier Claim',
    message:
      'This is a final notice from Mumbai Customs & Cyber Crime Cell. A parcel linked to your Aadhaar was intercepted with illegal items. Press 1 or stay on the line to avoid immediate arrest.',
    options: [
      {
        text: 'Hang up immediately and check your real parcel/bank details independently',
        outcome: 'safe',
        feedback: 'Smart move! Threatening instant arrest over a cold call is a classic scam hook.',
        points: 25,
      },
      {
        text: 'Stay on the line to see what parcel they are talking about',
        outcome: 'risky',
        feedback: 'Staying on the call lets scammers build fear and pressure.',
        points: 5,
        nextNodeId: 'video',
      },
    ],
  },
  {
    id: 'video',
    speaker: 'Inspector R. Sharma (WhatsApp Video)',
    role: 'Fake Cyber Crime Officer',
    message:
      'I am on live video duty. Do not disconnect this call or tell anyone at home—it is under the Official Secrets Act. Show your ID and keep your camera on while we verify your bank balance.',
    options: [
      {
        text: 'Disconnect the video call, call 1930, and inform a family member right away',
        outcome: 'safe',
        feedback: 'Spot on! Real officers never force you to stay on video call in isolation or hide from family.',
        points: 25,
      },
      {
        text: 'Keep camera on and read out your bank balance because they look like an officer',
        outcome: 'trap',
        feedback: 'Uniforms and backgrounds can be faked easily. Never share financial details on an unverified video call.',
        points: 0,
        nextNodeId: 'safe_account',
      },
    ],
  },
  {
    id: 'safe_account',
    speaker: 'Fake "Investigation Officer"',
    role: 'Extortion Stage',
    message:
      'To clear your name before the magistrate order is issued, transfer your savings to this RBI-monitored verification account. It will be refunded within 24 hours.',
    options: [
      {
        text: 'Refuse any transfer, block the number, and call 1930 immediately',
        outcome: 'safe',
        feedback: 'Exact right response! "Safe accounts" do not exist—report the numbers on 1930 and cybercrime.gov.in.',
        points: 25,
      },
      {
        text: 'Transfer a small amount first to "cooperate" and prove innocence',
        outcome: 'trap',
        feedback: 'Never send money to prove innocence. If money was already sent, call 1930 within the first hour.',
        points: 0,
      },
    ],
  },
];