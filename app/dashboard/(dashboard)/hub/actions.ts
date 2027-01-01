"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/db";
import {
  DEFAULT_HUB_CAMPAIGNS,
  HUB_CAMPAIGNS_KEY,
  HUB_INDUSTRY_KEYS,
  MAX_HUB_CAMPAIGNS,
  mergeHubCampaigns,
  parseHubRef,
  type HubCampaign,
  type HubIndustryKey,
} from "@/lib/hub/campaigns";

export type CampaignResult = { ok: true } | { ok: false; message: string };

const isDefault = (ref: string) => DEFAULT_HUB_CAMPAIGNS.some((c) => c.ref === ref);

async function change(edit: (custom: HubCampaign[]) => HubCampaign[] | string): Promise<CampaignResult> {
  const session = await getServerSession(authOptions);
  const user = session?.user?.email;
  if (!user) return { ok: false, message: "Sign in again to make changes." };
  try {
    const row = await prisma.systemSetting.findUnique({ where: { key: HUB_CAMPAIGNS_KEY } });
    const custom = mergeHubCampaigns(row?.value).filter((c) => !isDefault(c.ref));
    const next = edit(custom);
    if (typeof next === "string") return { ok: false, message: next };
    const value = JSON.stringify(next);
    await prisma.$transaction([
      prisma.systemSetting.upsert({
        where: { key: HUB_CAMPAIGNS_KEY },
        update: { value, updatedBy: user },
        create: { key: HUB_CAMPAIGNS_KEY, value, updatedBy: user },
      }),
      prisma.auditLog.create({
        data: { action: "UPDATE_HUB_CAMPAIGNS", entity: "SystemSetting", entityId: HUB_CAMPAIGNS_KEY, oldValue: custom, newValue: next, userId: user },
      }),
    ]);
    revalidatePath("/dashboard/hub");
    return { ok: true };
  } catch (err) {
    console.error("[hub] campaign change failed", err);
    return { ok: false, message: "The change was not saved. Check the database connection and try again." };
  }
}

export async function addCampaign(input: { ref: string; label: string; industry: string }): Promise<CampaignResult> {
  const ref = parseHubRef(input?.ref);
  const label = typeof input?.label === "string" ? input.label.trim().slice(0, 80) : "";
  if (!ref) return { ok: false, message: "Use 2 to 40 lowercase letters, numbers and single hyphens, like delhi-expo-2027." };
  if (!label) return { ok: false, message: "Give the campaign a name." };
  const industry = input.industry && Object.prototype.hasOwnProperty.call(HUB_INDUSTRY_KEYS, input.industry) ? (input.industry as HubIndustryKey) : undefined;
  return change((custom) => {
    if (isDefault(ref) || custom.some((c) => c.ref === ref)) return `The code "${ref}" is already in use.`;
    if (custom.length >= MAX_HUB_CAMPAIGNS) return `There is room for ${MAX_HUB_CAMPAIGNS} campaigns. Remove one first.`;
    return [...custom, { ref, label, ...(industry ? { industry } : {}) }];
  });
}

/** Printed codes keep working after this; only the name disappears from the list. */
export async function removeCampaign(ref: string): Promise<CampaignResult> {
  return change((custom) => (custom.some((c) => c.ref === ref) ? custom.filter((c) => c.ref !== ref) : "That campaign can't be removed."));
}
