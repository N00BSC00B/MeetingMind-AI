import React from "react";

const Card = ({
  children,
  title,
  icon,
  className = "",
  hover = true,
  variant = "default",
  ...props
}) => {
  const variants = {
    default: "glass-panel",
    gradient:
      "glass-panel bg-gradient-to-br from-cyan-500/5 to-blue-500/5 border-cyan-500/10",
    success:
      "glass-panel bg-gradient-to-br from-green-500/5 to-emerald-500/5 border-green-500/10",
    warning:
      "glass-panel bg-gradient-to-br from-orange-500/5 to-red-500/5 border-orange-500/10",
  };

  const baseClasses = `${variants[variant]} relative overflow-hidden ${
    hover ? "cursor-pointer" : ""
  }`;
  const classes = `${baseClasses} ${className}`;

  return (
    <div className={classes} {...props}>
      {/* Animated Background Highlight */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

      {/* Header Section */}
      {(title || icon) && (
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            {icon && (
              <div className="mr-4 text-2xl transform group-hover:scale-110 transition-transform duration-300">
                {icon}
              </div>
            )}
            {title && (
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
                <div className="w-12 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"></div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 space-y-4">{children}</div>

      {/* Decorative Corner Element */}
      <div className="absolute bottom-0 right-0 w-16 h-16 opacity-5">
        <div className="w-full h-full bg-gradient-to-tl from-cyan-500 to-transparent rounded-tl-full"></div>
      </div>
    </div>
  );
};

export default Card;
