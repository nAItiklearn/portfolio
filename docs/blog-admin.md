# Blog editor setup

The private editor is available at `/admin/blogs`. Blog posts are stored in
`content/blogs.json`; every create, edit, or delete is committed to the `main`
branch of `nAItiklearn/portfolio`. If the Vercel project is connected to that
repository, the commit triggers a deployment; otherwise deploy the latest
commit from Vercel after publishing.

## Server secret

Set `BLOG_SESSION_SECRET` in Vercel's project environment variables for
Production and Preview. Generate a unique value with:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

Keep the value private and use the same value for each environment where an
admin session should remain valid. Never use a `NEXT_PUBLIC_` prefix.

## GitHub access

Create a fine-grained personal access token for the `nAItiklearn/portfolio`
repository only, with **Contents: Read and write** permission. Sign in at
`/admin/blogs` using the GitHub account `nAItiklearn` and that token. The editor
encrypts the token into a seven-day, HTTP-only, secure-in-production cookie; it
does not save the token in the repository or browser storage. Revoke the token
in GitHub to end access.

The editor accepts Markdown for the post body. Raw HTML is not enabled in the
public renderer.
