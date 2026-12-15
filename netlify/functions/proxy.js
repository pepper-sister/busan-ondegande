const ALLOWED_HOST = "apis.data.go.kr";
const ALLOWED_PATHS = [
  "/B551011/KorService2/locationBasedList2",
  "/6260000/RecommendedService/getRecommendedKr",
  "/6260000/FestivalService/getFestivalKr",
];

const json = (statusCode, body) => ({
  statusCode,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

export async function handler(event) {
  if (event.httpMethod !== "GET") return json(405, { error: "Method not allowed" });

  const rawKey = process.env.SERVICE_KEY || process.env.REACT_APP_SERVICE_KEY;
  if (!rawKey) return json(500, { error: "SERVICE_KEY is not configured" });

  const requestUrl = new URL(event.rawUrl);
  const target = requestUrl.searchParams.get("url");
  if (!target) return json(400, { error: "Missing 'url' parameter" });

  let targetUrl;
  try {
    targetUrl = new URL(target);
  } catch {
    return json(400, { error: "Invalid 'url' parameter" });
  }

  if (targetUrl.protocol !== "https:" || targetUrl.hostname !== ALLOWED_HOST || !ALLOWED_PATHS.includes(targetUrl.pathname)) {
    return json(403, { error: "Target not allowed" });
  }

  // 포털의 Encoding 키(%2B 등 포함)를 넣어도 이중 인코딩되지 않도록 한 번 디코딩
  let key = rawKey;
  try {
    key = decodeURIComponent(rawKey);
  } catch {}
  targetUrl.searchParams.set("serviceKey", key);

  try {
    const response = await fetch(targetUrl);
    return {
      statusCode: response.status,
      headers: { "Content-Type": response.headers.get("content-type") || "text/plain" },
      body: await response.text(),
    };
  } catch (err) {
    return json(502, { error: err.message });
  }
}
