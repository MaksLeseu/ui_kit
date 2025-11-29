import React from 'react';
import { cn } from '../../lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'success' | 'error' | 'warning' | 'info' | 'neutral' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
}

export function Badge({ 
  variant = 'neutral', 
  size = 'md',
  className, 
  children, 
  ...props 
}: BadgeProps) {
  const baseStyles = "inline-flex items-center justify-center rounded-md transition-all duration-200 cursor-default";
  
  const variants = {
    success: "bg-[rgba(74,222,128,0.1)] text-green-400 hover:bg-[rgba(74,222,128,0.15)]",
    error: "bg-[rgba(248,113,113,0.1)] text-red-400 hover:bg-[rgba(248,113,113,0.15)]",
    warning: "bg-[rgba(251,191,36,0.1)] text-yellow-400 hover:bg-[rgba(251,191,36,0.15)]",
    info: "bg-[rgba(96,165,250,0.1)] text-blue-400 hover:bg-[rgba(96,165,250,0.15)]",
    neutral: "bg-[rgba(255,255,255,0.05)] text-gray-400 hover:bg-[rgba(255,255,255,0.08)]",
    gold: "bg-[rgba(255,215,0,0.1)] text-[#FFD700] hover:bg-[rgba(255,215,0,0.15)]"
  };
  
  const sizes = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2 py-1 text-sm",
    lg: "px-3 py-1.5"
  };
  
  return (
    <div
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </div>
  );
}

export interface StatusDotProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'success' | 'error' | 'warning' | 'info' | 'neutral';
  size?: 'sm' | 'md' | 'lg';
}

export function StatusDot({ 
  variant = 'neutral', 
  size = 'md',
  className, 
  ...props 
}: StatusDotProps) {
  const baseStyles = "rounded-full";
  
  const variants = {
    success: "bg-green-500",
    error: "bg-red-500",
    warning: "bg-yellow-500",
    info: "bg-blue-500",
    neutral: "bg-gray-500"
  };
  
  const sizes = {
    sm: "size-1.5",
    md: "size-2",
    lg: "size-2.5"
  };
  
  return (
    <div
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
