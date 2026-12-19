# Git Workflow

## Branches

- **`main`** — production branch. The live site at https://andonganyung.github.io/Digitech-Globals/ deploys from here automatically on every push.
- **`backup/pre-update-*`** — archived history snapshots of the site before major updates. Do not commit to these. They exist only as a rollback point.
- **`feature/<name>`** — create a new branch from `main` for each new feature or change.

## Working on a new feature

```bash
# 1. Make sure main is up to date
git checkout main
git pull origin main

# 2. Create and switch to a feature branch
git checkout -b feature/<short-name>

# 3. Make your changes, then commit
git add -A
git commit -m "Describe what you changed"

# 4. Push the feature branch to GitHub
git push -u origin feature/<short-name>

# 5. Open a Pull Request on GitHub to merge feature/<name> into main
#    https://github.com/Andonganyung/Digitech-Globals/pull/new/feature/<short-name>
```

## After the PR is merged

- Delete the local feature branch: `git branch -d feature/<name>`
- Delete the remote feature branch: `git push origin --delete feature/<name>`
- Pull the updated main: `git checkout main && git pull origin main`

## Rolling back to a backup

```bash
# View available backups
git branch --list "backup/*"

# Roll back main to a backup (creates a new commit on top of main)
git checkout main
git pull origin main
git merge --no-ff backup/pre-update-20261219-135031
git push origin main
```

## Notes

- Never force-push to `main`.
- Never commit to `backup/*` branches.
- The live site auto-deploys from `main` via `.github/workflows/deploy.yml`.
- Local clone: `C:\Users\Andong\Previous-Digitech-Packages\Digitech-Globals`
