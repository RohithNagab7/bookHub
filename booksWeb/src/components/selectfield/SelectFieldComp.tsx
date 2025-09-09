import React from "react";

interface NoCodeSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  heading?: string;
  error?: string;
 
  item?: { key: string; val: string }[];
}

const SelectFieldComp = React.forwardRef<HTMLSelectElement, NoCodeSelectProps>(
  (
    { heading, item = [], error, ...rest },
    ref
  ) => {
    return (
      <div className="flex flex-col w-full">
  
        <div className="flex justify-between items-center mb-1">
          {heading && (
            <label className="font-medium">
              {heading} 
            </label>
          )}
        </div>

        {/* Select Input */}
        <select
          ref={ref}
          className="w-full border border-gray-300 rounded px-2 py-1 outline-none 
                     focus:border-orange-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          {...rest}
        >
          <option value="">Select</option>
          {item.map((option, index) => (
            <option key={index} value={option.key}>
              {option.val}
            </option>
          ))}
        </select>

        {error && <span className="text-red-500 text-sm mt-1">{error}</span>}
      </div>
    );
  }
);

export default SelectFieldComp;
