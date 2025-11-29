import React from 'react';
import { cn } from '../../lib/utils';

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string;
  trend?: {
    value: string;
    direction: 'up' | 'down' | 'neutral';
    label?: string;
  };
  icon?: React.ReactNode;
  glowColor?: 'gold' | 'blue' | 'purple' | 'green' | 'red';
}

export function StatCard({ 
  label,
  value,
  trend,
  icon,
  glowColor = 'gold',
  className,
  ...props 
}: StatCardProps) {
  const glowColors = {
    gold: 'bg-[rgba(255,215,0,0.05)]',
    blue: 'bg-[rgba(59,130,246,0.05)]',
    purple: 'bg-[rgba(168,85,247,0.05)]',
    green: 'bg-[rgba(74,222,128,0.05)]',
    red: 'bg-[rgba(248,113,113,0.05)]'
  };
  
  const iconBgColors = {
    gold: 'bg-[rgba(255,255,255,0.05)] text-[#FFD700]',
    blue: 'bg-[rgba(255,255,255,0.05)] text-blue-400',
    purple: 'bg-[rgba(255,255,255,0.05)] text-purple-400',
    green: 'bg-[rgba(255,255,255,0.05)] text-green-400',
    red: 'bg-[rgba(255,255,255,0.05)] text-red-400'
  };
  
  const trendColors = {
    up: 'bg-[rgba(74,222,128,0.1)] text-green-400',
    down: 'bg-[rgba(248,113,113,0.1)] text-red-400',
    neutral: 'bg-[rgba(255,255,255,0.05)] text-gray-400'
  };
  
  return (
    <div
      className={cn(
        "relative h-32 rounded-2xl border border-[rgba(255,255,255,0.05)] shadow-[0px_4px_20px_0px_rgba(0,0,0,0.2)] overflow-hidden transition-all duration-300 hover:border-[rgba(255,255,255,0.1)] hover:shadow-[0px_6px_24px_0px_rgba(0,0,0,0.3)] hover:translate-y-[-2px] cursor-pointer",
        className
      )}
      {...props}
    >
      {/* Glow effect */}
      <div className={cn(
        "absolute -right-8 -top-8 size-24 rounded-full blur-md",
        glowColors[glowColor]
      )} />
      
      <div className="relative h-full p-5 flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-gray-400 uppercase tracking-wider">
              {label}
            </span>
            <span className="text-2xl text-white">
              {value}
            </span>
          </div>
          
          {icon && (
            <div className={cn(
              "flex items-center justify-center size-8 rounded-lg",
              iconBgColors[glowColor]
            )}>
              {icon}
            </div>
          )}
        </div>
        
        {/* Trend */}
        {trend && (
          <div className="flex items-center gap-2">
            <span className={cn(
              "inline-flex items-center px-2 py-1 rounded-md text-xs",
              trendColors[trend.direction]
            )}>
              {trend.value}
            </span>
            {trend.label && (
              <span className="text-xs text-gray-500">{trend.label}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
