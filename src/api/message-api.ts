import { API_END_POINTS } from "../constants/end-points";
import type { MessagesAnalysisType } from "../constants/enum";
import api from "../lib/api";
import type { ApiResponse } from "../models/api-response";

export type TAnalysisMessage = {
  time: number;
  aiMessagesCount: number;
  userMessagesCount: number;
};

export async function getAnalysisMessages(
  time: MessagesAnalysisType,
): Promise<TAnalysisMessage[]> {
  const response = await api.get<ApiResponse<TAnalysisMessage[]>>(
    API_END_POINTS.MESSAGES.ANALYSIS,
    {
      params: { time },
    },
  );
  return response.data.data;
}
