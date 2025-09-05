import React from 'react';
import { cn } from '../utils';
import { useGeminiImageTheme } from '../GeminiImageThemeProvider';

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
  const theme = useGeminiImageTheme();
  
  const baseClasses = 'inline-flex items-center rounded-full font-medium transition-all duration-200 focus:outline-none';
  
  const variantClasses = {
    default: `bg-gradient-to-r from-${theme.colors.primary} to-${theme.colors.accent} text-white border border-transparent hover:from-${theme.colors.primary} hover:to-${theme.colors.accent} shadow-sm`,
    secondary: `bg-gradient-to-r from-${theme.colors.secondary} to-${theme.colors.secondary} text-white border border-transparent hover:from-${theme.colors.secondary} hover:to-${theme.colors.secondary} shadow-sm`,
    outline: `${theme.colors.background.secondary} ${theme.colors.text.secondary} border-2 border-${theme.colors.border.secondary} hover:${theme.colors.background.tertiary} hover:border-${theme.colors.primary} shadow-sm`,
    destructive: `bg-gradient-to-r from-${theme.colors.status.error} to-${theme.colors.status.error} text-white border border-transparent hover:from-${theme.colors.status.error} hover:to-${theme.colors.status.error} shadow-sm`,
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
