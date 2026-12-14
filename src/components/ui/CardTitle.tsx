import * as React from "react";
import clsx from "clsx";

interface CardTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const CardTitle = React.forwardRef<HTMLDivElement, CardTitleProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          "text-2xl font-semibold tracking-tight",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardTitle.displayName = "CardTitle";
export default CardTitle;