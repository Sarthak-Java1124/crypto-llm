"use client";

import React from "react";
import Image from "next/image";
import FadeInView from "./ui/FadeInView";
import SectionHeading from "./ui/SectionHeading";

export default function SolutionSection() {
  return (
    <section id="solution" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <FadeInView>
          <SectionHeading
            badge="The Solution"
            title="Proof-of-Viral-Truth"
            subtitle="A 4-step mechanism that makes truth profitable and lies expensive."
          />
        </FadeInView>

        <FadeInView delay={0.2}>
          <div className="rounded-3xl overflow-hidden border border-white/[0.06] shadow-[0_0_40px_rgba(255,218,185,0.05)]">
            <Image
              src="/pic-3.png"
              alt="Proof-of-Truth Protocol — A 4-step mechanism making truth profitable"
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
