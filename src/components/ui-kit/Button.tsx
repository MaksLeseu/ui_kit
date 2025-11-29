import React from 'react';
import { cn } from '../../lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  children, 
  ...props 
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center gap-2 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-[#FFD700] text-black hover:bg-[#FFD700]/90 shadow-[0px_10px_15px_-3px_rgba(255,215,0,0.1),0px_4px_6px_-4px_rgba(255,215,0,0.1)]",
    secondary: "bg-[#121212] text-gray-300 hover:bg-[#1a1a1a] border border-[rgba(255,255,255,0.1)]",
    ghost: "bg-transparent text-gray-300 hover:bg-[rgba(255,255,255,0.05)]",
    outline: "bg-transparent text-gray-300 border border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.05)]"
  };
  
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-2.5",
    lg: "px-6 py-3 text-lg"
  };
  
  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
