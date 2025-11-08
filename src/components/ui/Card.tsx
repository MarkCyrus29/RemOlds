import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export const Card = ({ children, className = "", ...props }: CardProps) => {
  return (
    <div
      className={`rounded-2xl border-secondary/20 bg-background backdrop-blur-md shadow-md duration-300 hover:shadow-lg hover:shadow-purple-500/20 hover:scale-[1.02] p-5 transition-all border-2 hover:border-[#5B8FA3] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
