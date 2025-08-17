import React from "react";

const Button = ({
  children,
  onClick,
  disabled = false,
  loading = false,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-bold transition-all duration-500 rounded-2xl focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-offset-transparent relative overflow-hidden group";

  const variants = {
    primary: "glow-button focus:ring-purple-500/25",
    secondary: `
      bg-gradient-to-r from-white/10 to-white/5 
      border-2 border-white/20 text-white 
      hover:from-white/20 hover:to-white/10 
      hover:border-white/30 hover:scale-105 
      focus:ring-white/25
      backdrop-blur-sm
    `,
    outline: `
      border-2 border-gradient-to-r from-purple-500/50 to-pink-500/50 
      text-white bg-transparent 
      hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10 
      hover:scale-105
      focus:ring-purple-500/25
    `,
    ghost: `
      text-white bg-transparent 
      hover:bg-gradient-to-r hover:from-white/10 hover:to-white/5 
      hover:scale-105
      focus:ring-white/25
    `,
    danger: `
      bg-gradient-to-r from-red-500 to-pink-500 text-white
      hover:from-red-600 hover:to-pink-600 hover:scale-105
      focus:ring-red-500/25
      shadow-lg shadow-red-500/25
    `,
    success: `
      bg-gradient-to-r from-green-500 to-emerald-500 text-white
      hover:from-green-600 hover:to-emerald-600 hover:scale-105
      focus:ring-green-500/25
      shadow-lg shadow-green-500/25
    `,
  };

  const sizes = {
    xs: "px-3 py-1.5 text-xs",
    sm: "px-4 py-2.5 text-sm",
    md: "px-6 py-3.5 text-base",
    lg: "px-8 py-4.5 text-lg",
    xl: "px-10 py-6 text-xl",
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  return (
    <button
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {/* Shine Effect */}
      {!disabled && !loading && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      )}

      {/* Content */}
      <div className="relative z-10 flex items-center">
        {loading ? (
          <>
            <div className="modern-spinner mr-3"></div>
            <span>Loading...</span>
          </>
        ) : (
          children
        )}
      </div>

      {/* Ripple Effect */}
      {!disabled && !loading && (
        <div className="absolute inset-0 opacity-0 group-active:opacity-100 transition-opacity duration-200">
          <div className="absolute top-1/2 left-1/2 w-0 h-0 group-active:w-full group-active:h-full bg-white/20 rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300"></div>
        </div>
      )}
    </button>
  );
};

export default Button;
