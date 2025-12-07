# Quickstart: Chapter 1 Generation

This document provides a guide to implementing and validating the "Chapter 1 Generation" feature.

## Prerequisites

- The feature specification (`spec.md`) has been reviewed.
- The implementation plan (`plan.md`) has been approved.

## Implementation Flow

The implementation for this feature is driven by a task list.

1.  **Generate Tasks**: If `tasks.md` does not already exist, run the `/sp.tasks` command to generate the detailed task list based on the specification and plan.

    ```
    /sp.tasks
    ```

2.  **Execute Implementation**: Run the `/sp.implement` command to begin executing the tasks in `tasks.md`. The agent will perform the content generation as described in the tasks.

    ```
    /sp.implement
    ```

## Validation

Once the implementation is complete, the generated chapter can be validated as follows:

1.  **Locate the Artifact**: The generated chapter will be located at `textbook_chapters/01_intro_physical_ai.md`.
2.  **Review against Success Criteria**:
    - Manually review the content to ensure it is coherent, academically sound, and covers all required topics (Physical AI, Embodiment, Moravec's Paradox).
    - Use a Markdown linter or preview tool to verify the formatting is correct and there are no errors.
    - Confirm the tone and style match the principles outlined in the project's GIAIC Constitution.
