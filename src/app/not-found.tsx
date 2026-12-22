import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="container mx-auto max-w-2xl px-4 sm:px-6 py-24 md:py-32 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
        404 — Page Not Found
      </p>
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
        We couldn&apos;t find that page.
      </h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-9">
        The page or application link you followed may have moved. You can return
        home or browse our full application portfolio.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
        <Link
          href="/"
          className={cn(
            buttonVariants({ variant: "default", size: "lg" }),
            "h-11 rounded-xl px-6 w-full sm:w-auto"
          )}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/apps"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "h-11 rounded-xl px-6 w-full sm:w-auto"
          )}
        >
          Explore Applications
        </Link>
      </div>
    </div>
  );
}
