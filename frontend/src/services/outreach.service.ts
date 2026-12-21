import { api } from "@/services/api";
import type {
  CancelFollowUpResponse,
  GenerateFollowUpPayload,
  GenerateOutreachDraftsPayload,
  GenerateOutreachDraftsResponse,
  ImapConfigPayload,
  ImapSyncResponse,
  OutreachDraft,
  OutreachDraftStatus,
  OutreachFollowUp,
  OutreachReply,
  SendFollowUpResponse,
  SendOutreachDraftsResponse,
  UpdateOutreachDraftPayload,
  UpsertUserEmailConfigurationPayload,
  UserEmailConfiguration,
  VerifyEmailConfigurationResponse,
} from "@/types/outreach";

export const userEmailConfigService = {
  async getMine(): Promise<UserEmailConfiguration | null> {
    const { data } = await api.get<UserEmailConfiguration | null>(
      "/user-email-configuration",
    );
    return data;
  },

  async upsertMine(
    payload: UpsertUserEmailConfigurationPayload,
  ): Promise<UserEmailConfiguration> {
    const { data } = await api.put<UserEmailConfiguration>(
      "/user-email-configuration",
      payload,
    );
    return data;
  },

  async updateImap(
    payload: ImapConfigPayload,
  ): Promise<UserEmailConfiguration> {
    const { data } = await api.patch<UserEmailConfiguration>(
      "/user-email-configuration/imap",
      payload,
    );
    return data;
  },

  async verifyMine(): Promise<VerifyEmailConfigurationResponse> {
    const { data } = await api.post<VerifyEmailConfigurationResponse>(
      "/user-email-configuration/verify",
    );
    return data;
  },

  async removeMine(): Promise<{ deleted: true }> {
    const { data } = await api.delete<{ deleted: true }>(
      "/user-email-configuration",
    );
    return data;
  },
};

export const outreachService = {
  async generateDrafts(
    payload: GenerateOutreachDraftsPayload,
  ): Promise<GenerateOutreachDraftsResponse> {
    const { data } = await api.post<GenerateOutreachDraftsResponse>(
      "/outreach/drafts/generate",
      payload,
    );
    return data;
  },

  async listDrafts(status?: OutreachDraftStatus): Promise<OutreachDraft[]> {
    const { data } = await api.get<OutreachDraft[]>("/outreach/drafts", {
      params: status ? { status } : undefined,
    });
    return data;
  },

  async getDraft(id: string): Promise<OutreachDraft> {
    const { data } = await api.get<OutreachDraft>(`/outreach/drafts/${id}`);
    return data;
  },

  async updateDraft(
    id: string,
    payload: UpdateOutreachDraftPayload,
  ): Promise<OutreachDraft> {
    const { data } = await api.patch<OutreachDraft>(
      `/outreach/drafts/${id}`,
      payload,
    );
    return data;
  },

  async deleteDraft(id: string): Promise<{ deleted: true }> {
    const { data } = await api.delete<{ deleted: true }>(
      `/outreach/drafts/${id}`,
    );
    return data;
  },

  async sendDrafts(draftIds: string[]): Promise<SendOutreachDraftsResponse> {
    const { data } = await api.post<SendOutreachDraftsResponse>(
      "/outreach/drafts/send",
      { draftIds },
    );
    return data;
  },

  async listFollowUps(draftId: string): Promise<OutreachFollowUp[]> {
    const { data } = await api.get<OutreachFollowUp[]>(
      `/outreach/drafts/${draftId}/follow-ups`,
    );
    return data;
  },

  async generateFollowUp(
    draftId: string,
    payload?: GenerateFollowUpPayload,
  ): Promise<OutreachFollowUp> {
    const { data } = await api.post<OutreachFollowUp>(
      `/outreach/drafts/${draftId}/follow-ups/generate`,
      payload ?? {},
    );
    return data;
  },

  async sendFollowUp(followUpId: string): Promise<SendOutreachDraftsResponse> {
    const { data } = await api.post<SendOutreachDraftsResponse>(
      "/outreach/follow-ups/send",
      { draftIds: [followUpId] },
    );
    return data;
  },

  async cancelFollowUp(followUpId: string): Promise<CancelFollowUpResponse> {
    const { data } = await api.post<CancelFollowUpResponse>(
      `/outreach/follow-ups/${followUpId}/cancel`,
    );
    return data;
  },

  async listReplies(draftId: string): Promise<OutreachReply[]> {
    const { data } = await api.get<OutreachReply[]>(
      `/outreach/drafts/${draftId}/replies`,
    );
    return data.map((reply) => ({
      ...reply,
      bodyText: reply.bodyText ?? reply.snippet ?? "",
      snippet: reply.snippet ?? reply.bodyText ?? "",
    }));
  },

  async syncReplies(): Promise<ImapSyncResponse> {
    const { data } = await api.post<ImapSyncResponse>("/outreach/replies/sync");
    return data;
  },

  async deleteFollowUp(
    followUpId: string,
  ): Promise<{ deleted: boolean; id: string }> {
    const { data } = await api.delete<{ deleted: boolean; id: string }>(
      `/outreach/follow-ups/${followUpId}`,
    );
    return data;
  },
};
