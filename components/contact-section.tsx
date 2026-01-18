"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const contactLinks = [
  {
    label: "Email",
    value: "chhama.tiwari@email.com",
    href: "mailto:chhama.tiwari@email.com",
    icon: <Mail className="w-5 h-5" />,
  },
  {
    label: "LinkedIn",
    value: "/in/chhamatiwari",
    href: "https://linkedin.com/in/chhamatiwari",
    icon: <Linkedin className="w-5 h-5" />,
  },
  {
    label: "GitHub",
    value: "@chhamatiwari",
    href: "https://github.com/chhamatiwari",
    icon: <Github className="w-5 h-5" />,
  },
];

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
            className={`space-y-6 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <h2 className="text-sm tracking-widest text-muted-foreground font-medium">
              CONTACT
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              {"Let's build something great together"}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {"I'm always open to discussing new opportunities, interesting projects, or ways to collaborate on data engineering challenges. Feel free to reach out!"}
            </p>
            <Button
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:scale-105 group"
            >
              <Link href="mailto:chhama.tiwari@email.com">
                Get in Touch
                <ArrowUpRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Button>
          </div>

          <div
            className={`space-y-4 transition-all duration-700 delay-150 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            {contactLinks.map((contact, index) => (
              <Link
                key={contact.label}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-center justify-between p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-0.5 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div className="text-primary transition-transform duration-300 group-hover:scale-110">
                    {contact.icon}
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{contact.label}</p>
                    <p className="text-foreground font-medium">{contact.value}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
              </Link>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          className={`mt-20 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p>Built with Next.js & Tailwind CSS</p>
          <p>© 2024 Chhama Tiwari. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}
