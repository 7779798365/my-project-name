<!--
SYNC IMPACT REPORT
- Version: 0.0.0 -> 1.0.0
- Change: Replaced non-compliant, project-specific constitution with a new, standardized template.
- Added Principles:
  - Principle 1: Spec-Driven Development (SDD)
  - Principle 2: Quality and Testing
  - Principle 3: Security First
  - Principle 4: Clear and Concise Documentation
- Templates Checked:
  - ✅ .specify/templates/plan-template.md
  - ✅ .specify/templates/spec-template.md
  - ✅ .specify/templates/tasks-template.md
- Follow-up TODOs: None
-->
# Project Constitution: my-project-name

- **Version**: `1.0.0`
- **Ratification Date**: `2025-12-07`
- **Last Amended**: `2025-12-07`

## 1. Governance

This document outlines the core principles governing the "my-project-name" project. Amendments require a consensus review and result in a version increment according to semantic versioning rules (MAJOR for breaking changes, MINOR for new principles, PATCH for clarifications).

## 2. Core Principles

### Principle 1: Spec-Driven Development (SDD)

**Rule**: All development MUST begin with a clear specification (`spec.md`), architectural plan (`plan.md`), and task breakdown (`tasks.md`). Changes must trace back to these documents.

**Rationale**: This ensures clarity, alignment, and a documented history of decisions, reducing ambiguity and wasted effort.

### Principle 2: Quality and Testing

**Rule**: All new features MUST be accompanied by automated tests. All code MUST pass linting and static analysis checks before being merged.

**Rationale**: To maintain a high-quality, stable, and maintainable codebase, preventing regressions and ensuring reliability.

### Principle 3: Security First

**Rule**: All code and dependencies MUST be developed and configured with security as a primary consideration. Never hardcode secrets or sensitive information.

**Rationale**: To protect project integrity and user data by proactively identifying and mitigating vulnerabilities.

### Principle 4: Clear and Concise Documentation

**Rule**: All architectural decisions MUST be recorded in ADRs. All public APIs and complex logic MUST be documented. Prompt History Records (PHRs) MUST be created for every agent interaction.

**Rationale**: To ensure the project is understandable, maintainable, and accessible to current and future contributors.
