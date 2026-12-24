# Security policy

## What the site is

The site is a set of static pages served by GitHub Pages. It has no accounts, no server code and no database. Your progress is saved only in your own browser, and the offline mode uses a service worker that caches the site's own files.

## Supported versions

Only the live site and the `main` branch are supported. Older saved copies and the offline download file are updated when you refresh or download them again.

## Reporting a problem

Please **don't** report security problems in a public issue.

Report them privately through GitHub instead:

1. Open the repository's **Security** tab.
2. Choose **Report a vulnerability**, or go straight to the [private report form](https://github.com/d1v4nchik/DPBusinessManagement/security/advisories/new).
3. Describe the problem, the page it affects and the steps to reproduce it.

You'll get a reply on the report as soon as possible. Once a fix is live, the report can be made public, with credit to you if you'd like.

## Useful reports

- A way to run scripts on the site or change what other people see
- A way for the site to read data it shouldn't, or send data anywhere
- A problem with the offline service worker that serves the wrong or harmful files

Mistakes in the notes themselves aren't security problems. Please send those as a [correction](https://github.com/d1v4nchik/DPBusinessManagement/issues/new?template=correction.yml).
