# Data Model: Docusaurus Frontend Setup

This document outlines the key data entities relevant to the "Docusaurus Frontend Setup" feature.

## Entity Relationship Diagram

A high-level conceptual view of the entities and their relationships.

```mermaid
graph TD
    A[Docusaurus Site] -->|Contains| B(Documentation Page);
    C(Markdown File) -->|Generates| B;
```

## Entity Descriptions

### 1. Docusaurus Site

- **Description**: Represents the overall static website project, including all configurations, custom components, and assets.
- **Attributes**:
  - `docusaurus.config.js`: The main configuration file defining site metadata, plugins, presets, and theme configuration.
  - `package.json`: Defines project dependencies (React, Docusaurus) and scripts (`start`, `build`).
  - `sidebars.js`: Defines the structure of the navigation sidebar.
- **Relationships**:
  - Contains many **Documentation Pages**.

### 2. Documentation Page

- **Description**: A single content page within the Docusaurus site.
- **Attributes**:
  - `path` (String): The URL route for the page (e.g., `/intro`).
  - `content` (HTML): The rendered HTML content of the page.
- **Relationships**:
  - Is generated from one **Markdown File**.

### 3. Markdown File

- **Description**: A source file in the `textbook_chapters/` directory containing the raw chapter content.
- **Attributes**:
  - `filename` (String): The name of the file (e.g., `01_intro_physical_ai.md`).
  - `content` (String): The raw Markdown text.
- **Relationships**:
  - Generates one **Documentation Page**.
