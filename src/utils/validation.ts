import DOMPurify from "dompurify";

export type InputType =
  | "text"
  | "email"
  | "password"
  | "search"
  | "description"
  | "filename"
  | "fullname";

export const validateValue = (
  value: string,
  type: InputType,
  options?: {
    minLength?: number;
    maxLength?: number;
    required?: boolean;
  },
): string | null => {
  const trimmed = value.trim();

  if (options?.required && trimmed === "") {
    return "This field is required";
  }

  if (trimmed === "") return null;

  if (options?.maxLength && trimmed.length > options.maxLength) {
    return `Maximum ${options.maxLength} characters allowed`;
  }
  if (options?.minLength && trimmed.length < options.minLength) {
    return `Minimum ${options.minLength} characters required`;
  }

  const clean = DOMPurify.sanitize(trimmed, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
  });
  if (clean !== trimmed) {
    return `${type} contains invalid characters`;
  }

  const baseAllowedPattern = /^[\p{L}\p{N}\s\-\.-_@]+$/u;

  switch (type) {
    case "email": {
      const emailRegex = /^\S+@\S+\.\S+$/;
      if (!emailRegex.test(trimmed)) return `${type} is invalid`;
      break;
    }
    case "password": {
      if (trimmed.length < 6) return `${type} must be at least 6 characters`;
      break;
    }
    case "search": {
      if (!baseAllowedPattern.test(trimmed)) {
        return `${type} contains invalid characters`;
      }
      break;
    }
    case "text":
    default: {
      if (!baseAllowedPattern.test(trimmed)) {
        return `${type} contains invalid characters`;
      }
      break;
    }
    case "description": {
      const descriptionPattern =
        /^[\p{L}\p{N}\s\-_=|{}:.,'"!?`~>\(\)\[\]@#\$%\^&\*\+\/\\\r\n]*$/u;
      if (!descriptionPattern.test(trimmed)) {
        return `${type} contains invalid characters`;
      }
      break;
    }
    case "filename": {
      const filenamePattern = /^[\p{L}\p{N}\s\-\._]+$/u;
      if (!filenamePattern.test(trimmed)) {
        return `${type} contains invalid characters`;
      }
      break;
    }
    case "fullname": {
      const fullnamePattern = /^[\p{L}\s]+$/u;
      if (!fullnamePattern.test(trimmed)) {
        return `${type} contains invalid characters`;
      }
      break;
    }
  }
  return null;
};
