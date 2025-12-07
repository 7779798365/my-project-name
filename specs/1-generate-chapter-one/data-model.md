# Data Model: Chapter 1 Generation

This document outlines the key data entities relevant to the "Chapter 1 Generation" feature, as extracted from the feature specification.

## Entity Relationship Diagram

A high-level conceptual view of the entities and their relationships.

```mermaid
graph TD
    A[Constitution] -->|Governs| B(Chapter);
```

## Entity Descriptions

### 1. Chapter

- **Description**: Represents a single, self-contained chapter of the textbook.
- **Attributes**:
  - `chapter_number` (Integer): The sequential number of the chapter (e.g., 1).
  - `title` (String): The full title of the chapter (e.g., "The Marriage of Bit and Atom: Foundations of Physical AI").
  - `content` (String): The full Markdown content of the chapter.
- **Relationships**:
  - Governed by one **Constitution**.

### 2. Constitution

- **Description**: Represents the set of guiding principles, rules, and constraints that all generated content must follow. It is a singleton entity within the project context.
- **Attributes**:
  - `version` (String): The semantic version of the constitution document (e.g., "1.0.0").
  - `principles` (Array of Principle): A list of the core principles (e.g., Spec-Driven Development, Quality and Testing).
- **Relationships**:
  - Governs many **Chapters**.
