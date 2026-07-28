import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Calculator Pro",
  description: "Terms and Conditions for Calculator Pro.",
};

export default function Terms() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">Terms & Conditions</h1>
      
      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6">
        <p className="text-muted-foreground">Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        
        <p>
          By downloading or using the Calculator Pro app, these terms will automatically apply to you. 
          You should make sure therefore that you read them carefully before using the app.
        </p>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">1. License and Usage</h2>
          <p>
            You are not allowed to copy or modify the app, any part of the app, or our trademarks in any way. 
            You are not allowed to attempt to extract the source code of the app, and you also shouldn't try 
            to translate the app into other languages or make derivative versions. The app itself, and all the 
            trademarks, copyright, database rights, and other intellectual property rights related to it, still belong to the Calculator Pro team.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">2. Liability and Disclaimer</h2>
          <p>
            Calculator Pro is provided "as is" and "as available" without any warranties of any kind. 
            While we strive for absolute accuracy in all mathematical operations and financial tools (such as EMI, GST, or Interest calculators), 
            we cannot guarantee that the results will be 100% error-free in all circumstances. 
          </p>
          <p className="mt-4">
            You agree that reliance on any calculations provided by the application for financial, scientific, or critical engineering 
            decisions is strictly at your own risk. Calculator Pro and its developers will not be liable for any direct, indirect, 
            incidental, or consequential damages resulting from the use of or inability to use the application.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">3. Third-Party Connections</h2>
          <p>
            Calculator Pro is an offline application. It does not require an active internet connection to perform its core functions.
            However, downloading the app or receiving updates requires a connection to the Google Play Store, and Google's respective Terms of Service apply to those actions.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">4. Updates to the App</h2>
          <p>
            The app is currently available on Android. The requirements for the system (and for any additional systems we decide 
            to extend the availability of the app to) may change, and you will need to download the updates if you want to keep using the app. 
            We do not promise that it will always update the app so that it is relevant to you and/or works with the Android version that you have installed on your device.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">5. Contact</h2>
          <p>
            If you have any questions or suggestions regarding our Terms and Conditions, please contact us at:
            <a href="mailto:support@calculatorpro.app" className="text-primary hover:underline ml-1">support@calculatorpro.app</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
