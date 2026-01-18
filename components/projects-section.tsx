"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Database, BarChart3, Zap, GitBranch } from "lucide-react";

const projects = [
  {
    icon: <Database className="w-6 h-6" />,
    title: "Enterprise Data Lake Architecture",
    description:
      "Designed and implemented a centralized data lake on AWS handling 10TB+ of daily ingestion from 50+ data sources. Built automated data cataloging and lineage tracking.",
    impact: "Reduced data retrieval time by 80%",
    technologies: ["AWS S3", "Glue", "Athena", "Python", "Terraform"],
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Real-time Analytics Dashboard",
    description:
      "Built end-to-end streaming pipeline using Kafka and Spark Streaming to power real-time dashboards for financial metrics monitoring.",
    impact: "Enabled real-time insights for 500+ users",
    technologies: ["Apache Kafka", "Spark Streaming", "Snowflake", "Airflow"],
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Automated Data Quality Framework",
    description:
      "Developed a comprehensive data quality monitoring system with automated anomaly detection, alerting, and self-healing capabilities.",
    impact: "Achieved 99.9% data accuracy",
    technologies: ["Python", "Great Expectations", "Airflow", "Slack API"],
  },
  {
    icon: <GitBranch className="w-6 h-6" />,
    title: "ETL Pipeline Modernization",
    description:
      "Led migration of 30+ legacy batch jobs to modern cloud-native architecture with improved monitoring and fault tolerance.",
    impact: "65% faster processing, 35% cost reduction",
    technologies: ["Databricks", "Delta Lake", "dbt", "GitHub Actions"],
  },
];

export function ProjectsSection() {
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
    <section ref={sectionRef} id="projects" className="px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-6xl mx-auto">
        <h2
          className={`text-sm tracking-widest text-muted-foreground font-medium mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          KEY PROJECTS
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                  {project.icon}
                </div>
                <div className="flex-1 space-y-3">
                  <h3 className="text-foreground font-semibold text-lg group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-2 text-primary text-sm font-medium">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span>{project.impact}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className={`bg-secondary text-muted-foreground text-xs transition-all duration-300 hover:scale-105 ${
                          isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
                        }`}
                        style={{ transitionDelay: `${index * 100 + techIndex * 50}ms` }}
                      >
                        {tech}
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
