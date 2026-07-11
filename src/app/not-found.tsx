import Link from "next/link";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <div className="flex min-h-[85svh] flex-col items-center justify-center px-6 py-32 text-center">
      <span className="overline">Page Not Found</span>
      <p className="mt-6 font-display text-7xl sm:text-8xl">404</p>
      <h1 className="mt-4 font-display text-3xl sm:text-4xl">A thread out of place</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you&apos;re looking for has moved or never existed. Allow us to guide you back to
        {" "}
        {siteConfig.name}.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/">Return Home</Link>
      </Button>
    </div>
  );
}
