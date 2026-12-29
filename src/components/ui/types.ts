import type React from "react";

/**
 * Shape shared by lucide-react and react-icons components.
 * Using React.ElementType for these collapses the prop type to `never`,
 * so components that render a passed-in icon should accept this instead.
 */
export type IconComponent = React.ComponentType<{
  size?: number | string;
  className?: string;
  fill?: string;
  strokeWidth?: number;
}>;
