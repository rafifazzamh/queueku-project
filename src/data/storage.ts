import { MOCK_TENANTS } from "./mockTenants";
import type { MockSession, QueueKuStorageState, TenantProfile } from "./types";

const STORAGE_KEY = "queueku:mvp:v1";
const STORAGE_VERSION = 2;

function cloneDefaultTenants(): TenantProfile[] {
  const twoMinutesAgo = new Date(Date.now() - 2 * 60_000).toISOString();
  return MOCK_TENANTS.map((tenant) => ({
    ...tenant,
    updatedAt: twoMinutesAgo,
  }));
}

function createDefaultState(): QueueKuStorageState {
  return {
    version: STORAGE_VERSION,
    tenants: cloneDefaultTenants(),
    session: null,
  };
}

let memoryFallback: QueueKuStorageState = createDefaultState();

function getBrowserStorage(): Storage | null {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return null;
    }
    return window.localStorage;
  } catch {
    return null;
  }
}

function isValidState(value: unknown): value is QueueKuStorageState {
  if (!value || typeof value !== "object") {
    return false;
  }
  const candidate = value as Partial<QueueKuStorageState>;
  return (
    candidate.version === STORAGE_VERSION &&
    Array.isArray(candidate.tenants) &&
    (candidate.session === null || typeof candidate.session === "object")
  );
}

export function readStorageState(): QueueKuStorageState {
  const storage = getBrowserStorage();
  if (!storage) {
    return memoryFallback;
  }

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = createDefaultState();
      storage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }

    const parsed: unknown = JSON.parse(raw);
    if (isValidState(parsed)) {
      return parsed;
    }
  } catch {
    // Fall back safely when localStorage contains invalid JSON or denies access.
  }

  const reset = createDefaultState();
  writeStorageState(reset);
  return reset;
}

export function writeStorageState(nextState: QueueKuStorageState): void {
  memoryFallback = nextState;
  const storage = getBrowserStorage();
  if (!storage) {
    return;
  }

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(nextState));
  } catch {
    // Keep in-memory fallback when storage quota is exceeded or blocked.
  }
}

export function getMockTenants(): TenantProfile[] {
  return readStorageState().tenants;
}

export function getMockTenantById(tenantId: string): TenantProfile | undefined {
  return readStorageState().tenants.find((tenant) => tenant.id === tenantId);
}

export function updateMockTenant(
  tenantId: string,
  patch: Partial<Omit<TenantProfile, "id" | "slug">>
): TenantProfile[] {
  const state = readStorageState();
  const nextTenants = state.tenants.map((tenant) =>
    tenant.id === tenantId
      ? {
          ...tenant,
          ...patch,
          updatedAt: patch.updatedAt ?? new Date().toISOString(),
        }
      : tenant
  );

  writeStorageState({
    ...state,
    tenants: nextTenants,
  });

  return nextTenants;
}

export function getMockSession(): MockSession | null {
  return readStorageState().session;
}

export function setMockSession(session: MockSession | null): void {
  const state = readStorageState();
  writeStorageState({
    ...state,
    session,
  });
}

export function resetMockStorage(): QueueKuStorageState {
  const fresh = createDefaultState();
  writeStorageState(fresh);
  return fresh;
}
