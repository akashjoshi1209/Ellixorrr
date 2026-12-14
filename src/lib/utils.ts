import clsx, { ClassValue } from "clsx";

/**
 * Utility for conditional class names
 * @param classNames - Array of class names or objects to merge
 */
export const cn = (...classNames: ClassValue[]) => {
  return clsx(...classNames);
};

export default cn;