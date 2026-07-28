import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Calculator Pro",
  description: "Privacy Policy for Calculator Pro Android Application.",
};

export default function PrivacyPolicy() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
      
      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6">
        <p className="text-muted-foreground">Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        
        <p>
          This Privacy Policy explains how information is (and is not) collected, used, and disclosed by 
          <strong> Calculator Pro</strong> ("we", "us", or "our") when you use our Android application.
        </p>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">1. Information Collection and Use</h2>
          <p>
            Calculator Pro is designed from the ground up to be a completely offline, privacy-first application. 
            We strongly believe that your data is yours alone. Therefore:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li>We <strong>do not</strong> collect personal information.</li>
            <li>We <strong>do not</strong> sell user data.</li>
            <li>We <strong>do not</strong> track users.</li>
            <li>We <strong>do not</strong> require sign-in or account creation.</li>
            <li>We <strong>do not</strong> collect financial information.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">2. Device Permissions</h2>
          <p>
            Our application respects your device privacy. We explicitly <strong>do not</strong> request access to:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li>Your contacts</li>
            <li>Your location (GPS)</li>
            <li>Your camera</li>
            <li>Your microphone</li>
            <li>Your storage (except when specifically required for saving your calculation history locally on your own device)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">3. Third-Party Libraries and Services</h2>
          <p>
            Calculator Pro may use Google Play Services for standard App distribution and functionality as required by the Android operating system. However, the app itself contains no third-party analytics trackers, advertisement SDKs, or remote crash reporting tools. All calculations remain strictly on your device.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Children's Privacy</h2>
          <p>
            Our application is completely safe for all ages. Since we do not collect any personal information whatsoever, we inherently do not knowingly collect personal identifiable information from children under 13.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">5. Changes to This Privacy Policy</h2>
          <p>
            We may update our Privacy Policy from time to time. Thus, you are advised to review this page periodically for any changes. We will notify you of any changes by posting the new Privacy Policy on this page. These changes are effective immediately after they are posted on this page.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">6. Contact Us</h2>
          <p>
            If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us at: 
            <a href="mailto:support@calculatorpro.app" className="text-primary hover:underline ml-1">support@calculatorpro.app</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
