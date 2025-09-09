import React from "react";

interface NoCodeInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  heading?: string;
  error?: string;
  name: string;
}

const InputFieldComp = React.forwardRef<HTMLInputElement, NoCodeInputProps>(
  ({ heading, error, type = "text", name, ...rest }, ref) => {
    return (
      <div className="flex flex-col w-full">
        <div className="flex justify-between items-center mb-1">
          {heading && (
            <label
              className={`font-medium `}
            >
              {heading}
            </label>
          )}
        </div>

        <input
          type={type}
          name={name}
          ref={ref}
          className="w-full border border-gray-300 rounded px-2 py-1 focus:border-orange-500 outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
          {...rest}
        />

        {error && <span className="text-red-500 text-sm mt-1">{error}</span>}
      </div>
    );
  }
);

export default InputFieldComp;
