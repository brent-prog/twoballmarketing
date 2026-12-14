import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };
const sections = [
  [
    "Scope",
    "This policy explains how TwoBall Darts handles personal information on twoballdarts.com and play.twoballdarts.com."
  ],
  [
    "Information we collect",
    "When you create an account, we process your email address, account identifier, username and display name. When you play, we may store player names, scores, rounds, statistics and friend relationships. Guest play may use browser storage and a device-associated identifier. Hosting and authentication services may process IP addresses, device information and technical logs. If you contact us, we receive the information you provide."
  ],
  [
    "Google sign-in",
    "If you choose Google sign-in, we receive basic account identity information made available through authentication, such as your email address and account identifier. We use it to authenticate you, connect your existing account and provide cloud saving. TwoBall does not request access to your Gmail, Google Drive or contacts for sign-in."
  ],
  [
    "How we use information",
    "We use information to operate the game, authenticate accounts, save and synchronize rounds, provide statistics and friend features, respond to requests, troubleshoot problems and protect the service. We do not sell personal information."
  ],
  [
    "Sharing and service providers",
    "Supabase provides authentication and database services; Vercel provides application hosting. Google provides authentication when selected. These providers process information as necessary to deliver their services. Your display name, username and game information may be visible to other players through game and friend features. We may disclose information when required by law."
  ],
  [
    "Storage and security",
    "Information may be processed outside Canada and be subject to local laws. We use access controls and other reasonable safeguards, but no online service is completely secure. We retain information as needed to provide the service, resolve disputes and meet legal obligations."
  ],
  [
    "Your choices and rights",
    "You may play without registering. You can edit your profile in the app and request access, correction, account deletion or withdrawal of consent by contacting us. We may verify your identity before acting. Some shared game records, backups or legally required records may need to be retained. You may also contact the applicable privacy regulator."
  ],
  [
    "Children",
    "Children should use TwoBall with appropriate adult supervision. Parents and guardians should turn off swearing in the game options before children play. A parent or guardian may contact us about personal information submitted by a child."
  ],
  [
    "Contact and changes",
    "For privacy questions or requests, contact info@twoballdarts.com. We may update this policy and will post the revised version here."
  ]
];
export default function LegalPage() {
 return <><Header /><main className="section light" style={{padding:"64px 0"}}><article className="shell" style={{maxWidth:820,lineHeight:1.7}}><p className="eyebrow dark">TWOBALL DARTS</p><h1 style={{fontSize:"clamp(36px,6vw,64px)",lineHeight:1.1}}>Privacy Policy</h1><p>Effective December 13, 2026</p>{sections.map(([heading,body])=><section key={heading} style={{marginTop:30}}><h2 style={{fontSize:24,lineHeight:1.2,marginBottom:10}}>{heading}</h2><p>{body}</p></section>)}<p><a style={{textDecoration:"underline"}} href="mailto:info@twoballdarts.com">Contact TwoBall Darts</a> · <a style={{textDecoration:"underline"}} href="/terms">Terms of Service</a></p></article></main><Footer /></>;
}
