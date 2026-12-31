import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import Reveal from '@/app/components/Reveal';

export const metadata: Metadata = {
  title: 'Bus Bloom — Privacy Policy',
  description:
    'Privacy Policy for Bus Bloom, a mobile game by Selin Yılmaz: what information is processed, how AdMob advertising works in the app, and your choices.',
};

const LAST_UPDATED = 'December 19, 2026';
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

export default function BusBloomPrivacyPolicy() {
  return (
    <main>
      <Header />
      <article className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container max-w-3xl">
          <Reveal>
            <Link href="/projects/bus-bloom" className="link inline-flex items-center gap-2 text-sm mb-10">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
              </svg>
              Back to Bus Bloom
            </Link>
          </Reveal>

          <Reveal delay={40}>
            <span className="eyebrow text-stone-dark flex items-center gap-3 mb-4">
              Bus Bloom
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
                This Privacy Policy explains how Bus Bloom (&ldquo;the app&rdquo;, &ldquo;we&rdquo;,
                &ldquo;our&rdquo;), developed by Selin Yılmaz, handles information when you play. Bus Bloom is
                built with Flutter and the Flame game engine, and it uses the SharedPreferences local storage
                mechanism to save your in-game progress directly on your device.
              </p>
              <p>
                Bus Bloom is a general-audience puzzle game intended for players aged 13 and over. It is not
                directed at children, and it does not contain any in-app purchases.
              </p>
            </Section>

            <Section title="Information We Collect" delay={40}>
              <p>
                <strong className="text-ink">Game progress (stored locally only).</strong> Your level progress
                and puzzle completion data are saved using SharedPreferences, which stores this data locally on
                your device. This data is not transmitted to or collected by the developer — Bus Bloom does not
                operate a backend server for storing player data.
              </p>
              <p>
                <strong className="text-ink">Advertising data (collected by Google AdMob).</strong> Bus Bloom
                displays ads through Google AdMob, which is the only third-party service integrated into the
                app. No other analytics or crash-reporting SDK is used. As the service that serves our ads,
                AdMob acts as a third-party data processor and may automatically collect certain information to
                serve and measure ads, including your advertising identifier (the Google Advertising ID on
                Android, or IDFA on iOS), IP address, general device and app information (such as device model,
                operating system version and language), approximate location derived from IP address, and ad
                interaction data (such as impressions, clicks and the ads you&rsquo;ve been shown). This
                collection and processing is governed by Google&rsquo;s own privacy practices — see{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link underline"
                >
                  Google&rsquo;s Privacy Policy
                </a>{' '}
                and{' '}
                <a
                  href="https://www.google.com/about/company/user-consent-policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link underline"
                >
                  Google&rsquo;s User Consent Policy
                </a>
                .
              </p>
              <p>
                <strong className="text-ink">No in-app purchases.</strong> Bus Bloom does not offer any in-app
                purchases. No payment or financial information is collected, processed or stored by the app at
                any point.
              </p>
            </Section>

            <Section title="Advertising (AdMob)" delay={80}>
              <p>
                Bus Bloom shows ads served exclusively through Google AdMob, Google&rsquo;s mobile advertising
                platform, using banner, interstitial and rewarded ad formats. AdMob can use your mobile
                advertising identifier and other technical data listed above to show ads and measure their
                performance, and in some cases to personalize the ads you see based on your interests. Rewarded
                ads are shown only when you choose to watch one in exchange for an in-game reward.
              </p>
              <p>
                You can limit ad personalization or reset your advertising identifier in your device settings
                (for example, Android: Settings → Privacy → Ads; iOS: Settings → Privacy &amp; Security →
                Tracking). Doing so does not stop ads from appearing, but it limits how they are personalized.
              </p>
            </Section>

            <Section title="Data Security" delay={120}>
              <p>
                Game progress stored via SharedPreferences stays on your device and is not transmitted by the
                app to the developer&rsquo;s own servers, because Bus Bloom does not operate a backend server
                for storing player data. Any data processed by AdMob is handled under Google&rsquo;s own security
                practices, as described in Google&rsquo;s Privacy Policy linked above.
              </p>
              <p>
                If this changes in a future update — for example, if cloud save, account sync or a new
                third-party service is added — this policy will be updated to describe that new handling before
                it ships.
              </p>
            </Section>

            <Section title="Children's Privacy" delay={160}>
              <p>
                Bus Bloom is intended for a general audience aged 13 and over and is not directed at children.
                We do not knowingly design the app for, market it to, or collect information from children under
                13. If you believe a child has provided us with personal information, please contact us using
                the details below so we can address it.
              </p>
            </Section>

            <Section title="Your Rights and Choices" delay={200}>
              <p>
                You can limit ad personalization or reset your advertising identifier at any time from your
                device&rsquo;s privacy settings, as described above. Because game progress is stored locally,
                uninstalling the app removes that locally stored data from your device.
              </p>
              <p>
                Depending on your location, you may have additional rights regarding data collected by
                third-party services like Google AdMob, such as the right to request access to, correction of,
                or deletion of that data. Requests about Google&rsquo;s own data handling should be directed to
                Google through the resources linked in the Advertising section above. For any question about
                this app specifically, contact us using the details below.
              </p>
            </Section>

            <Section title="Changes to This Policy" delay={240}>
              <p>
                We may update this Privacy Policy as the app evolves — for example, if new features, ad formats,
                or data processing are added. The &ldquo;Last updated&rdquo; date at the top of this page will
                reflect the most recent revision, and meaningful changes will be reflected here before they take
                effect.
              </p>
            </Section>

            <Section title="Contact" delay={280}>
              <p>
                If you have any questions about this Privacy Policy or how Bus Bloom handles information,
                contact us at{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="link underline">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </Section>
          </div>

          <Reveal delay={100} className="mt-20 pt-10 border-t border-stone">
            <Link href="/projects/bus-bloom" className="link inline-flex items-center gap-2 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
              </svg>
              Back to Bus Bloom
            </Link>
          </Reveal>
        </div>
      </article>
      <Footer />
    </main>
  );
}
