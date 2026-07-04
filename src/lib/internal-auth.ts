import { createHash, timingSafeEqual } from "node:crypto";

const COOKIE_NAME = "criv_internal_access";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 dias

function getExpectedToken(): string | undefined {
  return process.env.INTERNAL_ACCESS_TOKEN;
}

export function isInternalAuthConfigured(): boolean {
  return Boolean(getExpectedToken());
}

export function getInternalCookieName(): string {
  return COOKIE_NAME;
}

export function getInternalCookieMaxAge(): number {
  return COOKIE_MAX_AGE;
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function constantTimeEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

/** Compara token recebido (query `?token=`) com `INTERNAL_ACCESS_TOKEN`. */
export function isValidInternalToken(token: string | null | undefined): boolean {
  const expected = getExpectedToken();
  if (!expected || !token) return false;
  return constantTimeEquals(hashToken(expected), hashToken(token));
}

/**
 * Valor gravado no cookie de sessão — hash do token configurado, nunca o
 * token em texto puro. Sem `INTERNAL_ACCESS_TOKEN` definido, não há valor
 * válido a gravar (acesso permanece bloqueado).
 */
export function buildInternalCookieValue(): string | null {
  const expected = getExpectedToken();
  if (!expected) return null;
  return hashToken(expected);
}

/** Verifica se o cookie já presente corresponde ao token configurado. */
export function isValidInternalCookie(cookieValue: string | null | undefined): boolean {
  const expected = buildInternalCookieValue();
  if (!expected || !cookieValue) return false;
  return constantTimeEquals(expected, cookieValue);
}
