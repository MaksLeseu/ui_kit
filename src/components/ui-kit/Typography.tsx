import React from 'react';
import { cn } from '../../lib/utils';

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  children?: React.ReactNode;
}

export function Heading({ as = 'h2', className, children, ...props }: HeadingProps) {
  const Component = as;
  
  const styles = {
    h1: 'text-4xl text-white',
    h2: 'text-3xl text-white',
    h3: 'text-2xl text-white',
    h4: 'text-xl text-white'
  };
  
  return (
    <Component className={cn(styles[as], className)} {...props}>
      {children}
    </Component>
  );
}

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: 'default' | 'muted' | 'label' | 'caption';
  children?: React.ReactNode;
}

export function Text({ variant = 'default', className, children, ...props }: TextProps) {
  const variants = {
    default: 'text-base text-white',
    muted: 'text-base text-gray-400',
    label: 'text-sm text-gray-400 uppercase tracking-wider',
    caption: 'text-xs text-gray-500'
  };
  
  return (
    <p className={cn(variants[variant], className)} {...props}>
      {children}
    </p>
  );
}

export interface CodeProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
}

export function Code({ className, children, ...props }: CodeProps) {
  return (
    <code 
      className={cn(
        "px-1.5 py-0.5 rounded bg-[rgba(255,255,255,0.05)] text-[#FFD700] text-sm font-mono transition-all duration-200 hover:bg-[rgba(255,255,255,0.08)] cursor-default",
        className
      )} 
      {...props}
    >
      {children}
    </code>
  );
}

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children?: React.ReactNode;
}

export function Link({ className, children, ...props }: LinkProps) {
  return (
    <a 
      className={cn(
        "text-[#FFD700] hover:text-[#FFD700]/80 transition-colors underline-offset-4 hover:underline cursor-pointer",
        className
      )} 
      {...props}
    >
      {children}
    </a>
  );
}
