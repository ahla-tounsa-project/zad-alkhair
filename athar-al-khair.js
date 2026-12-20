/* Athar Al-Khair moderation core.
 * This module is intentionally not wired into the live UI until the production
 * Supabase schema and RLS policies have been inspected.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.ZadAtharAlKhair = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const STATUSES = Object.freeze({
    DRAFT: "draft",
    SUBMITTED: "submitted",
    IN_REVIEW: "in_review",
    APPROVED: "approved",
    REJECTED: "rejected"
  });

  const LIMITS = Object.freeze({ title: 120, body: 8000, category: 60, sourceName: 180, sourceReference: 1000 });

  function clean(value, max) {
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  }

  function validateSubmission(input) {
    const item = input && typeof input === "object" ? input : {};
    const errors = [];
    const title = clean(item.title, LIMITS.title);
    const body = clean(item.body, LIMITS.body);
    const category = clean(item.category, LIMITS.category);
    const sourceName = clean(item.sourceName, LIMITS.sourceName);
    const sourceReference = clean(item.sourceReference, LIMITS.sourceReference);
    if (!title) errors.push("title_required");
    if (!body) errors.push("body_required");
    if (!category) errors.push("category_required");
    if (!sourceName) errors.push("source_name_required");
    if (!sourceReference) errors.push("source_reference_required");
    if (item.sourceUrl) {
      try {
        const url = new URL(item.sourceUrl);
        if (url.protocol !== "https:") errors.push("source_url_must_use_https");
      } catch (_) {
        errors.push("source_url_invalid");
      }
    }
    return {
      valid: errors.length === 0,
      errors,
      value: { title, body, category, sourceName, sourceReference, sourceUrl: clean(item.sourceUrl, 1000) }
    };
  }

  function transition(item, action, actor, now) {
    if (!item || typeof item !== "object") throw new Error("item_required");
    if (!actor || !actor.id) throw new Error("actor_required");
    const next = Object.assign({}, item);
    const status = next.status || STATUSES.DRAFT;
    const isAuthor = actor.id === next.submitterId;
    const isModerator = actor.role === "moderator";
    const timestamp = now || new Date().toISOString();

    if (action === "submit") {
      if (!isAuthor || status !== STATUSES.DRAFT) throw new Error("submit_not_allowed");
      const validation = validateSubmission(next);
      if (!validation.valid) throw new Error("submission_incomplete:" + validation.errors.join(","));
      next.status = STATUSES.SUBMITTED;
      next.submittedAt = timestamp;
      return next;
    }
    if (action === "start_review") {
      if (!isModerator || status !== STATUSES.SUBMITTED) throw new Error("review_not_allowed");
      next.status = STATUSES.IN_REVIEW;
      next.reviewStartedAt = timestamp;
      return next;
    }
    if (action === "approve" || action === "reject") {
      if (!isModerator || status !== STATUSES.IN_REVIEW) throw new Error("decision_not_allowed");
      if (isAuthor) throw new Error("author_cannot_review_own_submission");
      if (action === "approve") {
        const validation = validateSubmission(next);
        if (!validation.valid) throw new Error("approval_requires_complete_sources");
        next.status = STATUSES.APPROVED;
        next.reviewerId = actor.id;
        next.approvedAt = timestamp;
      } else {
        next.status = STATUSES.REJECTED;
        next.reviewerId = actor.id;
        next.rejectedAt = timestamp;
      }
      return next;
    }
    if (action === "revise") {
      if (!isAuthor || status !== STATUSES.REJECTED) throw new Error("revision_not_allowed");
      next.status = STATUSES.DRAFT;
      next.reviewerId = null;
      next.rejectedAt = null;
      return next;
    }
    throw new Error("unknown_action");
  }

  function isPubliclyVisible(item) {
    if (!item || item.status !== STATUSES.APPROVED) return false;
    if (!item.submitterId || !item.reviewerId || item.reviewerId === item.submitterId || !item.approvedAt) return false;
    return validateSubmission(item).valid;
  }

  function createPublicCard(documentRef, item) {
    if (!documentRef || !isPubliclyVisible(item)) return null;
    const article = documentRef.createElement("article");
    article.className = "athar-card";
    const heading = documentRef.createElement("h3");
    heading.textContent = clean(item.title, LIMITS.title);
    const body = documentRef.createElement("p");
    body.textContent = clean(item.body, LIMITS.body);
    const source = documentRef.createElement("p");
    source.className = "athar-source";
    source.textContent = "المصدر: " + clean(item.sourceName, LIMITS.sourceName) + " — " + clean(item.sourceReference, LIMITS.sourceReference);
    article.append(heading, body, source);
    if (item.sourceUrl) {
      try {
        const url = new URL(item.sourceUrl);
        if (url.protocol === "https:") {
          const link = documentRef.createElement("a");
          link.href = url.href;
          link.rel = "noopener noreferrer";
          link.target = "_blank";
          link.textContent = "فتح المصدر";
          article.append(link);
        }
      } catch (_) {}
    }
    return article;
  }

  return Object.freeze({ STATUSES, LIMITS, validateSubmission, transition, isPubliclyVisible, createPublicCard });
});
