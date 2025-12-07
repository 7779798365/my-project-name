# Data Model: Textbook Content Expansion

This document outlines the key data entities relevant to the "Textbook Content Expansion" feature.

## Entity Relationship Diagram

A high-level conceptual view of the entities and their relationships.

```mermaid
graph TD
    A[Chapter] -->|Comprises| B(Content Section);
    C(Textbook) -->|Contains| A;
```

## Entity Descriptions

### 1. Chapter

- **Description**: Represents a single, self-contained chapter of the textbook. This feature specifically deals with modifying Chapter 1 and creating Chapter 2.
- **Attributes**:
  - `chapter_number` (Integer): The sequential number of the chapter (e.g., 1, 2).
  - `title` (String): The full title of the chapter (e.g., "History of Robotics").
  - `file_path` (String): The Markdown file path (e.g., `textbook_chapters/01_intro_physical_ai.md`).
- **Relationships**:
  - Comprises multiple **Content Sections**.

### 2. Content Section

- **Description**: A logical sub-division within a chapter, providing focused discussion on a specific topic. This includes new sub-sections for Chapter 1 and the various sections that will make up Chapter 2.
- **Attributes**:
  - `heading` (String): The title of the section (e.g., "Early Automata").
  - `content` (String): The Markdown text of the section.
- **Relationships**:
  - Belongs to one **Chapter**.
