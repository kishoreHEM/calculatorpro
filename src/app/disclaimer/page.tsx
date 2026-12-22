import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Legal disclaimer for ${siteConfig.name} and its applications including Calculator Pro.`,
  alternates: {
    canonical: "/disclaimer",
  },
};

export default function DisclaimerPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 py-16 md:py-20">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
        Legal
      </p>
      <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4">
        Disclaimer
      </h1>
      <p className="text-sm text-muted-foreground mb-10">
        Last Updated: July 2025 • {siteConfig.name}
      </p>

      <div className="space-y-8 text-base leading-relaxed text-muted-foreground">
        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            1. General Information
          </h2>
          <p>
            The information and tools provided by {siteConfig.name} applications
            (including Calculator Pro) are for general informational and
            educational purposes only. All information is provided in good
            faith; however, we make no representation or warranty of any kind,
            express or implied, regarding the accuracy, adequacy, validity,
            reliability, availability, or completeness of any information or
            mathematical output.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            2. Financial and Scientific Calculations
          </h2>
          <p>
            Calculator Pro includes tools such as EMI Calculators, GST
            Calculators, Simple/Compound Interest Calculators, and Scientific
            Functions. These tools are designed to provide estimates based on
            the input you provide.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong className="text-foreground">Financial Advice:</strong>{" "}
              The app does not constitute financial, legal, or accounting
              advice. You should not make significant financial decisions (such
              as taking a loan or filing taxes) solely based on app
              calculations. Always consult a certified financial advisor or
              accountant.
            </li>
            <li>
              <strong className="text-foreground">Scientific Precision:</strong>{" "}
              While we utilize robust mathematical engines, floating-point
              arithmetic on mobile devices can occasionally lead to microscopic
              rounding differences. Do not rely on the app for mission-critical
              engineering, architectural, or scientific decisions where loss of
              life or property could occur.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            3. Informational & Recruitment Content
          </h2>
          <p>
            Career and recruitment information applications published by{" "}
            {siteConfig.name} (such as India Govt Jobs Alerts) are independent
            informational tools and are not affiliated with any government agency. Always verify recruitment notifications,
            eligibility criteria, and deadlines directly on the official
            government portal.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            4. Limitation of Liability
          </h2>
          <p>
            Under no circumstance shall we have any liability to you for any
            loss or damage of any kind incurred as a result of the use of our
            applications or reliance on any information provided in them. Your
            use of our applications and reliance on any information is solely at
            your own risk.
          </p>
        </section>
      </div>
    </div>
  );
}
