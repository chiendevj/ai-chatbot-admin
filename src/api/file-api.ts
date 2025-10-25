import mammoth from "mammoth";
import { API_END_POINTS } from "../constants/end-points";
import api from "../lib/api";
import type { ApiResponse } from "../models/api-response";
import { AllowedFileTypes } from "../constants/enum";
import type { Pagination } from "../models/pagination";

export async function getAllFiles(
  page: number,
  size: number,
): Promise<ApiResponse<Pagination<string>>> {
  const response = await api.get<ApiResponse<Pagination<string>>>(
    API_END_POINTS.FILE.GET,
    {
      params: { page, size },
    },
  );

  return response.data;
}

export async function uploadFile(file: FormData) {
  const response = await api.post(API_END_POINTS.FILE.UPLOAD, file, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
}

export async function renameFile(
  filePath: string,
  fileName: string,
): Promise<ApiResponse<string>> {
  const response = await api.put<ApiResponse<string>>(
    API_END_POINTS.FILE.RENAME(filePath),
    { fileName },
  );
  return response.data;
}

export async function deleteFile(
  filePath: string,
): Promise<ApiResponse<boolean>> {
  const response = await api.delete<ApiResponse<boolean>>(
    API_END_POINTS.FILE.DELETE(filePath),
  );
  return response.data;
}

export async function getFileBuffer(filePath: string) {
  const response = await api.get<ArrayBuffer>(
    API_END_POINTS.FILE.GET_BUFFER(filePath),
    { responseType: "arraybuffer" },
  );
  const contentType = response.headers["content-type"];
  let html: string | null = null;
  if (contentType === AllowedFileTypes.docx) {
    const result = await mammoth.convertToHtml({ arrayBuffer: response.data });
    html = result.value;
  }
  const fileBlob = new Blob([response.data], { type: contentType });
  const fileURL = URL.createObjectURL(fileBlob);

  return { fileURL, html, contentType };
}
