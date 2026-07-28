import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Calculator Pro",
  description: "Learn more about the mission and vision behind Calculator Pro.",
};

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">About Calculator Pro</h1>
      
      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6">
        <section>
          <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
          <p>
            At Calculator Pro, our mission is simple: to provide the most beautiful, reliable, and comprehensive 
            calculation tool for your everyday life, without compromising your privacy. 
          </p>
          <p>
            We noticed that most calculators on the app store are either riddled with intrusive advertisements, 
            require unnecessary permissions, or just don't look good. We built Calculator Pro to solve all of these problems.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">Why Calculator Pro Exists</h2>
          <p>
            Whether you are a student solving complex trigonometric equations, a professional calculating GST and EMI, 
            or just someone figuring out a discount at the grocery store, you deserve a tool that feels premium and works flawlessly.
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li><strong>Privacy First:</strong> We don't want your data. The app works entirely offline.</li>
            <li><strong>Design Focused:</strong> We believe utility apps should be beautiful. We used smooth animations, glassmorphism, and premium typography.</li>
            <li><strong>All-in-One:</strong> Why download 5 different apps when one can do it all perfectly?</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mt-8 mb-4">Future Roadmap</h2>
          <p>
            We are constantly working to improve Calculator Pro. In the future, we plan to add:
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li>Advanced Graphing capabilities</li>
            <li>Live Currency Conversion</li>
            <li>More customizable themes</li>
            <li>Tablet-optimized layouts</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
