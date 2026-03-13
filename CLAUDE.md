# CLAUDE.md

This file provides guidance for AI assistants (Claude and others) working with this repository.

## Repository Overview

This is a freshly initialized git repository. As of the initial documentation pass, no source code has been committed. This file will be updated as the project evolves.

- **Remote**: `http://local_proxy@127.0.0.1:45643/git/jack2300514-web/1`
- **Git identity**: Claude (`noreply@anthropic.com`)
- **Commit signing**: SSH-signed commits are enforced

## Git Configuration & Workflow

### Branch Naming

Feature branches for AI-assisted work follow this convention:

```
claude/<description>-<session-id>
```

Example: `claude/add-claude-documentation-l2f6B`

### Making Commits

All commits are SSH-signed automatically via the configured signing key. Standard commit workflow:

```bash
git add <files>
git commit -m "Short imperative summary

Optional longer explanation if needed."
git push -u origin <branch-name>
```

### Push Rules

- Always use `git push -u origin <branch-name>`
- The branch name **must** start with `claude/` — pushes to other branches will fail with HTTP 403
- On network failure, retry with exponential backoff: 2s → 4s → 8s → 16s (max 4 retries)

### Pull / Fetch

- Prefer fetching specific branches: `git fetch origin <branch-name>`
- For updates: `git pull origin <branch-name>`
- Apply the same exponential backoff retry policy on network failure

## Development Conventions

### General Principles

- **Minimal changes**: Only modify what is directly requested or clearly necessary
- **No over-engineering**: Avoid adding features, abstractions, or error handling for hypothetical future scenarios
- **No unnecessary comments**: Only add comments where logic is non-obvious
- **Security first**: Never introduce XSS, SQL injection, command injection, or other OWASP Top 10 vulnerabilities
- **Reversibility**: Prefer reversible actions; confirm with the user before destructive operations

### Code Quality

- Keep functions focused and small
- Prefer editing existing files over creating new ones
- Delete unused code rather than leaving it commented out or renamed
- Validate at system boundaries (user input, external APIs); trust internal code

### File Operations

- Read files before editing them
- Use precise targeted edits; avoid wholesale rewrites unless necessary
- Verify parent directories exist before creating new files

## Project Structure

*This section will be updated as the codebase grows.*

```
/
└── CLAUDE.md          # This file — AI assistant guidance
```

## Testing

*To be documented once a test framework is established.*

Typical pattern to follow:

```bash
# Run all tests
<test-command>

# Run a single test file
<test-command> <path/to/test>
```

Always run tests before pushing changes that affect logic.

## Build & Deployment

*To be documented once a build system is established.*

## Adding to This File

When the project gains:

- **A language/framework** — document the chosen stack, dependency manager, and setup steps
- **A test suite** — document how to run tests and where they live
- **A CI/CD pipeline** — document the pipeline stages and any required environment variables
- **Coding conventions** — document linting/formatting tools and how to run them
- **Environment configuration** — document required environment variables (never commit secrets)

Keep this file current as the project evolves. It is the primary reference for any AI assistant working in this repository.
