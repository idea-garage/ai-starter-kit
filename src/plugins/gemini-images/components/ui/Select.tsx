import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../utils';
import { SelectProps } from '../types';

export const Select: React.FC<SelectProps> = ({
  value,
  onChange,
  options,
  placeholder = '選択してください',
  disabled = false,
  error = false,
  className,
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const selectRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(option => option.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter(option =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (optionValue: string) => {
    onChange?.(optionValue);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div className="relative" ref={selectRef}>
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={cn(
          'block w-full rounded-xl border-2 border-gray-200/50 px-4 py-3 text-left text-gray-900',
          'bg-white/80 backdrop-blur-sm transition-all duration-300',
          'focus:outline-none focus:border-blue-500',
          'hover:border-gray-300/70 hover:bg-white/90',
          'disabled:bg-gray-50/80 disabled:text-gray-500 disabled:cursor-not-allowed',
          error && 'border-red-300 focus:border-red-500',
          className
        )}
        {...props}
      >
        <span className={selectedOption ? 'text-gray-900' : 'text-gray-500'}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        
        {/* 矢印アイコン */}
        <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 transition-transform duration-200">
          <svg
            className={cn('w-5 h-5', isOpen && 'rotate-180')}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>

      {/* ドロップダウンメニュー */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-white/95 backdrop-blur-lg border border-gray-200/50 rounded-xl shadow-xl overflow-hidden">
          {/* 検索入力 */}
          <div className="p-3 border-b border-gray-200/50">
            <input
              type="text"
              placeholder="検索..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200/50 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
          
          {/* オプションリスト */}
          <div className="max-h-60 overflow-y-auto">
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-3 text-sm text-gray-500">
                該当するオプションがありません
              </div>
            ) : (
              filteredOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleSelect(option.value)}
                  className={cn(
                    'w-full px-4 py-3 text-left text-sm transition-colors duration-150',
                    'hover:bg-blue-50/80 focus:bg-blue-50/80 focus:outline-none',
                    option.value === value && 'bg-blue-100/80 text-blue-900 font-medium'
                  )}
                >
                  {option.label}
                </button>
              ))
            )}
          </div>
        </div>
      )}
      
      {/* グロー効果 */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl opacity-0 focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
};
