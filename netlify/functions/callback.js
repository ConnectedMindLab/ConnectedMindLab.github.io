exports.handler = async (event) => {
  const { code } = event.queryStringParameters || {}

  if (!code) {
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'text/html' },
      body: '<body><h1>Error: no code</h1></body>',
    }
  }

  let data
  try {
    const res = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        client_id: process.env.OAUTH_CLIENT_ID,
        client_secret: process.env.OAUTH_CLIENT_SECRET,
        code,
      }),
    })
    data = await res.json()
  } catch (err) {
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'text/html' },
      body: `<body><h1>Fetch error</h1><pre>${err.message}</pre></body>`,
    }
  }

  const token = data.access_token

  if (!token) {
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'text/html' },
      body: `<body><h1>No token</h1><pre>${JSON.stringify(data, null, 2)}</pre></body>`,
    }
  }

  const msg = JSON.stringify({ token, provider: 'github' })

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'text/html' },
    body: `<!doctype html><html><body>
<script>
(function() {
  var message = 'authorization:github:success:' + ${JSON.stringify(msg)};
  if (window.opener) {
    window.opener.postMessage(message, '*');
    window.close();
  } else {
    document.getElementById('status').textContent = 'opener not found — ' + message;
  }
})();
</script>
<p id="status">Processing...</p>
</body></html>`,
  }
}
