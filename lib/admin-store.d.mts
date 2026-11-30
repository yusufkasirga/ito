export type StoreEnvironment = {
  BLOB_READ_WRITE_TOKEN?: string;
  BLOB_STORE_ID?: string;
  VERCEL?: string;
  VERCEL_OIDC_TOKEN?: string;
};
export type GatewayAction = 'rate' | 'create' | 'claim-notification' | 'notify' | 'list' | 'update' | 'delete';
export class AdminStoreError extends Error {
  code: string;
  constructor(code: string);
}
export function storeConfigured(env?: StoreEnvironment): boolean;
export function getBlobCredentials(env?: StoreEnvironment): { storeId: string } | { token: string } | null;
export function gateway<T = Record<string, unknown>>(
  action: GatewayAction,
  payload: Record<string, unknown>,
  options?: {
    env?: StoreEnvironment;
    blobImpl?: Pick<typeof import('@vercel/blob'), 'get' | 'put' | 'list'>;
    now?: () => number;
  },
): Promise<T>;
