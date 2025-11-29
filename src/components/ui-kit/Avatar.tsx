import React from 'react';
import { cn } from '../../lib/utils';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'away' | 'busy';
  fallback?: string;
}

export function Avatar({ 
  src, 
  alt = 'Avatar', 
  size = 'md',
  status,
  fallback,
  className,
  ...props 
}: AvatarProps) {
  const sizes = {
    sm: 'size-8',
    md: 'size-10',
    lg: 'size-12',
    xl: 'size-16'
  };
  
  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-500',
    away: 'bg-yellow-500',
    busy: 'bg-red-500'
  };
  
  const statusSizes = {
    sm: 'size-2',
    md: 'size-2.5',
    lg: 'size-3',
    xl: 'size-4'
  };
  
  return (
    <div className={cn("relative inline-flex", className)} {...props}>
      <div className={cn(
        "rounded-full overflow-hidden bg-[#121212] border border-[rgba(255,255,255,0.1)] transition-all duration-200 hover:border-[rgba(255,255,255,0.2)] hover:scale-105 cursor-pointer",
        sizes[size]
      )}>
        {src ? (
          <img 
            src={src} 
            alt={alt} 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#FFD700]/20 to-[#FFD700]/5 text-[#FFD700]">
            {fallback || alt.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
      
      {status && (
        <div className={cn(
          "absolute bottom-0 right-0 rounded-full border-2 border-[#050505]",
          statusColors[status],
          statusSizes[size]
        )} />
      )}
    </div>
  );
}

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactElement<AvatarProps>[];
}

export function AvatarGroup({ 
  max = 3,
  size = 'md',
  children,
  className,
  ...props 
}: AvatarGroupProps) {
  const displayAvatars = children.slice(0, max);
  const remainingCount = children.length - max;
  
  const overlaps = {
    sm: '-space-x-2',
    md: '-space-x-3',
    lg: '-space-x-4'
  };
  
  return (
    <div className={cn("flex items-center", overlaps[size], className)} {...props}>
      {displayAvatars.map((child, index) => (
        <div key={index} className="relative ring-2 ring-[#050505] rounded-full transition-transform duration-200 hover:z-10 hover:scale-110">
          {React.cloneElement(child, { size })}
        </div>
      ))}
      
      {remainingCount > 0 && (
        <div className={cn(
          "relative rounded-full bg-[#121212] border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-gray-400 text-xs ring-2 ring-[#050505] transition-all duration-200 hover:border-[rgba(255,255,255,0.2)] hover:scale-110 hover:z-10 cursor-pointer",
          size === 'sm' && 'size-8',
          size === 'md' && 'size-10',
          size === 'lg' && 'size-12'
        )}>
          +{remainingCount}
        </div>
      )}
    </div>
  );
}
