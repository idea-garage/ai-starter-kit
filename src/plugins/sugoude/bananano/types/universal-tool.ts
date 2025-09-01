export type ToolCategory = 'text' | 'image' | 'management' | 'ecommerce' | 'realestate' | 'food' | 'marketing' | 'design' | 'general';

export interface UniversalTool {
  id: string;
  name: string;
  category: ToolCategory;
  description: string;
  icon: string;
  promptTemplate: string;
  tags?: string[];
  parameters: ToolParameter[];
  examples: ToolExample[];
}

export interface ToolParameter {
  id: string;
  name: string;
  type: 'slider' | 'select' | 'input' | 'checkbox';
  defaultValue: any;
  options?: string[];
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
}

export interface ToolExample {
  id: string;
  title: string;
  description: string;
  inputImage?: string;
  outputImage: string;
  prompt: string;
  parameters: Record<string, any>;
}

export interface GenerationRequest {
  toolId: string;
  inputImage?: string;
  prompt: string;
  parameters: Record<string, any>;
}

export interface GenerationResult {
  id: string;
  toolId: string;
  inputImage?: string;
  outputImage: string;
  prompt: string;
  parameters: Record<string, any>;
  timestamp: Date;
  isFavorite: boolean;
}

export interface ToolTab {
  id: 'input' | 'output' | 'history';
  label: string;
  icon: string;
}

