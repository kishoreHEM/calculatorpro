"use client"

import { Button } from "@/components/ui/button"
import { Mail, Bug, Lightbulb, MessageSquare } from "lucide-react"

export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Contact & Support</h1>
        <p className="text-xl text-muted-foreground">We're here to help you get the most out of Calculator Pro.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="border rounded-xl p-8 bg-card shadow-sm text-card-foreground">
          <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
            <Mail className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">General Support</h2>
          <p className="text-muted-foreground mb-6">Have a question about how to use a specific feature? Need help troubleshooting?</p>
          <a href="mailto:support@calculatorpro.app">
            <Button className="w-full">Email Support</Button>
          </a>
        </div>

        <div className="border rounded-xl p-8 bg-card shadow-sm text-card-foreground">
          <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
            <Bug className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">Report a Bug</h2>
          <p className="text-muted-foreground mb-6">Found an issue or a calculation error? Let us know so we can fix it immediately.</p>
          <a href="mailto:bugs@calculatorpro.app?subject=Bug Report">
            <Button variant="outline" className="w-full">Report Issue</Button>
          </a>
        </div>

        <div className="border rounded-xl p-8 bg-card shadow-sm text-card-foreground">
          <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
            <Lightbulb className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">Feature Request</h2>
          <p className="text-muted-foreground mb-6">Have an idea for a new calculator or a way to improve the app? We love feedback.</p>
          <a href="mailto:features@calculatorpro.app?subject=Feature Request">
            <Button variant="outline" className="w-full">Suggest Feature</Button>
          </a>
        </div>

        <div className="border rounded-xl p-8 bg-card shadow-sm text-card-foreground">
          <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
            <MessageSquare className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-2xl font-semibold mb-2">FAQ</h2>
          <p className="text-muted-foreground mb-6">Before reaching out, your question might already be answered in our FAQ section.</p>
          <a href="/#faq">
            <Button variant="secondary" className="w-full">View FAQ</Button>
          </a>
        </div>
      </div>
    </div>
  );
}
