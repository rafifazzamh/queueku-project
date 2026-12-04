export type QueueLoadLevel = "quiet" | "moderate" | "busy" | "closed";

export interface TenantProfile {
  id: string;
  slug: string;
  name: string;
  category: string;
  location: string;
  description: string;
  operatingHours: string;
  isOpen: boolean;
  queueCount: number;
  estimatedWaitMinutes: number;
  updatedAt: string;
  photoUrl?: string;
  dineInCount?: number;
  takeAwayCount?: number;
  avgDineInMinutes?: number;
  avgTakeAwayMinutes?: number;
}

export type MockRole = "student" | "tenant";

export interface MockSession {
  role: MockRole;
  displayName: string;
  tenantId?: string;
  signedInAt: string;
}

export interface QueueKuStorageState {
  version: number;
  tenants: TenantProfile[];
  session: MockSession | null;
}

export type AsyncStatus = "idle" | "loading" | "ready" | "error";

export function getQueueLoadLevel(
  tenant: Pick<TenantProfile, "isOpen" | "queueCount">
): QueueLoadLevel {
  if (!tenant.isOpen) {
    return "closed";
  }
  if (tenant.queueCount <= 4) {
    return "quiet";
  }
  if (tenant.queueCount <= 10) {
    return "moderate";
  }
  return "busy";
}
