/**
 * First-touch & last-touch campaign attribution shared between browser & server.
 * Captures UTM parameters and ad click presence (Google Ads gclid/gbraid/wbraid,
 * Meta fbclid, Microsoft msclkid) without storing raw personal click IDs.
 */
export const ATTRIBUTION_STORAGE_KEY = "mount_pleasant_attribution_v1";
export const ATTRIBUTION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const clean = (value, max = 200) => typeof value === "string" ? value.trim().slice(0, max) : "";
const sameSite = (a, b) => a.replace(/^www\./, "").toLowerCase() === b.replace(/^www\./, "").toLowerCase();
function parseHttpUrl(value) {
    try {
        const u = new URL(clean(value, 2000));
        if ((u.protocol === "http:" || u.protocol === "https:") &&
            !u.username &&
            !u.password) {
            return u;
        }
        return null;
    }
    catch {
        return null;
    }
}
export function createTouch(pageUrl, referrer = "", now = Date.now()) {
    const page = parseHttpUrl(pageUrl);
    if (!page)
        return null;
    const ref = parseHttpUrl(referrer);
    return {
        landingPage: page.origin + page.pathname,
        referrer: ref && !sameSite(ref.hostname, page.hostname) ? ref.origin : "",
        capturedAt: new Date(now).toISOString(),
        utm_source: clean(page.searchParams.get("utm_source")),
        utm_medium: clean(page.searchParams.get("utm_medium")),
        utm_campaign: clean(page.searchParams.get("utm_campaign")),
        utm_content: clean(page.searchParams.get("utm_content")),
        utm_term: clean(page.searchParams.get("utm_term")),
        googleClick: ["gclid", "gbraid", "wbraid"].some((k) => Boolean(page.searchParams.get(k))),
        googleDisplayClick: Boolean(page.searchParams.get("dclid")),
        bingClick: Boolean(page.searchParams.get("msclkid")),
        facebookClick: Boolean(page.searchParams.get("fbclid")),
        pinterestClick: Boolean(page.searchParams.get("epik")),
    };
}
export function isMeaningfulTouch(touch) {
    if (!touch)
        return false;
    return Boolean(touch.utm_source ||
        touch.utm_medium ||
        touch.utm_campaign ||
        touch.googleClick ||
        touch.googleDisplayClick ||
        touch.bingClick ||
        touch.facebookClick ||
        touch.pinterestClick ||
        touch.referrer);
}
export function captureBrowserAttribution(pageUrl, referrer = "", storage, now = Date.now()) {
    const current = createTouch(pageUrl, referrer, now);
    if (!current)
        return null;
    let stored = null;
    try {
        const raw = storage?.getItem(ATTRIBUTION_STORAGE_KEY);
        if (raw)
            stored = JSON.parse(raw);
    }
    catch {
        // Ignore storage access errors in private browsing.
    }
    const origins = new Set([new URL(current.landingPage).origin]);
    const prevLast = validTouch(stored?.lastTouch, origins, now);
    const prevFirst = validTouch(stored?.firstTouch, origins, now) ?? prevLast;
    const result = prevLast
        ? {
            firstTouch: prevFirst ?? prevLast,
            lastTouch: isMeaningfulTouch(current) ? current : prevLast,
        }
        : {
            firstTouch: current,
            lastTouch: current,
        };
    try {
        storage?.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(result));
    }
    catch {
        // Storage quota or privacy restrictions must not block UX.
    }
    return result;
}
const searchSources = {
    google: "Google", bing: "Bing", yahoo: "Yahoo", duckduckgo: "DuckDuckGo", ecosia: "Ecosia",
};
const socialSources = {
    facebook: "Facebook", fb: "Facebook", instagram: "Instagram", ig: "Instagram", pinterest: "Pinterest",
    linkedin: "LinkedIn", tiktok: "TikTok", youtube: "YouTube", twitter: "X", x: "X", meta: "Meta",
};
const hostMatches = (host, domain) => host === domain || host.endsWith(`.${domain}`);
const searchHost = (host) => {
    if (/^(?:[a-z0-9-]+\.)*google\.(?:com|ca|co\.uk|com\.au|co\.in|[a-z]{2})$/.test(host))
        return 'Google';
    for (const [domain, name] of [['bing.com', 'Bing'], ['search.yahoo.com', 'Yahoo'], ['duckduckgo.com', 'DuckDuckGo'], ['ecosia.org', 'Ecosia']])
        if (hostMatches(host, domain))
            return name;
    return '';
};
const socialHost = (host) => {
    for (const [domain, name] of [['facebook.com', 'Facebook'], ['fb.com', 'Facebook'], ['instagram.com', 'Instagram'], ['pinterest.com', 'Pinterest'], ['pinterest.ca', 'Pinterest'], ['pin.it', 'Pinterest'], ['linkedin.com', 'LinkedIn'], ['t.co', 'X'], ['twitter.com', 'X'], ['x.com', 'X'], ['tiktok.com', 'TikTok'], ['youtube.com', 'YouTube']])
        if (hostMatches(host, domain))
            return name;
    return '';
};
export function classifyTouch(touch) {
    const t = touch ?? {};
    const source = clean(t.utm_source).toLowerCase();
    const medium = clean(t.utm_medium).toLowerCase().replace(/[-\s]+/g, '_');
    const host = parseHttpUrl(t.referrer)?.hostname || '';
    const search = Object.hasOwn(searchSources, source) ? searchSources[source] : "";
    const social = Object.hasOwn(socialSources, source) ? socialSources[source] : "";
    const paid = /^(cpc|ppc|paid|paid_social|paidsocial|paid_search|paidsearch|display|cpm|paid_video|paid_shopping)$/.test(medium);
    const evidence = source || medium ? 'UTM parameters' : t.googleClick || t.googleDisplayClick || t.bingClick ? 'Ad click signal' : host ? 'Referrer' : t.facebookClick || t.pinterestClick ? 'Social click signal' : 'No source signal';
    const result = (source, channel) => ({ source, channel, evidence });
    // A Google click ID establishes Google Ads, not Search versus Display/PMax.
    if (t.googleDisplayClick && !source)
        return result('Google Display Ads', 'Display');
    if (t.googleClick && (!source || source === 'google') && !paid)
        return result('Google Ads', 'Paid (network unknown)');
    if (t.bingClick && !source)
        return result('Microsoft Ads', 'Paid (network unknown)');
    if (paid) {
        if (social)
            return result(`${social} Ads`, medium === 'paid_video' ? 'Paid Video' : 'Paid Social');
        if (medium === 'display' || medium === 'cpm')
            return result(`${search || source || 'Unknown'} Display Ads`, 'Display');
        if (medium === 'paid_search' || medium === 'paidsearch')
            return result(`${search || source || 'Unknown'} Search Ads`, 'Paid Search');
        if (medium === 'paid_shopping')
            return result(`${search || source || 'Unknown'} Shopping Ads`, 'Paid Shopping');
        return result(`${search || source || 'Unknown'} Ads`, 'Paid (network unknown)');
    }
    if (medium === 'email')
        return result(source || 'Email', 'Email');
    if (medium === 'sms')
        return result(source || 'SMS', 'SMS');
    if (medium === 'organic' && social)
        return result(`${social} Organic`, 'Organic Social');
    if (medium === 'organic' || medium === 'organic_search')
        return result(`${search || source || 'Unknown'} Organic`, 'Organic Search');
    if (social && ['organic_social', 'social', 'social_media'].includes(medium))
        return result(`${social} Organic`, 'Organic Social');
    if (social)
        return result(`${social} (unclassified)`, 'Social (paid/organic unknown)');
    if (source)
        return result(source, medium === 'referral' ? 'Referral' : 'Unclassified');
    if (t.facebookClick)
        return result('Facebook (unclassified)', 'Social (paid/organic unknown)');
    if (t.pinterestClick)
        return result('Pinterest (unclassified)', 'Social (paid/organic unknown)');
    if (socialHost(host))
        return result(`${socialHost(host)} (unclassified)`, 'Social (paid/organic unknown)');
    if (searchHost(host))
        return result(`${searchHost(host)} Organic`, 'Organic Search');
    if (host)
        return result(host, 'Referral');
    return result('Direct / Unknown', 'Direct / Unknown');
}
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
const CLICK_KEYS = ["googleClick", "googleDisplayClick", "bingClick", "facebookClick", "pinterestClick"];
function validTouch(input, allowedOrigins, now) {
    if (!input || typeof input !== "object")
        return null;
    const touch = input;
    const landing = parseHttpUrl(touch.landingPage);
    const timestamp = Date.parse(clean(touch.capturedAt, 35));
    if (!landing || !allowedOrigins.has(landing.origin) || !Number.isFinite(timestamp) ||
        timestamp > now + 60_000 || now - timestamp > ATTRIBUTION_TTL_MS)
        return null;
    const normalized = createTouch(landing.href, clean(touch.referrer, 2000), timestamp);
    for (const key of UTM_KEYS)
        normalized[key] = clean(touch[key]);
    for (const key of CLICK_KEYS)
        normalized[key] = touch[key] === true;
    return normalized;
}
export function allowedPage(value, allowedOrigins) {
    const page = parseHttpUrl(value);
    return page && allowedOrigins.has(page.origin) ? page : null;
}
export function resolveAttribution(input, page, referrer, allowedOrigins, now = Date.now()) {
    const state = input && typeof input === "object" ? input : null;
    const lastTouch = validTouch(state?.lastTouch, allowedOrigins, now) ?? (page && createTouch(page.href, referrer, now));
    if (!lastTouch)
        return null;
    const candidate = validTouch(state?.firstTouch, allowedOrigins, now);
    const firstTouch = candidate && candidate.capturedAt <= lastTouch.capturedAt ? candidate : lastTouch;
    return { firstTouch, lastTouch };
}
