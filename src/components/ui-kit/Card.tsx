import React from 'react';
import { cn } from '../../lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'bordered' | 'elevated';
  children?: React.ReactNode;
}

export function Card({ 
  variant = 'default', 
  className, 
  children, 
  ...props 
}: CardProps) {
  const baseStyles = "rounded-2xl relative overflow-hidden transition-all duration-300";
  
  const variants = {
    default: "bg-[#121212] border border-[rgba(255,255,255,0.05)] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)] hover:border-[rgba(255,255,255,0.1)] hover:shadow-[0px_6px_24px_0px_rgba(0,0,0,0.3)]",
    glass: "bg-[rgba(18,18,18,0.5)] backdrop-blur-md border border-[rgba(255,255,255,0.1)] hover:bg-[rgba(18,18,18,0.6)] hover:border-[rgba(255,255,255,0.15)]",
    bordered: "bg-transparent border-2 border-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.02)]",
    elevated: "bg-[#121212] border border-[rgba(255,255,255,0.05)] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.4)] hover:shadow-[0px_12px_36px_0px_rgba(0,0,0,0.5)] hover:translate-y-[-2px]"
  };
  
  return (
    <div
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </div>
  );
}

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function CardHeader({ className, children, ...props }: CardHeaderProps) {
  return (
    <div className={cn("p-6 pb-4", className)} {...props}>
      {children}
    </div>
  );
}

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function CardContent({ className, children, ...props }: CardContentProps) {
  return (
    <div className={cn("p-6 pt-0", className)} {...props}>
      {children}
    </div>
  );
}

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function CardFooter({ className, children, ...props }: CardFooterProps) {
  return (
    <div className={cn("p-6 pt-4", className)} {...props}>
      {children}
    </div>
  );
}
