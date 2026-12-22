import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for ${siteConfig.name} and its Android applications, including Calculator Pro.`,
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 py-16 md:py-20">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
        Legal
      </p>
      <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4">
        Terms & Conditions
      </h1>
      <p className="text-sm text-muted-foreground mb-10">
        Last Updated: July 2025 • {siteConfig.name}
      </p>

      <div className="space-y-8 text-base leading-relaxed text-muted-foreground">
        <p>
          By downloading or using applications published by{" "}
          <strong className="text-foreground">{siteConfig.name}</strong>{" "}
          (including Calculator Pro), these terms automatically apply to you.
          Please read them carefully before using our apps.
        </p>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            1. License and Usage
          </h2>
          <p>
            You are not allowed to copy or modify our applications, any part of
            them, or our trademarks in any way. You are not allowed to attempt
            to extract the source code of our apps, and you should not try to
            translate them into other languages or make derivative versions. The
            apps themselves, and all trademarks, copyright, database rights, and
            other intellectual property rights related to them, remain the
            property of {siteConfig.name}.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            2. Liability and Disclaimer
          </h2>
          <p>
            Our applications, including Calculator Pro, are provided &quot;as
            is&quot; and &quot;as available&quot; without warranties of any
            kind. While we strive for accuracy in all mathematical operations
            and financial tools (such as EMI, GST, or Interest calculators), we
            cannot guarantee that results will be 100% error-free in all
            circumstances.
          </p>
          <p>
            You agree that reliance on any calculations or information provided
            by our applications for financial, scientific, legal, career, or
            critical engineering decisions is strictly at your own risk.{" "}
            {siteConfig.name} and its developers will not be liable for any
            direct, indirect, incidental, or consequential damages resulting
            from the use of or inability to use our applications.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            3. Third-Party Connections
          </h2>
          <p>
            Calculator Pro is an offline application and does not require an
            active internet connection to perform its core functions.
            Downloading apps or receiving updates requires a connection to the
            Google Play Store, and Google&apos;s respective Terms of Service
            apply to those actions.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            4. Updates to the Applications
          </h2>
          <p>
            Our applications are built for Android. System requirements may
            change over time, and you may need to install updates to continue
            using an application. We do not promise that updates will always
            support every older Android version.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">5. Contact</h2>
          <p>
            If you have any questions or suggestions regarding our Terms and
            Conditions, please contact us at{" "}
            <a
              href={`mailto:${siteConfig.contact.supportEmail}`}
              className="text-primary font-medium hover:underline"
            >
              {siteConfig.contact.supportEmail}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
