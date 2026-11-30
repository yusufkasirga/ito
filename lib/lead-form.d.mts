export type TripSample = 'istanbul-3-days' | 'istanbul-food-days' | 'kas-3-days' | 'turkiye-5-days' | 'istanbul-car-free-family';
export type TripStyle = 'culture' | 'food' | 'coast' | 'family';
export type LeadData = {
  interest: string;
  country: string;
  timeline: string;
  contact: string;
  name: string;
  email: string;
  phone: string;
  groupSize?: string;
  destination?: string;
  support?: string;
  question?: string;
  tripStyles?: string;
  tripSample?: TripSample | '';
  tripNote?: string;
};
type LeadInput = Partial<Record<keyof LeadData, unknown>>;
export type LeadErrorCode = 'select' | 'required' | 'email' | 'phone' | 'question';
export const LEAD_TIMELINES: readonly string[];
export const TRIP_DETAILS: Readonly<Record<'groupSize' | 'destination' | 'support', readonly string[]>> & {
  readonly tripSample: readonly TripSample[];
};
export const TRIP_STYLES: readonly TripStyle[];
export const LEAD_DETAIL_FIELDS: readonly ('groupSize' | 'destination' | 'support' | 'question' | 'tripStyles' | 'tripSample' | 'tripNote')[];
export const QUESTION_LIMIT: number;
export function readTripContext(search: string): Pick<LeadData, 'tripStyles' | 'tripSample'>;
export function normalizeLead(data: LeadInput): LeadData;
export function contactRequirements(contact: string): { email: boolean; phone: boolean };
export function validateLeadStep(data: LeadInput, step: number, options?: { requireQuestion?: boolean }): Partial<Record<keyof LeadData, LeadErrorCode>>;
export function sendLead(data: LeadData, options?: {
  requestId?: string;
  locale?: 'en' | 'de' | 'ru';
  page?: string;
  website?: string;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}): Promise<void>;
