import React from "react";

interface ProficiencyBadgeProps {
  tech: string;
  color: string;
}

const ProficiencyBadge: React.FC<ProficiencyBadgeProps> = ({ tech, color }) => {
  return (
    <div 
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mr-2 bg-${color} text-${color}-foreground`}
    >
      {tech}
    </div>
  );
};

export default ProficiencyBadge;
