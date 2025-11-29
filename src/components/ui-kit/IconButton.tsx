import React from 'react';
import { cn } from '../../lib/utils';

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
}

export function IconButton({ 
  variant = 'default', 
  size = 'md', 
  className, 
  children, 
  ...props 
}: IconButtonProps) {
  const baseStyles = "inline-flex items-center justify-center rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    default: "bg-[rgba(255,255,255,0.05)] text-gray-400 hover:bg-[rgba(255,255,255,0.08)] hover:text-gray-300",
    primary: "bg-[#FFD700] text-black hover:bg-[#FFD700]/90 shadow-[0px_10px_15px_-3px_rgba(255,215,0,0.2),0px_4px_6px_-4px_rgba(255,215,0,0.2)]",
    ghost: "bg-transparent text-gray-400 hover:bg-[rgba(255,255,255,0.05)] hover:text-gray-300"
  };
  
  const sizes = {
    sm: "size-8",
    md: "size-10",
    lg: "size-12"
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
