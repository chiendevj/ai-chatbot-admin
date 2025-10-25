import { useQuery } from "@tanstack/react-query";
import { getAnalysisMessages } from "../../api/message-api";
import type { MessagesAnalysisType } from "../../constants/enum";

export const useAnalysisMessages = (type: MessagesAnalysisType) => {
  return useQuery({
    queryKey: ["roles", type],
    queryFn: () => getAnalysisMessages(type),
  });
};
