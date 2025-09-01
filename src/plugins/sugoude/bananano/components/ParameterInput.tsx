import React from 'react';
import { ToolParameter } from '../types/universal-tool';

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
  const renderInput = () => {
    switch (parameter.type) {
      case 'slider':
        return (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">{parameter.name}</span>
              <span className="font-medium text-gray-900">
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
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>{parameter.min}{parameter.unit}</span>
              <span>{parameter.max}{parameter.unit}</span>
            </div>
          </div>
        );

      case 'select':
        return (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {parameter.name}
            </label>
            <select
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {parameter.options?.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        );

      case 'input':
        return (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {parameter.name}
            </label>
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor={parameter.id} className="text-sm font-medium text-gray-700">
              {parameter.name}
            </label>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 border border-gray-200">
      {renderInput()}
    </div>
  );
};

