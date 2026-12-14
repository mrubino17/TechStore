(() => {
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[char]));
  const safeUrl = value => {
    if (typeof value !== "string" || !value.trim()) return "";
    const url = value.trim();
    if (/^[\u0000-\u0020]*(javascript|data|vbscript):/i.test(url)) return "";
    if (/^https?:\/\//i.test(url)) {
      try { const parsed = new URL(url); return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : ""; }
      catch { return ""; }
    }
    if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith("//") || url.startsWith("\\")) return "";
    return url;
  };
  window.TechStoreSafe = Object.freeze({ escapeHtml, safeUrl });
})();
