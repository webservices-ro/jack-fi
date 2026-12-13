# Agent permissions

This document defines the repository's working agreement for coding agents. Runtime restrictions are configured in `.codex/config.toml`; this document does not override host, organization, or sandbox policy.

## Allowed without additional approval

Agents may:

- Read files inside this repository, except when doing so would unnecessarily expose secrets.
- Create and edit files inside this repository when required by the user's request.
- Run local, non-destructive inspection commands.
- Run existing build, formatting, linting, and test commands that do not access external services.
- Inspect Git status and diffs without changing Git history or branches.
- Create temporary build output through existing repository scripts.

## Requires explicit user approval

Agents must ask immediately before they:

- Access the network or an external service.
- Install, remove, or upgrade dependencies.
- Read from or write to a location outside this repository.
- Commit, amend, tag, push, pull, merge, rebase, or otherwise change Git history or branches.
- Run deployment or publication commands, including `npm run deploy` and `npm run deploy:theme`.
- Create, modify, or delete GitHub releases, remote assets, workflows, secrets, or repository settings.
- Change plugin or theme versions when the requested version or bump type is not explicit.
- Delete files, release artifacts, user work, or other material data.
- Run a command that could affect a live WordPress installation, database, or production environment.

Approval for one action does not authorize later actions. For example, approval to build a release does not authorize committing, pushing, or deploying it.

## Prohibited

Agents must not:

- Print, transmit, commit, or copy secrets from `.env` files, credentials, tokens, private keys, or production data.
- Disable or bypass the sandbox, approval checks, branch protections, security controls, or this repository's agent guidance.
- Use destructive Git commands such as `git reset --hard` or discard unrelated user changes unless the user explicitly requests the exact operation and target.
- Upload repository contents or sensitive data to third-party services without explicit authorization.
- Claim that a build, package, deployment, or release succeeded without verifying the relevant command and output.

## Repository boundaries

- Writable scope: this repository only.
- Command network access: disabled by default.
- Web search, connectors, remote plugins, goals, and multi-agent delegation: disabled by the project configuration.
- Generated plugin distributions and release archives should be created through the repository scripts instead of edited manually.

If an instruction conflicts with a stricter system, organization, or sandbox policy, the stricter policy wins. If the safe scope is unclear, stop before making the consequential change and ask the user.
