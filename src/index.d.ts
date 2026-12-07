export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface GeocodeAddressInput {
	/** 조회할 IPv4 주소 또는 도메인입니다. 예: `168.126.63.1`, `apick.app`. 도메인은 `https://`·경로 없이 호스트 이름만 보냅니다. IPv6는 받지 않습니다. */
	address: string;
}
/** 주소 좌표 변환 */
export function geocodeAddress(input: GeocodeAddressInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	geocodeAddress(input: GeocodeAddressInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof geocodeAddress;
export default main;
