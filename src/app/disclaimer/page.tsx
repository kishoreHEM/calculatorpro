import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer | Calculator Pro",
  description: "Legal disclaimer for Calculator Pro application.",
};

export default function Disclaimer() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">Disclaimer</h1>
      
      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6">
        <p className="text-muted-foreground">Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        
        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">1. General Information</h2>
          <p>
            The information and tools provided by Calculator Pro (the "App") are for general informational and educational purposes only. 
            All information on the App is provided in good faith, however, we make no representation or warranty of any kind, express or implied, 
            regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information or mathematical output on the App.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">2. Financial and Scientific Calculations</h2>
          <p>
            The App includes tools such as EMI Calculators, GST Calculators, Simple/Compound Interest Calculators, and Scientific Functions.
            These tools are designed to provide estimates based on the input you provide. 
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li><strong>Financial Advice:</strong> The App does not constitute financial, legal, or accounting advice. You should not make significant financial decisions (such as taking a loan or filing taxes) solely based on the calculations provided by this App. Always consult a certified financial advisor or accountant.</li>
            <li><strong>Scientific Precision:</strong> While we utilize robust mathematical engines, floating-point arithmetic on mobile devices can occasionally lead to microscopic rounding differences. Do not rely on the App for mission-critical engineering, architectural, or scientific decisions where loss of life or property could occur.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">3. Limitation of Liability</h2>
          <p>
            Under no circumstance shall we have any liability to you for any loss or damage of any kind incurred as a result of the use of the App 
            or reliance on any information provided on the App. Your use of the App and your reliance on any information on the App is solely at your own risk.
          </p>
        </section>
      </div>
    </div>
  );
}
