"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    title: "Languages & Frameworks",
    skills: ["Python", "SQL", "PySpark", "Scala", "Shell Scripting", "Java"],
  },
  {
    title: "Big Data Technologies",
    skills: ["Apache Spark", "Apache Kafka", "Apache Airflow", "Hadoop", "Hive", "Presto"],
  },
  {
    title: "Cloud & Infrastructure",
    skills: ["AWS (S3, Glue, Lambda, Redshift)", "Azure Data Factory", "Snowflake", "Databricks", "Docker", "Kubernetes"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "DynamoDB", "Cassandra"],
  },
  {
    title: "Tools & Practices",
    skills: ["Git", "CI/CD", "dbt", "Terraform", "DataDog", "Agile/Scrum"],
  },
];

export function SkillsSection() {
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
    <section ref={sectionRef} id="skills" className="px-6 md:px-12 lg:px-24 py-20 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <h2
          className={`text-sm tracking-widest text-muted-foreground font-medium mb-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          SKILLS & TECHNOLOGIES
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`space-y-4 p-6 rounded-lg bg-card border border-border hover:border-primary/30 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${categoryIndex * 100}ms` }}
            >
              <h3 className="text-foreground font-semibold">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className={`border-border text-muted-foreground hover:border-primary hover:text-primary transition-all duration-300 hover:scale-105 ${
                      isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
                    }`}
                    style={{ transitionDelay: `${categoryIndex * 100 + skillIndex * 30}ms` }}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
