export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/json') {
      const data = {
        message: 'Hello from Cloudflare Workers!',
        method: request.method,
        path: url.pathname,
        query: Object.fromEntries(url.searchParams),
        timestamp: new Date().toISOString(),
      };
      return new Response(JSON.stringify(data, null, 2), {
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }

    if (url.pathname === '/time') {
      return new Response(`当前时间: ${new Date().toISOString()}`, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }

    if (url.pathname === '/fetch') {
      const res = await fetch('https://httpbin.org/get');
      const body = await res.text();
      return new Response(body, {
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }

    const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>Workers 示例</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 640px; margin: 40px auto; padding: 0 16px; }
    a { color: #2563eb; }
  </style>
</head>
<body>
  <h1>👋 Hello from Cloudflare Workers</h1>
  <ul>
    <li><a href="/json">/json</a> — 返回请求信息 JSON</li>
    <li><a href="/time">/time</a> — 返回当前时间</li>
    <li><a href="/fetch">/fetch</a> — 演示 fetch 外部 API</li>
  </ul>
</body>
</html>`;

    return new Response(html, {
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  },
};