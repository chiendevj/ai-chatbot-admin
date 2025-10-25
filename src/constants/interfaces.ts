import type { TButton, TCheckboxVariant } from "./types";

export interface ICheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  variant?: TCheckboxVariant;
  checked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  label?: string;
  value?: string;
}

export interface IInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  labelOut?: string;
  labelIn?: string;
  error?: string;
  sizes?: "sm" | "md" | "lg" | "xs";
  bgColor?: "white" | "gray" | "blue" | "transparent";
  variant?: "pill" | "outline" | "none";
  isRequire?: boolean;
}

export interface ITextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  labelOut?: string;
  labelIn?: string;
  error?: string;
  sizes?: "sm" | "md" | "lg" | "xs";
  bgColor?: "white" | "gray" | "blue" | "transparent";
  rows?: number;
  variant?: "outline";
}

export interface ILinkCustomProps {
  href: string;
  icon?: React.ReactNode;
  label?: string;
  variant?: "sidebar" | "default";
}

export interface ISidebarItem {
  name: string;
  icon?: React.ReactNode;
  href: string;
  permission: string;
}

export interface IModalProps {
  title: string;
  description?: string;
  open: boolean;
  size?: "sm" | "md" | "lg" | "xl" | "5xl";
  onClose: () => void;
  children?: React.ReactNode;
  buttons?: TButton[];
  isLoading?: boolean;
}

export interface IModalContent {
  title: string;
  description?: string;
}

export interface IModal<T = any> {
  type: string;
  content?: IModalContent;
  data?: T;
  onConfirm?: (data?: T) => void;
  onCancel?: () => void;
}
