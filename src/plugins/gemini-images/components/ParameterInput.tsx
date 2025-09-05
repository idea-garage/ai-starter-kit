import React from 'react';
import { ToolParameter } from '../types/universal-tool';
import { useGeminiImageTheme } from './GeminiImageThemeProvider';

interface ParameterInputProps {
  parameter: ToolParameter;
  value: any;
  onChange: (value: any) => void;
}

export const ParameterInput: React.FC<ParameterInputProps> = ({
  parameter,
  value,
  onChange
}) => {
  const theme = useGeminiImageTheme();

  const renderInput = () => {
    switch (parameter.type) {
      case 'slider':
        return (
          <div className={`${theme.layout.spacing.sm}`}>
            <div className="flex justify-between text-sm">
              <span className={`${theme.colors.text.muted}`}>{parameter.name}</span>
              <span className={`${theme.typography.fontWeight.medium} ${theme.colors.text.primary}`}>
                {value}{parameter.unit}
              </span>
            </div>
            <input
              type="range"
              min={parameter.min}
              max={parameter.max}
              step={parameter.step}
              value={value}
              onChange={(e) => onChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-600 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>{parameter.min}{parameter.unit}</span>
              <span>{parameter.max}{parameter.unit}</span>
            </div>
          </div>
        );

      case 'select':
        return (
          <div className={`${theme.layout.spacing.sm}`}>
            <label className={`block ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} ${theme.colors.text.secondary}`}>
              {parameter.name}
            </label>
            <select
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              {parameter.options?.map((option) => (
                <option key={option} value={option} className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
                  {option}
                </option>
              ))}
            </select>
          </div>
        );

      case 'input':
        return (
          <div className={`${theme.layout.spacing.sm}`}>
            <label className={`block ${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} ${theme.colors.text.secondary}`}>
              {parameter.name}
            </label>
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              placeholder={`${parameter.name}を入力`}
            />
          </div>
        );

      case 'checkbox':
        return (
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id={parameter.id}
              checked={value}
              onChange={(e) => onChange(e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-800"
            />
            <label htmlFor={parameter.id} className={`${theme.typography.fontSize.sm} ${theme.typography.fontWeight.medium} ${theme.colors.text.secondary}`}>
              {parameter.name}
            </label>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`${theme.components.card.base} ${theme.layout.padding.component} w-full`}>
      {renderInput()}
    </div>
  );
};

