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

  const content = JSON.stringify({ token, provider: 'github' })
  const successMsg = `authorization:github:success:${content}`

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'text/html' },
    body: `<!doctype html><html><body>
<script>
(function() {
  function receiveMessage(e) {
    if (e.data === 'authorizing:github') {
      window.opener.postMessage(${JSON.stringify(successMsg)}, e.origin);
    }
  }
  window.addEventListener('message', receiveMessage, false);
  window.opener.postMessage('authorizing:github', '*');
})();
</script>
<p>Authenticating...</p>
</body></html>`,
  }
}
