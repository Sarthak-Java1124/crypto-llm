"use client";

import React from "react";
import Image from "next/image";
import FadeInView from "./ui/FadeInView";
import SectionHeading from "./ui/SectionHeading";

export default function ProblemSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slash/[0.02] to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <FadeInView>
          <SectionHeading
            badge="The Problem"
            title="The Dead Internet Social Media."
            subtitle="The information layer of the internet is broken. Trust is eroding. And nobody pays the price for being wrong."
          />
        </FadeInView>

        <FadeInView delay={0.2}>
          <div className="rounded-3xl overflow-hidden border border-white/[0.06] shadow-[0_0_40px_rgba(255,218,185,0.05)]">
            <Image
              src="/pic-1.png"
              alt="The Problem — AI noise, hallucinations, unverified virality, and no financial accountability"
              width={1400}
              height={800}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
