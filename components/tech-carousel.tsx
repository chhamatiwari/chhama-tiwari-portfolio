"use client";

import { useEffect, useRef } from "react";

const techStack = [
  { name: "Python", icon: "🐍" },
  { name: "Apache Spark", icon: "⚡" },
  { name: "AWS", icon: "☁️" },
  { name: "Snowflake", icon: "❄️" },
  { name: "Kafka", icon: "📨" },
  { name: "Airflow", icon: "🌀" },
  { name: "SQL", icon: "🗃️" },
  { name: "Docker", icon: "🐳" },
  { name: "Kubernetes", icon: "☸️" },
  { name: "dbt", icon: "🔧" },
  { name: "Databricks", icon: "🧱" },
  { name: "Terraform", icon: "🏗️" },
];

// Duplicate for seamless loop
const duplicatedTech = [...techStack, ...techStack];

export function TechCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId: number;
    let scrollPosition = 0;
    const scrollSpeed = 0.5;

    const animate = () => {
      scrollPosition += scrollSpeed;
      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0;
      }
      scrollContainer.scrollLeft = scrollPosition;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className="w-full overflow-hidden py-4">
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-hidden"
        style={{ scrollBehavior: "auto" }}
      >
        {duplicatedTech.map((tech, index) => (
          <div
            key={`${tech.name}-${index}`}
            className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:scale-105"
          >
            <span className="text-lg">{tech.icon}</span>
            <span className="text-sm text-muted-foreground whitespace-nowrap">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
