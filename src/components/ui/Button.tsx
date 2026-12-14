import * as React from "react";
import clsx from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, children, ...props }, ref) => {
    const baseClasses = "rounded-md font-medium transition-colors duration-200 ease-in-out";
    const variants = {
      primary: "bg-crimson text-bone hover:bg-crimson/90",
      secondary: "bg-bone text-charcoal hover:bg-crimson/50",
      outline: "border border-crimson/50 text-crimson hover:bg-crimson/10",
      ghost: "bg-transparent border border-crimson/50 text-crimson hover:bg-crimson/50",
    };
    const sizes = {
      sm: "px-3 py-1 text-sm",
      md: "px-4 py-2 text-base",
      lg: "px-6 py-3 text-lg",
    };

    const computedClassName = clsx(
      baseClasses,
      variants[variant],
      sizes[size],
      className
    );

    return (
      <button
        ref={ref}
        className={computedClassName}
        {...props}
        aria-disabled={props.disabled}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;