# Deploying your own copy

This app is a static website: `pnpm build` produces plain files in `dist/`,
and any static host can serve them. This guide covers two free hosts for a
small group of players: [GitHub Pages](#github-pages) (short) and GitLab Pages
(the rest of the guide). Both serve the site over HTTPS, which phones need for
GPS.

## GitHub Pages

`.github/workflows/deploy.yml` runs `pnpm check`, then builds the site and
publishes it on every push to `feat/german-translation` (the branch pull
requests are merged into). The site address comes from the repository:
`https://<owner>.github.io/<repository>/`. For a custom domain, set the
repository variable `SITE_URL` to its address.

Once per repository, in its GitHub settings:

1. **Actions**: on a fork, GitHub doesn't run workflows until you allow it:
   open the **Actions** tab and enable them.
2. **Settings → Pages → Build and deployment → Source**: choose
   **GitHub Actions**.
3. **Settings → Environments → github-pages → Deployment branches and tags**:
   allow `feat/german-translation`, and no other branch. `master` only mirrors
   the original project, and its own copy of the workflow would publish the
   original version whenever `master` is synced; with this rule that run stops
   at the deploy step.
4. Optional, for game rooms: **Settings → Secrets and variables → Actions →
   Variables**: add the five `PUBLIC_FIREBASE_*` variables (see
   [Game rooms](README.md#game-rooms-optional) in the README). In Firebase,
   add `<owner>.github.io` under **Authentication → Settings → Authorized
   domains**.
5. **Actions → Deploy to GitHub Pages → Run workflow** (or push to the
   branch). When it is done, the address is shown in the run and under
   **Settings → Pages**.

## Status (GitLab Pages)

**Ready in this repository**

- `.gitlab-ci.yml` runs `pnpm check` (lint, formatting, types, tests), then
  builds the site and publishes it to GitLab Pages on every push to the
  default branch. A failing check stops the deploy. Merge requests get the
  check and a build, nothing is published.
- `astro.config.mjs` takes the site address from GitLab (`CI_PAGES_URL`), so
  it works with either Pages address style
  (`https://<user>.gitlab.io/JetLagHideAndSeek/` or a "unique domain" like
  `https://jetlaghideandseek-<id>.gitlab.io/`). There is no username in the code.
- App icons, share previews (Open Graph / Twitter) and the install manifest
  point to your site, not the original one.
- The original author's analytics (Google Analytics and Microsoft Clarity) are
  only included when building the original site. Your deployment has no
  trackers unless you add your own IDs (see [Optional settings](#optional-settings)).

**Missing: you do these by hand**

1. [Create a GitLab account and project](#1-create-a-gitlab-account-and-project)
2. [Push the code to GitLab](#2-push-the-code-to-gitlab)
3. [Check the Pages settings](#3-check-the-pages-settings)
4. Optional, for game rooms: [create a Firebase project](#4-optional-firebase-for-game-rooms)

**In progress**

- Game rooms: creating a room, invite link / QR code, the lobby (players,
  teams, play area) and live questions and answers work with the Firebase
  project from step 4. Timers, seeker locations and the end-of-game check come
  next. Without Firebase the Room tab offers sharing the game as a link.

## What you don't need

- **No server of your own.** The browser talks directly to free public
  services:
    - OpenStreetMap Overpass (map data for questions)
    - Photon by komoot (place search)
    - CARTO (map tiles)
    - for game rooms only: your own Firebase project (step 4)
- **No GitHub account.** GitLab alone is enough.
- **No paid plans.** GitLab Free and Firebase's free Spark plan cover a small
  group of players.

## 1. Create a GitLab account and project

1. Sign up at <https://gitlab.com/users/sign_up>.
2. GitLab may ask you to verify your account (phone number or card) before
   pipelines can run on its shared runners. This is normal for new accounts
   and costs nothing.
3. Create a project: **New project → Create blank project**.
    - Project name: `JetLagHideAndSeek`. Keep this name: it becomes the path
      of your site.
    - Visibility: your choice. Private works too; see step 3 for who can open
      the site.
    - Untick "Initialize repository with a README" so the project is empty.

## 2. Push the code to GitLab

The `upstream` remote of this checkout is the original project on GitHub (for
pulling updates), and `origin` is your own copy on GitHub. Keep both, and add
GitLab as another remote.

1. Commit your work first. The pipeline builds whatever is committed on the
   default branch.
2. Add the remote and push. Replace `<user>` with your GitLab username or group:

    ```bash
    git remote add gitlab https://gitlab.com/<user>/JetLagHideAndSeek.git
    git push gitlab main
    ```

    This pushes your `main` branch, which becomes the project's default
    branch. Git asks you to sign in. Use a
    [personal access token](https://gitlab.com/-/user_settings/personal_access_tokens)
    with the `write_repository` scope as the password, or set up an SSH key.

3. Open **Build → Pipelines** in the project. The `pages` job takes a few
   minutes. When it is green, the site is live.

Later updates:

```bash
git push gitlab main
```

## 3. Check the Pages settings

Open **Deploy → Pages** in the project.

- **Your address** is shown there. Bookmark it and share it with your players.
- **Use unique domain**: when this is on (the default for new projects), the
  site is at `https://jetlaghideandseek-<id>.gitlab.io/`. When it is off, the
  site is at `https://<user>.gitlab.io/JetLagHideAndSeek/`. Either works,
  because the build reads the address from GitLab. If you change this setting,
  run the pipeline again (**Build → Pipelines → Run pipeline**) so links and
  icons use the new address.
- **Who can open the site**: in a public project the site is public. In a
  private project, go to **Settings → General → Visibility → Pages** to choose
  "Everyone" or "Only project members". With "Only project members", each
  player needs a GitLab account added to the project.

## Optional settings

Set these as CI/CD variables under **Settings → CI/CD → Variables**, then run
the pipeline again.

| Variable            | What it does                                                                                                 |
| ------------------- | ------------------------------------------------------------------------------------------------------------ |
| `SITE_URL`          | Overrides the site address, e.g. `https://hideandseek.example.com` for a custom domain. Normally not needed. |
| `PUBLIC_GA_ID`      | Your own Google Analytics measurement ID (`G-…`). Leave unset for no analytics.                              |
| `PUBLIC_CLARITY_ID` | Your own Microsoft Clarity project ID. Leave unset for no session recording.                                 |

If you add analytics, your players' data goes to that service: tell them.

## 4. Optional: Firebase for game rooms

Game rooms use Firebase (by Google) as the backend: Firebase stores the room
and keeps everyone in sync, and its security rules decide who may read and
change what. You don't run a server: the website talks to Firebase directly.

1. Set up the Firebase project as described under
   [Game rooms](README.md#game-rooms-optional) in the README (project, web
   app, Anonymous sign-in, Realtime Database, rules from
   `database.rules.json`).
2. **Authentication → Settings → Authorized domains**: add your Pages domain
   (e.g. `jetlaghideandseek-<id>.gitlab.io` or `<user>.gitlab.io`).
3. In GitLab, **Settings → CI/CD → Variables**: add the five
   `PUBLIC_FIREBASE_*` variables from the README with the values of your web
   app's `firebaseConfig`. They are not secret (they end up in the website),
   so they don't need to be masked.
4. Run the pipeline again (**Build → Pipelines → Run pipeline**). The Room tab
   then offers "Create room".

Free limits (Spark plan) are far above what a few players use. Firebase Cloud
Functions are not needed and would require a paid plan.

## Pulling updates from the original project

On `main`:

```bash
git fetch upstream
git merge upstream/master
git push gitlab main
```

## Troubleshooting

- **Pipeline is stuck or won't start**: verify your account (step 1.2), then
  check **Settings → CI/CD → Runners** to make sure instance runners are enabled.
- **The site shows 404**: the first deployment can take a few minutes to
  appear. Check that the `pages` job ran on the default branch.
- **The page loads but has no styles or a blank map**: the build used the
  wrong address. Run the pipeline again after changing Pages settings, or set
  `SITE_URL`.
- **The `check` job fails**: run `pnpm check` locally. It runs the same lint,
  formatting, type and test checks.
