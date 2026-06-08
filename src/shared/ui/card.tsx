/* eslint-disable @typescript-eslint/no-unused-vars */
import * as React from "react";

export type CardProps = React.HTMLAttributes<HTMLDivElement>;

export const Card = React.forwardRef<HTMLDivElement, CardProps>((props, ref) => {
  return null;
});
Card.displayName = "Card";

export const CardHeader = React.forwardRef<HTMLDivElement, CardProps>((props, ref) => {
  return null;
});
CardHeader.displayName = "CardHeader";

export const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>((props, ref) => {
  return null;
});
CardTitle.displayName = "CardTitle";

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>((props, ref) => {
  return null;
});
CardDescription.displayName = "CardDescription";

export const CardContent = React.forwardRef<HTMLDivElement, CardProps>((props, ref) => {
  return null;
});
CardContent.displayName = "CardContent";

export const CardFooter = React.forwardRef<HTMLDivElement, CardProps>((props, ref) => {
  return null;
});
CardFooter.displayName = "CardFooter";
