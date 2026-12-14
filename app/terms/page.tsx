import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = { title: "Terms of Service", alternates: { canonical: "/terms" } };
const sections = [
  [
    "Using TwoBall",
    "TwoBall Darts provides game rules and a digital scorer for recreational play. By using the service, you agree to these terms. If you cannot legally agree to them yourself, use the service with permission and supervision of a parent or guardian."
  ],
  [
    "Accounts and cloud saving",
    "Guest play is available without registration. If you create an account, keep your sign-in method secure and provide accurate profile information. Do not impersonate another player or access another person's account without permission. Cloud saving depends on service availability; keep independent records of scores that matter to you."
  ],
  [
    "Fair and safe play",
    "Use darts and dartboards safely, follow equipment instructions, keep the throwing area clear and supervise children appropriately. Parents and guardians should turn off swearing in the game options before children play. You are responsible for your physical playing environment. Do not misuse the service, interfere with its operation, harass players or attempt unauthorized access."
  ],
  [
    "Your content and privacy",
    "You retain your rights in information you submit. You permit us to process and display it as necessary to operate the game, including shared rounds and friend features. Our Privacy Policy explains how we handle personal information."
  ],
  [
    "Intellectual property",
    "TwoBall branding, website content and application materials are protected by applicable intellectual property laws. You may use the service for personal recreational play. These terms do not grant permission to reproduce or commercially exploit our branding or software without consent."
  ],
  [
    "Availability and liability",
    "The service is provided as available. Scores, statistics and cloud storage may contain errors or be interrupted. To the extent permitted by law, we disclaim implied warranties and liability for indirect or consequential losses arising from use of the service. Nothing in these terms limits rights or remedies that cannot lawfully be excluded."
  ],
  [
    "Changes and termination",
    "We may update the service or these terms and restrict access for misuse or security reasons. You may stop using the service at any time and contact us to request account deletion."
  ],
  [
    "Contact",
    "Questions about these terms may be sent to info@twoballdarts.com."
  ]
];
export default function LegalPage() {
 return <><Header /><main className="section light" style={{padding:"64px 0"}}><article className="shell" style={{maxWidth:820,lineHeight:1.7}}><p className="eyebrow dark">TWOBALL DARTS</p><h1 style={{fontSize:"clamp(36px,6vw,64px)",lineHeight:1.1}}>Terms of Service</h1><p>Effective December 13, 2026</p>{sections.map(([heading,body])=><section key={heading} style={{marginTop:30}}><h2 style={{fontSize:24,lineHeight:1.2,marginBottom:10}}>{heading}</h2><p>{body}</p></section>)}<p><a style={{textDecoration:"underline"}} href="mailto:info@twoballdarts.com">Contact TwoBall Darts</a> · <a style={{textDecoration:"underline"}} href="/privacy">Privacy Policy</a></p></article></main><Footer /></>;
}
