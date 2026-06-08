/* eslint-disable @typescript-eslint/no-unused-vars */
import * as React from "react";

export interface DialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}

export const Dialog: React.FC<DialogProps> = (props) => {
  return null;
};

export const DialogTrigger: React.FC<{ children: React.ReactNode }> = (props) => {
  return null;
};

export const DialogContent: React.FC<{ children: React.ReactNode }> = (props) => {
  return null;
};

export const DialogHeader: React.FC<{ children: React.ReactNode }> = (props) => {
  return null;
};

export const DialogTitle: React.FC<{ children: React.ReactNode }> = (props) => {
  return null;
};

export const DialogDescription: React.FC<{ children: React.ReactNode }> = (props) => {
  return null;
};
