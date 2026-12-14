import * as React from "react";
import clsx from "clsx";

interface CardDescriptionProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const CardDescription = React.forwardRef<HTMLDivElement, CardDescriptionProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          "text-sm text-muted-foreground",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

CardDescription.displayName = "CardDescription";
export default CardDescription;