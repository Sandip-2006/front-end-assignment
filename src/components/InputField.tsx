import React, { useState } from "react";

type InputFieldProps = {
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: "outlined" | "filled" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  clearButton?: boolean;
  passwordToggle?: boolean;
};

const InputField: React.FC<InputFieldProps> = ({
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  variant = "outlined",
  size = "md",
  type = "text",
  value = "",
  onChange,
  clearButton = false,
  passwordToggle = false,
}) => {
  const [innerValue, setInnerValue] = useState(value);
  const [showPw, setShowPw] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInnerValue(e.target.value);
    onChange?.(e);
  };

  const handleClear = () => {
    setInnerValue("");
    onChange?.({ target: { value: "" } } as React.ChangeEvent<HTMLInputElement>);
  };

  const sizeClasses = {
    sm: "px-2 py-1 text-sm",
    md: "px-3 py-2 text-base",
    lg: "px-4 py-3 text-lg",
  };

  const variantClasses = {
    filled: "bg-gray-100 border border-transparent focus:border-blue-500",
    outlined: "border border-gray-300 focus:border-blue-500",
    ghost: "border-b border-gray-300 focus:border-blue-500 rounded-none",
  };

  return (
    <div className="flex flex-col space-y-1 w-full">
      {label && <label className="text-sm font-medium">{label}</label>}

      <div className="relative">
        <input
          type={passwordToggle ? (showPw ? "text" : "password") : type}
          value={innerValue}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            w-full rounded-md focus:outline-none
            ${sizeClasses[size]}
            ${variantClasses[variant]}
            ${invalid ? "border-red-500 text-red-600" : ""}
            ${disabled ? "bg-gray-200 cursor-not-allowed" : ""}
          `}
        />

        {clearButton && innerValue && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
          >
            ×
          </button>
        )}

        {passwordToggle && (
          <button
            type="button"
            onClick={() => setShowPw(!showPw)}
            className="absolute right-8 top-1/2 -translate-y-1/2 text-xs text-blue-500"
          >
            {showPw ? "Hide" : "Show"}
          </button>
        )}
      </div>

      {invalid ? (
        <span className="text-xs text-red-500">{errorMessage}</span>
      ) : (
        helperText && <span className="text-xs text-gray-500">{helperText}</span>
      )}
    </div>
  );
};

export default InputField;
