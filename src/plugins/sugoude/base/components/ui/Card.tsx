import React from 'react';
import { baseConfig } from '../../config/sugoude-base-config';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  padding?: 'sm' | 'md' | 'lg';
  shadow?: 'sm' | 'md' | 'lg' | 'none';
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  title,
  subtitle,
  padding = 'md',
  shadow = 'md',
  className = ''
}) => {
  const getPaddingClasses = () => {
    switch (padding) {
      case 'sm':
        return 'p-3';
      case 'lg':
        return 'p-6';
      default:
        return 'p-4';
    }
  };

  const getShadowClasses = () => {
    switch (shadow) {
      case 'sm':
        return 'shadow-sm';
      case 'lg':
        return 'shadow-lg';
      case 'none':
        return '';
      default:
        return 'shadow-md';
    }
  };

  const paddingClasses = getPaddingClasses();
  const shadowClasses = getShadowClasses();

  return (
    <div className={`bg-white rounded-lg border border-gray-200 ${shadowClasses} ${className}`}>
      {(title || subtitle) && (
        <div className="border-b border-gray-200 px-4 py-3">
          {title && (
            <h3 className="text-lg font-medium text-gray-900">{title}</h3>
          )}
          {subtitle && (
            <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
          )}
        </div>
      )}
      <div className={paddingClasses}>
        {children}
      </div>
    </div>
  );
};

export default Card;
