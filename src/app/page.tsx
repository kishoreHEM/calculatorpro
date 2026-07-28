"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { motion } from "framer-motion"
import { 
  Calculator, History, Percent, Clock, 
  Activity, ArrowRight, ShieldCheck, Zap, 
  Smartphone, WifiOff, CheckCircle2, XCircle,
  Coins, Hash, Scale, Divide
} from "lucide-react"
import Link from "next/link"

const features = [
  { icon: Calculator, title: "Basic Calculator", desc: "Clean and intuitive interface for everyday math." },
  { icon: Activity, title: "Scientific Mode", desc: "Trigonometry, logarithms, and advanced functions." },
  { icon: History, title: "Calculation History", desc: "Never lose track of your past calculations." },
  { icon: Coins, title: "GST Calculator", desc: "Quickly add or remove GST from any amount." },
  { icon: Hash, title: "EMI Calculator", desc: "Plan your loans with detailed EMI breakdowns." },
  { icon: Scale, title: "Unit Converter", desc: "Convert length, weight, speed, and more." },
  { icon: Percent, title: "Discount Calculator", desc: "Find out exactly how much you'll save." },
  { icon: Clock, title: "Age Calculator", desc: "Calculate exact age down to the day." },
]

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-24 pb-32 md:pt-32 md:pb-40">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background z-0" />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary mb-6">
              Coming Soon to iOS
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
              The Smart Calculator <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-400">
                for Everyday Life
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              A premium, beautifully designed, completely offline calculator and conversion tool for your Android device. 
              No ads. No tracking. Just pure utility.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="h-14 px-8 text-lg w-full sm:w-auto shadow-lg shadow-primary/25">
                Download for Android
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need. Nothing you don't.</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Calculator Pro packs over a dozen powerful tools into one elegant interface.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-6 h-full bg-card hover:shadow-md transition-shadow border-primary/10">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US - COMPARISON */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why upgrade to Calculator Pro?</h2>
            <p className="text-lg text-muted-foreground">See how we compare against the default calculators.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 border-destructive/20 bg-destructive/5 relative overflow-hidden">
              <h3 className="text-2xl font-bold mb-6 text-destructive">Ordinary Calculator</h3>
              <ul className="space-y-4">
                {[
                  "Intrusive full-screen ads",
                  "Requires internet connection",
                  "Basic math only",
                  "Clunky, outdated design",
                  "Tracks your personal data",
                  "Forget previous calculations"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-muted-foreground">
                    <XCircle className="h-5 w-5 text-destructive mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-8 border-primary/20 bg-primary/5 relative overflow-hidden ring-1 ring-primary/20 shadow-xl shadow-primary/5">
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 text-sm font-bold rounded-bl-lg">
                PRO
              </div>
              <h3 className="text-2xl font-bold mb-6 text-primary">Calculator Pro</h3>
              <ul className="space-y-4">
                {[
                  "100% Ad-Free forever",
                  "Works completely offline",
                  "12+ Financial & Scientific tools",
                  "Premium Apple-style UI",
                  "Zero data collection. Privacy first.",
                  "Full calculation history"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-foreground font-medium">
                    <CheckCircle2 className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>
          
          <Accordion className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-lg">Does it work offline?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                Yes! Calculator Pro is designed to work 100% offline. You do not need an internet connection to use any of the calculators or converters.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-lg">Does it contain ads?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                No. We believe utility apps should be distraction-free. There are zero ads in Calculator Pro.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-lg">Is my data collected?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                Absolutely not. We do not collect, track, or sell your personal data. Everything you calculate stays locally on your device.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-lg">Does it support scientific calculations?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base">
                Yes, it features a full scientific mode including trigonometry (sin, cos, tan), logarithms, square roots, exponents, and more.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to upgrade your calculator?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join thousands of users who have already switched to the most beautiful calculator on Android.
          </p>
          <Button size="lg" className="h-14 px-10 text-lg shadow-xl shadow-primary/20">
            Download Calculator Pro
          </Button>
        </div>
      </section>

    </div>
  );
}
