"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease }}
        className="absolute inset-0"
      >
        <Image
          src="https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=2200&q=78"
          alt="A luxury interior featuring a handmade Kaaru carpet"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/45" aria-hidden />

      <div className="container relative mx-auto pt-28">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.3 }}
          className="max-w-3xl"
        >
          <span className="overline text-accent">
            <span className="h-px w-8 bg-accent/60" aria-hidden />
            Handwoven in India · Since {siteConfig.meta.foundedYear}
          </span>

          <h1 className="mt-7 font-display text-5xl font-normal leading-[1.04] text-background sm:text-6xl lg:text-7xl">
            Carpets woven for the world&apos;s most beautiful spaces
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-background/85 sm:text-lg">
            {siteConfig.description}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button asChild size="lg">
              <Link href="/collections">Explore Collections</Link>
            </Button>
            <WhatsAppButton topic="catalogue" variant="light" size="lg" showIcon={false}>
              Request Catalogue
            </WhatsAppButton>
          </div>
        </motion.div>
      </div>

      {/* Quiet scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="font-sans text-[0.6rem] uppercase tracking-[0.3em] text-background/60">
          Scroll
        </span>
        <span className="h-10 w-px bg-background/40" aria-hidden />
      </motion.div>
    </section>
  );
}
