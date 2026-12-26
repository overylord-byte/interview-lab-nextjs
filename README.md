# Interview Lab · Next.js

Practice routing and rendering with the Next.js App Router, TypeScript and plain CSS. The starter test renders a synchronous page in jsdom. Check server behavior against the running application.

## Start

Use Node.js 24 and npm. From the repository root, run `npm ci` to install the locked dependencies.

Run `npm run dev` and open [the home page](http://localhost:3000). Edit `app/page.tsx` and `app/globals.css`. Run `npm start` after a build to serve production output.

## Verify

```powershell
npm run typecheck
npm run lint
npm test
npm run build
```

Start with [the smoke test](tests/page.test.tsx). Replace the readiness check when the task changes the behavior it covers. Use `npm run test:watch` for feedback while editing.

## Start a task

Check `git status --short`. With a clean working tree, run `git switch -c task/my-exercise main` using a unique name. Keep `main` as the starter and keep each attempt on its own branch.

Add the prompt, success criteria and later the review to this README on the task branch. Preserve the setup commands. Keep confidential prompts and personal feedback local.
