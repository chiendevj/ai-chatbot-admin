import { API_END_POINTS } from "../constants/end-points";
import api from "../lib/api";
import type { ApiResponse } from "../models/api-response";
import type { PaginatedResponse } from "../models/pagination";

export type TConversation = {
  id: string;
  title: string;
  lastMessage: TMessage;
  messages?: TMessage[];
  type: number;
  receiver: TReceiver | null;
  isAccepted?: boolean;
  countUnread?: number;
};

export type TReceiver = {
  id: string;
  email: string;
  fullname: string;
  createdAt: string;
};

export type TMessage = {
  id: string;
  content: string;
  createdByUserId: string;
  createdAt: string;
  isRead: boolean;
  updatedAt: string;
  deletedAt: string;
};

export type TListMessages = {
  messages: TMessage[];
  cursors: {
    first: string;
    last: string;
  };
  hasMore: {
    prev: boolean;
    next: boolean;
  };
};

export class ConversationAPI {
  static async getAllConversations({
    page = 1,
    size = 10,
    type = 1,
    searchKeyword = "",
  }: {
    page: number;
    size?: number;
    type?: number;
    searchKeyword?: string;
  }): Promise<PaginatedResponse<TConversation>> {
    try {
      const res = await api.get(
        `${API_END_POINTS.CONVERSATION.BATCHED}?page=${page}&size=${size}&type=${type}&searchKeyword=${searchKeyword}`,
      );
      return res.data;
    } catch (error) {
      throw error;
    }
  }

  static async getPendingConversations({
    page = 1,
    size = 10,
    type = 1,
  }: {
    page: number;
    size?: number;
    type?: number;
  }): Promise<PaginatedResponse<TConversation>> {
    try {
      const res = await api.get(
        `${API_END_POINTS.CONVERSATION.PENDDING_SUPPORT_LIST}?page=${page}&size=${size}&type=${type}`,
      );
      return res.data;
    } catch (error) {
      throw error;
    }
  }

  static async getListMessages(params: {
    chatId: string;
    direction: string;
    cursor: string;
    size: number;
  }): Promise<TListMessages> {
    try {
      const res = await api.get(`${API_END_POINTS.CONVERSATION.MESSAGES}`, {
        params,
      });
      return res.data.data;
    } catch (error) {
      throw error;
    }
  }

  static async joinConversation(
    conversationId: string,
    contentMessage: string,
  ): Promise<ApiResponse<TConversation>> {
    try {
      const payload = {
        chatId: conversationId,
        content: contentMessage,
      };
      const res = await api.post(
        `${API_END_POINTS.CONVERSATION.JOIN_SUPPORT}`,
        payload,
      );
      return res.data;
    } catch (error) {
      throw error;
    }
  }

  static async getDetailConversation(
    conversationId: string,
  ): Promise<ApiResponse<TConversation>> {
    try {
      const res = await api.get(
        `${API_END_POINTS.CONVERSATION.CHAT}/${conversationId}`,
      );
      return res.data;
    } catch (error) {
      throw error;
    }
  }

  static async removeConversation(conversationId: string): Promise<boolean> {
    try {
      await api.delete(`${API_END_POINTS.CONVERSATION.CHAT}/${conversationId}`);
      return true;
    } catch (error) {
      return false;
    }
  }
}
