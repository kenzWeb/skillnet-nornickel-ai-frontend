/* eslint-disable @typescript-eslint/no-unused-vars */
import * as React from "react";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  return null;
});
Input.displayName = "Input";
