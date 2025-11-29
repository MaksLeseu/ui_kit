import React from 'react';
import { cn } from '../../lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'glass' | 'bordered';
  error?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ variant = 'default', error, leftIcon, rightIcon, className, ...props }, ref) => {
    const baseStyles = "w-full rounded-2xl transition-all duration-200 outline-none focus:ring-2 focus:ring-[#FFD700]/50";
    
    const variants = {
      default: "bg-[rgba(18,18,18,0.5)] border border-[rgba(255,255,255,0.1)] text-white placeholder:text-gray-500 px-4 py-3 hover:border-[rgba(255,255,255,0.15)] hover:bg-[rgba(18,18,18,0.6)]",
      glass: "bg-[rgba(18,18,18,0.3)] backdrop-blur-md border border-[rgba(255,255,255,0.1)] text-white placeholder:text-gray-500 px-4 py-3 hover:border-[rgba(255,255,255,0.15)] hover:bg-[rgba(18,18,18,0.4)]",
      bordered: "bg-transparent border-2 border-[rgba(255,255,255,0.2)] text-white placeholder:text-gray-400 px-4 py-3 hover:border-[rgba(255,255,255,0.3)] hover:bg-[rgba(255,255,255,0.02)]"
    };
    
    const errorStyles = error ? "border-red-500 focus:ring-red-500/50" : "";
    
    if (leftIcon || rightIcon) {
      return (
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            className={cn(
              baseStyles, 
              variants[variant], 
              errorStyles,
              leftIcon && "pl-12",
              rightIcon && "pr-12",
              className
            )}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
              {rightIcon}
            </div>
          )}
        </div>
      );
    }
    
    return (
      <input
        ref={ref}
        className={cn(baseStyles, variants[variant], errorStyles, className)}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  variant?: 'default' | 'glass' | 'bordered';
  error?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ variant = 'default', error, className, ...props }, ref) => {
    const baseStyles = "w-full rounded-2xl transition-all duration-200 outline-none focus:ring-2 focus:ring-[#FFD700]/50 resize-none";
    
    const variants = {
      default: "bg-[rgba(18,18,18,0.5)] border border-[rgba(255,255,255,0.1)] text-white placeholder:text-gray-500 px-4 py-3 hover:border-[rgba(255,255,255,0.15)] hover:bg-[rgba(18,18,18,0.6)]",
      glass: "bg-[rgba(18,18,18,0.3)] backdrop-blur-md border border-[rgba(255,255,255,0.1)] text-white placeholder:text-gray-500 px-4 py-3 hover:border-[rgba(255,255,255,0.15)] hover:bg-[rgba(18,18,18,0.4)]",
      bordered: "bg-transparent border-2 border-[rgba(255,255,255,0.2)] text-white placeholder:text-gray-400 px-4 py-3 hover:border-[rgba(255,255,255,0.3)] hover:bg-[rgba(255,255,255,0.02)]"
    };
    
    const errorStyles = error ? "border-red-500 focus:ring-red-500/50" : "";
    
    return (
      <textarea
        ref={ref}
        className={cn(baseStyles, variants[variant], errorStyles, className)}
        {...props}
      />
    );
  }
);

Textarea.displayName = 'Textarea';
