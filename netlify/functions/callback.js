exports.handler = async (event) => {
  const { code } = event.queryStringParameters || {}
  if (!code) return { statusCode: 400, body: 'Missing code' }

  const res = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      client_id: process.env.OAUTH_CLIENT_ID,
      client_secret: process.env.OAUTH_CLIENT_SECRET,
      code,
    }),
  })
  const data = await res.json()
  const token = data.access_token

  const html = token
    ? `<script>
        window.opener.postMessage(
          'authorization:github:success:${JSON.stringify({ token, provider: 'github' })}',
          '*'
        )
        window.close()
       </script>`
    : `<script>
        window.opener.postMessage('authorization:github:error:auth failed', '*')
        window.close()
       </script>`

  return { statusCode: 200, headers: { 'Content-Type': 'text/html' }, body: html }
}
