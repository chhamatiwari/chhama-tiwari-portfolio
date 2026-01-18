"use client";

import { useEffect, useRef, useState } from "react";
import { GraduationCap, Award, BookOpen } from "lucide-react";

const certifications = [
  "AWS Certified Data Engineer",
  "Databricks Certified Associate",
  "Snowflake SnowPro Core",
];

export function EducationSection() {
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
    <section ref={sectionRef} id="education" className="px-6 md:px-12 lg:px-24 py-20 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <h2
          className={`text-sm tracking-widest text-muted-foreground font-medium mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          EDUCATION & CERTIFICATIONS
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <div
            className={`p-6 rounded-lg bg-card border border-border hover:border-primary/30 transition-all duration-500 hover:scale-[1.02] ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-primary/10 text-primary transition-all duration-300 hover:scale-110">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-foreground font-semibold text-lg">
                  Bachelor of Technology
                </h3>
                <p className="text-primary font-medium">Computer Science & Engineering</p>
                <p className="text-muted-foreground">
                  Kanpur Institute of Technology
                </p>
                <p className="text-sm text-muted-foreground">
                  2018 — 2022
                </p>
                <div className="pt-2 space-y-1 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-primary" />
                    Coursework: Data Structures, DBMS, Machine Learning, Cloud Computing
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div
            className={`p-6 rounded-lg bg-card border border-border hover:border-primary/30 transition-all duration-500 hover:scale-[1.02] ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-primary/10 text-primary transition-all duration-300 hover:scale-110">
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-4 flex-1">
                <h3 className="text-foreground font-semibold text-lg">
                  Professional Certifications
                </h3>
                <div className="space-y-3">
                  {certifications.map((cert, index) => (
                    <div
                      key={cert}
                      className={`flex items-center gap-3 p-3 rounded-md bg-secondary/50 hover:bg-secondary transition-all duration-300 hover:translate-x-1 ${
                        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                      }`}
                      style={{ transitionDelay: `${200 + index * 100}ms` }}
                    >
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                      <span className="text-muted-foreground">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
