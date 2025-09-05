import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { inputBaseStyles, inputVariantStyles, inputSizeStyles, inputStateStyles } from "@/design-system/tokens/input-styles";

/**
 * Inputコンポーネントのバリエーション定義
 * デザインシステムに基づいた統一されたインプットスタイル
 */
const inputVariants = cva(
  // ベーススタイル（定数から取得）
  inputBaseStyles,
  {
    variants: {
      variant: inputVariantStyles,
      size: inputSizeStyles,
      error: {
        true: inputStateStyles.error,
        false: inputStateStyles.normal,
      },
      success: {
        true: inputStateStyles.success,
        false: inputStateStyles.normal,
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      error: false,
      success: false,
    },
  }
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  label?: string;
  helperText?: string;
  errorMessage?: string;
}

/**
 * Inputコンポーネント
 * デザインシステムに基づいた統一されたインプットコンポーネント
 */
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ 
    className, 
    variant, 
    size, 
    error = false,
    success = false,
    leftIcon,
    rightIcon,
    label,
    helperText,
    errorMessage,
    id,
    ...props 
  }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const hasError = error || !!errorMessage;
    const hasSuccess = success && !hasError;

    return (
      <div className="w-full">
        {label && (
          <label 
            htmlFor={inputId}
            className="block text-sm font-medium text-foreground mb-2"
          >
            {label}
          </label>
        )}
        
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
              {leftIcon}
            </div>
          )}
          
          <input
            id={inputId}
            className={cn(
              inputVariants({ 
                variant, 
                size, 
                error: hasError, 
                success: hasSuccess, 
                className 
              }),
              leftIcon && "pl-10",
              rightIcon && "pr-10"
            )}
            ref={ref}
            {...props}
          />
          
          {rightIcon && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
              {rightIcon}
            </div>
          )}
        </div>
        
        {(helperText || errorMessage) && (
          <p className={cn(
            "mt-2 text-xs",
            hasError ? "text-semantic-error-500" : "text-muted-foreground"
          )}>
            {errorMessage || helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input, inputVariants };
