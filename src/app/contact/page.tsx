import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Mail, Bug, Lightbulb, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact & Support",
  description: `Get help, report bugs, or share feature requests for ${siteConfig.name} applications including Calculator Pro, Cam DocScanner, India Govt Jobs Alerts, To Do Pro, Tetris Pro, and Wipetext.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 py-16 md:py-24">
      <div className="text-center mb-14">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
          Support Center
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
          Contact & Support
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
          We&apos;re here to help you get the most out of {siteConfig.name}{" "}
          applications, including Calculator Pro and our upcoming releases.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-border rounded-2xl p-8 bg-card shadow-sm text-card-foreground flex flex-col">
          <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
            <Mail className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-xl font-semibold mb-2">General Support</h2>
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed flex-1">
            Have a question about how to use a specific feature or need help
            troubleshooting one of our apps?
          </p>
          <a
            href={`mailto:${siteConfig.contact.supportEmail}`}
            className={cn(
              buttonVariants({ variant: "default" }),
              "w-full h-10 rounded-lg"
            )}
          >
            Email Support
          </a>
        </div>

        <div className="border border-border rounded-2xl p-8 bg-card shadow-sm text-card-foreground flex flex-col">
          <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
            <Bug className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-xl font-semibold mb-2">Report a Bug</h2>
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed flex-1">
            Found an issue or unexpected behavior? Let us know so our
            engineering team can investigate and fix it promptly.
          </p>
          <a
            href={`mailto:${siteConfig.contact.bugsEmail}?subject=Bug%20Report`}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "w-full h-10 rounded-lg"
            )}
          >
            Report Issue
          </a>
        </div>

        <div className="border border-border rounded-2xl p-8 bg-card shadow-sm text-card-foreground flex flex-col">
          <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
            <Lightbulb className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-xl font-semibold mb-2">Feature Request</h2>
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed flex-1">
            Have an idea for a new tool or an improvement to Calculator Pro, Cam
            DocScanner, To Do Pro, or any other {siteConfig.name} release? We
            welcome feedback.
          </p>
          <a
            href={`mailto:${siteConfig.contact.featuresEmail}?subject=Feature%20Request`}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "w-full h-10 rounded-lg"
            )}
          >
            Suggest Feature
          </a>
        </div>

        <div className="border border-border rounded-2xl p-8 bg-card shadow-sm text-card-foreground flex flex-col">
          <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
            <MessageSquare className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-xl font-semibold mb-2">Application FAQs</h2>
          <p className="text-sm text-muted-foreground mb-6 leading-relaxed flex-1">
            Before reaching out, your question might already be answered on our
            application pages and FAQ sections.
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <Link
              href="/apps/calculator-pro#faq"
              className={cn(
                buttonVariants({ variant: "secondary" }),
                "flex-1 h-10 rounded-lg"
              )}
            >
              Calculator Pro FAQ
            </Link>
            <Link
              href="/apps"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "flex-1 h-10 rounded-lg"
              )}
            >
              All Apps
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
