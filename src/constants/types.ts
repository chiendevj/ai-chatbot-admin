import type { Socket } from "socket.io-client";

export type TButton = {
  label?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: "circle" | "pill" | "default" | "outline" | "icon";
  icon?: React.ReactNode;
  disabled?: boolean;
  color?: "green" | "red" | "blue" | "yellow" | "gray" | "black";
  size?: "sm" | "md" | "lg";
};

export type TDropdown = {
  label?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  variant?: "default";
  disabled?: boolean;
  dropdownButtonSize?: "sm" | "md" | "lg";
  checkboxSize?: "sm" | "md" | "lg";
  color?: "white";
  rounded?: "sm" | "md" | "lg" | "full";
  dropdownOpen: boolean;
  setDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onCheckboxChange: (statusValue: string, checked: boolean) => void;
  checkboxItems?: TCheckboxItem[];
  selectedValues: string[];
};

export type TCheckboxItem = {
  label: string;
  value: string;
};

export type TDocItem = {
  id: number;
  title: string;
  size: number;
  chunks: number;
  status: string;
  updated: string;
};

export type TCheckboxVariant = "default" | "success" | "danger";

export type TAction = {
  label: string;
  onClick?: () => void;
};

export type TCard = {
  title?: string;
  actions?: TAction[];
  children: React.ReactNode;
  className?: string;
};

export type TStatusBadge = {
  status: "Indexed" | "Uploading" | "Error" | string;
  className?: string;
};

export type TTagPage = {
  title: string;
};

export type TPaginationProps = {
  page: number;
  size: number;
  total: number;
  onPageChange: (page: number) => void;
};
export type TPostProps = {
  postId: string;
  socket: Socket;
  author: string;
  content: string;
  isLast: boolean;
  createdAt: string;
  deletedAt?: string;
  isLastRead?: boolean;
};
