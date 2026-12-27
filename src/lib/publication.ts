// Legacy AI Webzine documents have no status field, and were already published.
export function isPublicPublication(article: any, now = Date.now()): boolean {
  if (!article || article.deleted === true || article.isDeleted === true ||
      article.isPublic === false || article.isPublished === false ||
      ["private", "draft", "hidden"].includes(article.visibility) ||
      (article.status != null && article.status !== "" && article.status !== "published") ||
      article.seo?.robots?.includes?.("noindex")) return false;
  const value = article.publishAt || article.publishedAt || article.createdAt;
  if (!value) return false;
  let time: number;
  if (typeof value.toDate === "function") time = value.toDate().getTime();
  else if (typeof value.seconds === "number") time = value.seconds * 1000;
  else time = new Date(value).getTime();
  return Number.isFinite(time) && time <= now;
}
