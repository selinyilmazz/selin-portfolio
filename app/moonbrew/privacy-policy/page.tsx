import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import Reveal from '@/app/components/Reveal';

export const metadata: Metadata = {
  title: 'Moonbrew — Privacy Policy',
  description:
    'Privacy Policy for Moonbrew, a mobile game by Selin Yılmaz: what information is processed, how advertising and purchases work in the app, and your choices.',
};

const LAST_UPDATED = 'December 27, 2026';
const CONTACT_EMAIL = 'sselinyilmazz01@gmail.com';

function Section({
  title,
  children,
  delay = 0,
}: {
  title: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <Reveal as="section" delay={delay} className="flex flex-col gap-4">
      <h2 className="heading-3 text-ink">{title}</h2>
      <div className="body-text text-ink/80 flex flex-col gap-4">{children}</div>
    </Reveal>
  );
}

export default function MoonbrewPrivacyPolicy() {
  return (
    <main>
      <Header />
      <article className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container max-w-3xl">
          <Reveal>
            <Link href="/projects/moonbrew" className="link inline-flex items-center gap-2 text-sm mb-10">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
              </svg>
              Back to Moonbrew
            </Link>
          </Reveal>

          <Reveal delay={40}>
            <span className="eyebrow text-stone-dark flex items-center gap-3 mb-4">
              Moonbrew
              <span className="h-px w-10 bg-burgundy inline-block" />
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="heading-1 text-ink mb-4" style={{ fontSize: 'clamp(2.5rem, 2.1rem + 2.4vw, 3.75rem)' }}>
              Privacy Policy
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="caption text-stone-dark mb-14">Last updated: {LAST_UPDATED}</p>
          </Reveal>

          <div className="flex flex-col gap-12">
            <Section title="Introduction" delay={0}>
              <p>
                This Privacy Policy explains how Moonbrew (&ldquo;the app&rdquo;), an Android game developed by Selin Yılmaz, handles information when you play. There is no account to create, and the app never asks for your name, email address or phone number.
              </p>
              <p>
                Moonbrew is a puzzle game for players aged 13 and over. It is not directed at children.
              </p>
            </Section>

            <Section title="Information the App Handles" delay={40}>
              <p>
                <strong className="text-ink">Game progress (on your device).</strong> Your levels, coins, gems, settings and unlocked items are saved in the app&rsquo;s storage on your device. The developer has no server for player data and does not receive it. If backup is turned on in your Android settings, Google may include this data in your own device backup.
              </p>
              <p>
                <strong className="text-ink">Advertising data (Google AdMob).</strong> The app shows ads through Google AdMob. Google may collect and use your advertising ID, IP address (which can be used to estimate a general location), device and app information, diagnostic data and how you interact with ads.
              </p>
              <p>
                <strong className="text-ink">Purchases (Google Play).</strong> Optional in-app purchases are processed by Google Play. The app only receives what was bought and a purchase reference so it can deliver the item. The developer never sees your card or payment details.
              </p>
              <p>
                <strong className="text-ink">Time zone.</strong> The app may read your device&rsquo;s time zone to choose a currency for sample prices. This stays on your device. The app does not ask for your precise location.
              </p>
              <p>
                The app contains no other analytics or crash-reporting service.
              </p>
            </Section>

            <Section title="Advertising and Consent" delay={80}>
              <p>
                Rewarded ads play only when you choose to watch one for a reward. Full-screen ads may appear between levels. An optional purchase removes the ads between levels; rewarded ads remain available.
              </p>
              <p>
                Where the law requires it, for example in the European Economic Area and the United Kingdom, Google&rsquo;s consent message is shown before ads are requested. Where this applies, you can change your answer in the game under Settings, Privacy Policy, Ad choices.
              </p>
              <p>
                You can also delete or reset your advertising ID in your Android settings under Privacy, Ads. Google explains its own practices in <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="link underline">Google&rsquo;s Privacy Policy</a> and in <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="link underline">how Google uses information from apps that use its services</a>.
              </p>
            </Section>

            <Section title="Sharing and Security" delay={120}>
              <p>
                The developer does not sell player data and does not operate a server that stores it. Data handled by AdMob and Google Play is sent directly from your device to Google and is protected under Google&rsquo;s own security practices.
              </p>
            </Section>

            <Section title="Keeping and Deleting Data" delay={160}>
              <p>
                Game progress stays on your device until you clear the app&rsquo;s data or uninstall it; a copy in your own Google backup can be deleted from your Google account. For data held by Google, use the tools described in <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="link underline">Google&rsquo;s Privacy Policy</a>.
              </p>
            </Section>

            <Section title="Children's Privacy" delay={200}>
              <p>
                Moonbrew is not directed at children under 13, and we do not knowingly collect personal information from them. If you believe a child has given us personal information, please contact us.
              </p>
            </Section>

            <Section title="Your Rights" delay={240}>
              <p>
                Depending on where you live, you may have the right to access, correct, delete or object to the use of your personal data, and to withdraw consent at any time. For data handled by Google, please contact Google; for anything about this app, use the contact below.
              </p>
            </Section>

            <Section title="Changes to This Policy" delay={260}>
              <p>
                If the app changes in a way that affects your data, this page and the date at the top will be updated.
              </p>
            </Section>

            <Section title="Contact" delay={280}>
              <p>
                If you have any questions about this Privacy Policy or how Moonbrew handles information,
                contact us at{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="link underline">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </Section>
          </div>

          <Reveal delay={100} className="mt-20 pt-10 border-t border-stone">
            <Link href="/projects/moonbrew" className="link inline-flex items-center gap-2 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
              </svg>
              Back to Moonbrew
            </Link>
          </Reveal>
        </div>
      </article>
      <Footer />
    </main>
  );
}
