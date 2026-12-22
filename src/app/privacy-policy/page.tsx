import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getAllApps } from "@/data/apps";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy Policy | Calculator Pro",
  },
  description: "Privacy Policy for Calculator Pro Android Application.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  const otherApps = getAllApps().filter((app) => app.slug !== "calculator-pro");

  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 py-16 md:py-20">
      <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4">
        Privacy Policy
      </h1>
      <p className="text-sm text-muted-foreground mb-8">
        Calculator Pro Android Application • Published by {siteConfig.name}
      </p>

      <div className="space-y-8 text-base leading-relaxed text-muted-foreground">
        <p>
          This Privacy Policy explains how information is (and is not)
          collected, used, and disclosed by{" "}
          <strong className="text-foreground">Calculator Pro</strong>{" "}
          (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) when you use our
          Android application.
        </p>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            1. Information Collection and Use
          </h2>
          <p>
            Calculator Pro is designed from the ground up to be a completely
            offline, privacy-first application. We strongly believe that your
            data is yours alone. Therefore:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              We <strong className="text-foreground">do not</strong> collect
              personal information.
            </li>
            <li>
              We <strong className="text-foreground">do not</strong> sell user
              data.
            </li>
            <li>
              We <strong className="text-foreground">do not</strong> track
              users.
            </li>
            <li>
              We <strong className="text-foreground">do not</strong> require
              sign-in or account creation.
            </li>
            <li>
              We <strong className="text-foreground">do not</strong> collect
              financial information.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            2. Device Permissions
          </h2>
          <p>
            Our application respects your device privacy. We explicitly{" "}
            <strong className="text-foreground">do not</strong> request access
            to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Your contacts</li>
            <li>Your location (GPS)</li>
            <li>Your camera</li>
            <li>Your microphone</li>
            <li>
              Your storage (except when specifically required for saving your
              calculation history locally on your own device)
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            3. Third-Party Libraries and Services
          </h2>
          <p>
            Calculator Pro may use Google Play Services for standard App
            distribution and functionality as required by the Android operating
            system. However, the app itself contains no third-party analytics
            trackers, advertisement SDKs, or remote crash reporting tools. All
            calculations remain strictly on your device.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            4. Children&apos;s Privacy
          </h2>
          <p>
            Our application is completely safe for all ages. Since we do not
            collect any personal information whatsoever, we inherently do not
            knowingly collect personal identifiable information from children
            under 13.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            5. Changes to This Privacy Policy
          </h2>
          <p>
            We may update our Privacy Policy from time to time. Thus, you are
            advised to review this page periodically for any changes. We will
            notify you of any changes by posting the new Privacy Policy on this
            page. These changes are effective immediately after they are posted
            on this page.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            6. Contact Us
          </h2>
          <p>
            If you have any questions or suggestions about our Privacy Policy,
            do not hesitate to contact us at:{" "}
            <a
              href="mailto:support@calculatorpro.app"
              className="text-primary font-medium hover:underline"
            >
              support@calculatorpro.app
            </a>
            .
          </p>
        </section>

        {otherApps.length > 0 && (
          <section className="pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground mb-3">
              Looking for the privacy policy of another {siteConfig.name}{" "}
              application?
            </p>
            <div className="flex flex-wrap gap-2.5">
              {otherApps.map((app) => (
                <Link
                  key={app.slug}
                  href={`/apps/${app.slug}/privacy-policy`}
                  className="rounded-lg border border-border bg-card px-3.5 py-1.5 text-sm font-medium text-foreground hover:border-primary/40 hover:text-primary transition-colors"
                >
                  {app.name} Privacy Policy
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
