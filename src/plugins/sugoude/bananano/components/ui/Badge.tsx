import React from 'react';
import { cn } from '../utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'secondary' | 'outline' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className,
  onClick,
}) => {
  const baseClasses = 'inline-flex items-center rounded-full font-medium transition-all duration-200 focus:outline-none';
  
  const variantClasses = {
    default: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white border border-transparent hover:from-blue-600 hover:to-purple-700 shadow-sm',
    secondary: 'bg-gradient-to-r from-gray-500 to-gray-600 text-white border border-transparent hover:from-gray-600 hover:to-gray-700 shadow-sm',
    outline: 'bg-white/90 backdrop-blur-sm text-gray-700 border-2 border-gray-300/50 hover:bg-white hover:border-blue-500 shadow-sm',
    destructive: 'bg-gradient-to-r from-red-500 to-pink-600 text-white border border-transparent hover:from-red-600 hover:to-pink-700 shadow-sm',
  };
  
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  const Component = onClick ? 'button' : 'span';

  return (
    <Component
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      onClick={onClick}
    >
      {children}
    </Component>
  );
};
