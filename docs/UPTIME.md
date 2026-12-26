# Uptime check

`.github/workflows/uptime.yml` asks the live site for a few pages every ten
minutes: the home page, the contact page, the guide index, the German home page,
the sitemap and one server route (`/api/admin/leads`, which must refuse with 401).

- A page counts as down only after three tries, 30 seconds apart.
- When something is down, the workflow opens one issue titled **Site is down**
  with the label `uptime`, assigned to the owner. GitHub emails the assignee.
  While that issue is open no second one is opened.
- When every page answers again, the workflow closes the issue with a comment.
- If the Vercel firewall challenges the runner, the page is not counted as down:
  the site is answering, the check just cannot see the page.

GitHub runs scheduled workflows late when it is busy, so a notice can arrive
ten to thirty minutes after the site went down. For a faster or phone alert,
add an outside monitor; this check needs no account and costs nothing.

To add a page, add a line to `checks` in the workflow: path, expected status,
and a piece of text the answer must contain (`-` for none). To try it by hand,
run the workflow from the Actions tab ("Run workflow").
