import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  href?: string;
}

export default function Button({ children, variant = "primary", className = "", href = "#" }: ButtonProps) {
  const baseStyles = "inline-block px-6 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-105 active:scale-95";
  const variants = {
    primary: "bg-[#0071e3] text-white hover:bg-[#0077ed]",
    secondary: "border border-[#0071e3] text-[#0071e3] hover:bg-[#0071e3] hover:text-white"
  };

  return (
    <a 
      href={href}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      id={`btn-${children?.toString().toLowerCase().replace(/\s+/g, '-')}`}
    >
      {children}
    </a>
  );
}
