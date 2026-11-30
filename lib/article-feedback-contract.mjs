export const ARTICLE_FEEDBACK_LOCALES = ['en', 'de', 'es', 'ko', 'zh-CN'];
export const ARTICLE_FEEDBACK_REASONS = ['answered', 'missing-information', 'unclear', 'outdated', 'broken-link', 'wrong-language'];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const REVISION = /^[a-f0-9]{64}$/;
const FIELDS = ['requestId', 'path', 'locale', 'revision', 'helpful', 'reason'];

export function validArticlePath(value) {
  return typeof value === 'string' && value.length <= 300
    && /^(?:\/(?:de|es|ko|zh-cn))?\/blog\/[a-z0-9]+(?:-[a-z0-9]+)*$|^\/(?:services|destinations)\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

/** Exact keys reject accidental names, free text, URLs with queries and analytics payloads. */
export function validArticleFeedback(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).length === FIELDS.length && FIELDS.every(key => Object.hasOwn(value, key))
    && typeof value.requestId === 'string' && UUID.test(value.requestId)
    && validArticlePath(value.path) && ARTICLE_FEEDBACK_LOCALES.includes(value.locale)
    && typeof value.revision === 'string' && REVISION.test(value.revision)
    && typeof value.helpful === 'boolean' && ARTICLE_FEEDBACK_REASONS.includes(value.reason)
    && (value.helpful ? value.reason === 'answered' : value.reason !== 'answered');
}
