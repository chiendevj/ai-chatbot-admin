const API_URL = `${import.meta.env.VITE_API_URL}/api`;

const API_END_POINTS = {
  AUTH: {
    LOGIN: `/auth/login`,
    FORGOT_PASSWORD: `/auth/forgot-password`,
    RESET_PASSWORD: `/auth/reset-password`,
    ME: `/auth/me`,
  },
  DOCUMENT: {
    GET_ALL: `/documents`,
    GET_QUANTITY: `/documents/quantity-latest`,
    CREATE: `/documents`,
    DETAIL: (id: string) => `/documents/${id}`,
    UPDATED: (id: string) => `/documents/${id}`,
    DELETED: (id: string) => `/documents/${id}`,
  },
  DOCUMENT_CHUNK: {
    GET_CHUNKS: (document_id: string) =>
      `/document-chunks/${document_id}/chunks`,
    DETAIL: (chunk_id: string) => `/document-chunks/${chunk_id}`,
  },
  MESSAGES: {
    ANALYSIS: `/messages/analysis`,
  },
  GEMINI: {
    EMBEDDING: `/gemini/generate-embedding`,
    RESPONSE: `/gemini/generate-response`,
    SUMMARY: `/gemini/generate-summary`,
  },
  OPEN_AI: {
    GENERATE: `/openai/generate`,
  },
  USER: {
    GET: "/users/list",
    DETAIL: (id: string) => `/users/${id}`,
    CREATE: `/users/create`,
    UPDATE: `/users/update`,
    DELETE: (id: string) => `/users/${id}`,
  },
  ROLE: {
    GET: "/roles",
    GET_NO_PAGINATION: "/roles/no-pagination",
    GET_COUNT: "/roles/users-count",
    DETAIL: (id: string) => `/roles/${id}`,
    CREATE: `/roles`,
    UPDATE: (id: string) => `/roles/${id}`,
    DELETE: (id: string) => `/roles/${id}`,
  },
  PERMISSION: {
    GET: "/permissions",
    BY_ROLE: (role_id: string) => `/permissions/by-role/${role_id}`,
  },
  FILE: {
    GET: `/files`,
    UPLOAD: `/files`,
    RENAME: (filePath: string) => `/files/${filePath}`,
    DELETE: (filePath: string) => `/files/${filePath}`,
    GET_BUFFER: (filePath: string) => `/files/${filePath}`,
  },
  SETTING: {
    GET: "/settings",
    UPDATE: (id: string) => `/settings/${id}`,
  },
  CONVERSATION: {
    BATCHED: "/chat/batched",
    PENDDING_SUPPORT_LIST: "chat/admin/list",
    MESSAGES: "/messages",
    JOIN_SUPPORT: "/chat/admin/join",
    CHAT: "/chat",
  },
};

export { API_URL, API_END_POINTS };
