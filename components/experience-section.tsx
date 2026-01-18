"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const experiences = [
  {
    period: "2022 — PRESENT",
    title: "Data Engineer",
    company: "TIAA",
    companyUrl: "https://www.tiaa.org",
    description:
      "Design and implement scalable ETL pipelines processing 50M+ records daily. Lead data quality initiatives reducing data anomalies by 40%. Collaborate with cross-functional teams to deliver real-time analytics dashboards serving 500+ business users.",
    achievements: [
      "Reduced pipeline execution time by 65% through query optimization",
      "Automated 30+ manual data processes saving 120+ hours monthly",
      "Built real-time data validation framework catching 99.9% of data quality issues",
      "Migrated legacy systems to cloud, reducing infrastructure costs by 35%",
    ],
    skills: ["Python", "Apache Spark", "AWS", "Snowflake", "Airflow", "SQL", "Kafka"],
  },
];

const metrics = [
  { value: "50M+", label: "Records Processed Daily" },
  { value: "65%", label: "Pipeline Performance Boost" },
  { value: "120+", label: "Hours Saved Monthly" },
  { value: "99.9%", label: "Data Quality Score" },
];

function AnimatedCounter({ value, duration = 2000 }: { value: string; duration?: number }) {
  const [displayValue, setDisplayValue] = useState("0");
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const numericValue = Number.parseInt(value.replace(/[^0-9.]/g, ""));
          const suffix = value.replace(/[0-9.]/g, "");
          const startTime = Date.now();

          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(numericValue * easeOut);
            setDisplayValue(currentValue + suffix);

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setDisplayValue(value);
            }
          };
          animate();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, duration, hasAnimated]);

  return <div ref={ref}>{displayValue}</div>;
}

export function ExperienceSection() {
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
    <section ref={sectionRef} id="experience" className="px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-6xl mx-auto">
        <h2
          className={`text-sm tracking-widest text-muted-foreground font-medium mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          EXPERIENCE
        </h2>

        {/* Impact Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className={`p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:-translate-y-1 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                <AnimatedCounter value={metric.value} />
              </div>
              <div className="text-sm text-muted-foreground">{metric.label}</div>
            </div>
          ))}
        </div>

        {/* Experience Cards */}
        <div className="space-y-8">
          {experiences.map((exp, expIndex) => (
            <div
              key={exp.title}
              className={`group p-6 md:p-8 rounded-lg bg-card/50 border border-transparent hover:border-border hover:bg-card transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${400 + expIndex * 100}ms` }}
            >
              <div className="grid md:grid-cols-[200px_1fr] gap-6">
                <div className="text-sm text-muted-foreground font-medium">
                  {exp.period}
                </div>
                <div className="space-y-4">
                  <Link
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                  >
                    <h3 className="text-lg font-semibold">
                      {exp.title} · {exp.company}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
                  </Link>
                  <p className="text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Achievements */}
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, index) => (
                      <li
                        key={index}
                        className={`flex items-start gap-3 text-muted-foreground transition-all duration-500 ${
                          isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                        }`}
                        style={{ transitionDelay: `${600 + index * 100}ms` }}
                      >
                        <span className="text-primary mt-1.5">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.skills.map((skill, index) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className={`bg-primary/10 text-primary hover:bg-primary/20 border-0 transition-all duration-300 hover:scale-105 ${
                          isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
                        }`}
                        style={{ transitionDelay: `${800 + index * 50}ms` }}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
