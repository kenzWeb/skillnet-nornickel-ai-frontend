/* eslint-disable @typescript-eslint/no-unused-vars */
import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
  // Component signature stub - layout and JSX implementation deferred
  return null;
});
Button.displayName = "Button";
