import React from "react";
import Image from "next/image";
import Link from "next/link";

interface WorkExperienceProps {
  company: string;
  position: string;
  period: string;
  description: string;
  logo?: string;
  logoPosition?: "left" | "right";
  technologies?: string[];
  companyUrl?: string;
}

const WorkExperience: React.FC<WorkExperienceProps> = ({
  company,
  position,
  period,
  description,
  logo,
  logoPosition = "left",
  technologies = [],
  companyUrl,
}) => {
  return (
    <div className="flex items-center gap-4 p-6 border border-border rounded-lg bg-card">
      {/* Logo a la izquierda */}
      {logoPosition === "left" && logo && (
        <div className="flex-shrink-0">
          <Image
            src={logo}
            alt={`${company} logo`}
            width={60}
            height={60}
            className="rounded-lg object-contain"
          />
        </div>
      )}
      
      {/* Contenido principal */}
      <div className="flex-1">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
          <h3 className="text-lg font-semibold text-foreground">{position}</h3>
          <span className="text-sm text-muted-foreground">{period}</span>
        </div>
        {companyUrl ? (
          <Link 
            href={companyUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-md font-medium text-primary mb-2 hover:text-primary/80 transition-colors inline-block"
          >
            {company}
          </Link>
        ) : (
          <h4 className="text-md font-medium text-primary mb-2">{company}</h4>
        )}
        <p className="text-sm text-muted-foreground mb-3">{description}</p>
        
        {/* Tecnologías */}
        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-secondary text-secondary-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Logo a la derecha */}
      {logoPosition === "right" && logo && (
        <div className="flex-shrink-0">
          <Image
            src={logo}
            alt={`${company} logo`}
            width={60}
            height={60}
            className="rounded-lg object-contain"
          />
        </div>
      )}
    </div>
  );
};

export default WorkExperience;
