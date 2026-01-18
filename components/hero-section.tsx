"use client";

import React from "react"

import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, MapPin, ArrowDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { TechCarousel } from "./tech-carousel";

export function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto w-full">
        {/* Two Column Layout - Content Left, Image Right */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Left Column - Content */}
          <div
            className={`space-y-6 transition-all duration-700 ${
              mounted ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <MapPin className="w-4 h-4" />
              <span>Pune, India</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground text-balance">
              Chhama Tiwari
            </h1>
            
            <p className="text-xl md:text-2xl text-primary font-medium">
              Data Engineer at TIAA
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
              I build scalable data pipelines and analytics solutions that
              transform raw data into actionable insights. With 3+ years of experience, 
              I specialize in cloud technologies, big data frameworks, and modern data stack.
            </p>

            <div className="pt-2 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Graduated from{" "}
                <span className="text-foreground font-medium">
                  Kanpur Institute of Technology
                </span>{" "}
                in Computer Science (2022). Currently architecting enterprise-level 
                data solutions that process millions of records daily.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-5 pt-4">
              <SocialLink
                href="https://github.com"
                icon={<Github className="w-5 h-5" />}
                label="GitHub"
              />
              <SocialLink
                href="https://linkedin.com"
                icon={<Linkedin className="w-5 h-5" />}
                label="LinkedIn"
              />
              <SocialLink
                href="mailto:chhama.tiwari@email.com"
                icon={<Mail className="w-5 h-5" />}
                label="Email"
              />
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-wrap gap-4 pt-6">
              {["Experience", "Skills", "Projects", "Education", "Contact"].map(
                (item, index) => (
                  <Link
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className={`px-4 py-2 text-sm font-medium rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 ${
                      mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                    }`}
                    style={{ transitionDelay: `${index * 100 + 400}ms` }}
                  >
                    {item}
                  </Link>
                )
              )}
            </nav>
          </div>

          {/* Right Column - Photo with Halo */}
          <div
            className={`relative flex items-center justify-center lg:justify-end transition-all duration-1000 delay-300 ${
              mounted ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
          >
            {/* Animated Halo Rings */}
            <div className="absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-8">
              <div className="absolute w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full border border-primary/20 animate-[pulse_3s_ease-in-out_infinite]" />
              <div className="absolute w-80 h-80 md:w-96 md:h-96 lg:w-[26rem] lg:h-[26rem] rounded-full border border-primary/10 animate-[pulse_3s_ease-in-out_infinite_0.5s]" />
              <div className="absolute w-96 h-96 md:w-[26rem] md:h-[26rem] lg:w-[30rem] lg:h-[30rem] rounded-full border border-primary/5 animate-[pulse_3s_ease-in-out_infinite_1s]" />
            </div>

            {/* Glowing Background */}
            <div className="absolute w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-br from-primary/30 via-primary/10 to-transparent blur-3xl animate-[pulse_4s_ease-in-out_infinite]" />

            {/* Photo Container - Larger and centered on face */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-2 border-primary/30 shadow-2xl shadow-primary/20 z-10">
              <Image
                src="/images/kajal-profile.jpg"
                alt="Chhama Tiwari"
                fill
                className="object-cover object-[center_20%] scale-125"
                priority
              />
              {/* Subtle overlay for blending */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent" />
            </div>

            {/* Floating Particles */}
            <div className="absolute w-2 h-2 rounded-full bg-primary/60 top-4 left-1/4 animate-[bounce_2s_ease-in-out_infinite]" />
            <div className="absolute w-1.5 h-1.5 rounded-full bg-primary/40 top-1/4 right-4 animate-[bounce_2.5s_ease-in-out_infinite_0.3s]" />
            <div className="absolute w-2 h-2 rounded-full bg-primary/50 bottom-1/4 left-8 animate-[bounce_2.2s_ease-in-out_infinite_0.6s]" />
            <div className="absolute w-1 h-1 rounded-full bg-primary/30 bottom-8 right-1/4 animate-[bounce_1.8s_ease-in-out_infinite_0.9s]" />
          </div>
        </div>

        {/* Tech Stack Carousel */}
        <div
          className={`transition-all duration-700 delay-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <p className="text-sm text-muted-foreground mb-4 text-center">
            Technologies I work with
          </p>
          <TechCarousel />
        </div>

        {/* Scroll Indicator */}
        <div
          className={`flex justify-center mt-12 transition-all duration-700 delay-700 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
        >
          <Link
            href="#experience"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="text-xs tracking-wider">SCROLL DOWN</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function SocialLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
      aria-label={label}
    >
      {icon}
    </Link>
  );
}
