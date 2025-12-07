# Data Model: Docusaurus Blog Setup

This document outlines the key data entities relevant to the "Docusaurus Blog Setup" feature.

## Entity Relationship Diagram

A high-level conceptual view of the entities and their relationships.

```mermaid
graph TD
    A[Docusaurus Site] -->|Contains| B(Blog Index Page);
    B -->|Lists| C(Blog Post);
    D(Markdown File) -->|Generates| C;
```

## Entity Descriptions

### 1. Blog Post

- **Description**: A single article within the blog section of the Docusaurus site.
- **Attributes**:
  - `title` (String): The title of the blog post.
  - `author` (String): The author of the blog post.
  - `date` (Date): The publication date of the post.
  - `tags` (Array of String): Categories or keywords associated with the post.
  - `slug` (String): URL-friendly identifier for the post.
  - `markdown_content` (String): The body of the blog post in Markdown format.
- **Relationships**:
  - Listed on the **Blog Index Page**.
  - Generated from a **Markdown File**.

### 2. Blog Index Page

- **Description**: The main landing page for the blog, displaying a list of all blog posts (or a paginated subset).
- **Attributes**:
  - `url` (String): The URL path to the blog index (e.g., `/blog`).
- **Relationships**:
  - Contains multiple **Blog Posts**.
