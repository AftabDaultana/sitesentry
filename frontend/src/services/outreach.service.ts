import { api } from "@/services/api";
import type {
  GenerateOutreachDraftsPayload,
  GenerateOutreachDraftsResponse,
  OutreachDraft,
  OutreachDraftStatus,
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
};
