export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const key = decodeURIComponent(url.pathname.slice(1));

    // 根目录 或 以 / 结尾的目录路径 → 403
    if (key === "" || key.endsWith("/")) {
      return forbiddenPage();
    }

    const object = await env.BUCKET.get(key);

    if (object === null) {
      // 无扩展名路径视作目录 → 403；其余 → 404
      const looksLikeDir = !key.includes(".");
      return looksLikeDir ? forbiddenPage() : notFoundPage();
    }

    const headers = new Headers();
    object.writeHttpMetadata(headers);
    headers.set("etag", object.httpEtag);
    headers.set("Cache-Control", "public, max-age=3600");

    return new Response(object.body, {
      status: 200,
      headers,
    });
  },
};

function forbiddenPage() {
  const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>403 Forbidden</title>
<style>
  body{font-family:system-ui,sans-serif;margin:40px;color:#333}
  h1{font-size:24px;font-weight:normal;margin:0 0 8px}
  hr{border:none;border-top:1px solid #ccc;margin:16px 0}
  p{font-size:16px;color:#666}
</style>
</head>
<body>
  <h1>403 Forbidden</h1>
  <hr>
  <p>禁止访问该目录</p>
</body>
</html>`;

  return new Response(html, {
    status: 403,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

function notFoundPage() {
  const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>404 Not Found</title>
<style>
  body{font-family:system-ui,sans-serif;margin:40px;color:#333}
  h1{font-size:24px;font-weight:normal;margin:0 0 8px}
  hr{border:none;border-top:1px solid #ccc;margin:16px 0}
  p{font-size:16px;color:#666}
</style>
</head>
<body>
  <h1>404 Not Found</h1>
  <hr>
  <p>文件不存在</p>
</body>
</html>`;

  return new Response(html, {
    status: 404,
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}