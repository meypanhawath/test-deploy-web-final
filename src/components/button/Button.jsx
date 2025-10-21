import React from 'react';

function Btn({
  children,
  padding = "px-10 py-3",
  rounded = "rounded-xl",
  bgColor = "bg-primary dark:bg-primary/90",
  hoverBgColor = "hover:bg-hover-primary dark:hover:bg-primary/80",
  textColor = "text-white dark:text-gray-100", // Ensure proper contrast
  borderColor = "border-primary dark:border-primary/80",
  shadow = "shadow-lg dark:shadow-gray-900/50",
  transition = "transition-all duration-200",
  hover = "hover:scale-105",
  onClick,
  animation = "",
  delay = "",
  duration = "duration-500",
  disabled = false,
  type = "button",
  className = ""
}) {
  const disabledStyles = disabled 
    ? "opacity-50 cursor-not-allowed dark:opacity-60" 
    : "cursor-pointer";
  
  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      className={`
        ${padding} ${rounded} ${bgColor} ${hoverBgColor} 
        ${textColor} ${borderColor} ${shadow} ${transition} ${hover}
        ${disabledStyles} ${animation} ${delay} ${duration} 
        font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 
        focus:ring-primary/50 dark:focus:ring-primary/70 
        dark:focus:ring-offset-gray-900
        border border-transparent
        ${className}
      `.trim().replace(/\s+/g, ' ')}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export function PrimaryBtn(props) {
  return (
    <Btn 
      {...props} 
      bgColor="bg-primary dark:bg-primary/90"
      hoverBgColor="hover:bg-hover-primary dark:hover:bg-primary/80"
      textColor="text-white dark:text-gray-100" // Ensure proper contrast
      borderColor="border-primary dark:border-primary/80"
      shadow="shadow-lg dark:shadow-primary/20"
      className={`
        hover:shadow-xl dark:hover:shadow-primary/30
        ${props.className || ''}
      `}
    />
  );
}

export function SecondaryBtn(props) {
  return (
    <Btn 
      {...props} 
      bgColor="bg-[#D0A236] dark:bg-amber-600/90"
      hoverBgColor="hover:bg-transparent dark:hover:bg-transparent"
      textColor="text-black dark:text-amber-100" // Black in light mode, gold in dark mode
      borderColor="border-2 border-[#D0A236] dark:border-amber-500/80"
      className={`
        hover:text-[#D0A236] dark:hover:text-amber-400
        hover:border-[#D0A236] dark:hover:border-amber-400
        hover:bg-transparent dark:hover:bg-transparent
        ${props.className || ''}
      `}
    />
  );
}

export function DangerBtn(props) {
  return (
    <Btn 
      {...props} 
      bgColor="bg-red-600 dark:bg-red-700/90"
      hoverBgColor="hover:bg-red-700 dark:hover:bg-red-600"
      textColor="text-black dark:text-red-100" // Ensure proper contrast
      borderColor="border-red-600 dark:border-red-600/80"
      shadow="shadow-lg dark:shadow-red-900/30"
      className={`
        focus:ring-red-500/50 dark:focus:ring-red-400/70
        ${props.className || ''}
      `}
    />
  );
}

// Additional specialized button variants with dark mode support
export function OutlineBtn(props) {
  return (
    <Btn 
      {...props} 
      bgColor="bg-transparent dark:bg-transparent"
      hoverBgColor="hover:bg-gray-100 dark:hover:bg-gray-800"
      textColor="text-gray-700 dark:text-gray-300" // Ensure proper contrast
      borderColor="border-2 border-gray-300 dark:border-gray-600"
      className={`
        hover:border-gray-400 dark:hover:border-gray-500
        ${props.className || ''}
      `}
    />
  );
}

export function SuccessBtn(props) {
  return (
    <Btn 
      {...props} 
      bgColor="bg-green-600 dark:bg-green-700/90"
      hoverBgColor="hover:bg-green-700 dark:hover:bg-green-600"
      textColor="text-white dark:text-green-100" // Ensure proper contrast
      borderColor="border-green-600 dark:border-green-600/80"
      shadow="shadow-lg dark:shadow-green-900/30"
      className={`
        focus:ring-green-500/50 dark:focus:ring-green-400/70
        ${props.className || ''}
      `}
    />
  );
}

export function GhostBtn(props) {
  return (
    <Btn 
      {...props} 
      bgColor="bg-transparent dark:bg-transparent"
      hoverBgColor="hover:bg-gray-100 dark:hover:bg-gray-800"
      textColor="text-gray-600 dark:text-gray-400" // Ensure proper contrast
      borderColor="border border-transparent"
      shadow="shadow-none"
      className={`
        hover:text-gray-800 dark:hover:text-gray-200
        ${props.className || ''}
      `}
    />
  );
}

export default Btn;