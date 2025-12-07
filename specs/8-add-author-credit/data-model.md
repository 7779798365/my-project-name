# Data Model: Add Author Credit to Footer

This document outlines the key data entities relevant to the "Add Author Credit to Footer" feature.

## Entity Relationship Diagram

A high-level conceptual view of the entities and their relationships.

```mermaid
graph TD
    A[Docusaurus Site] -->|Contains| B(Footer Component);
    B -->|Displays| C(Copyright String);
```

## Entity Descriptions

### 1. Footer Component

- **Description**: The bottom section of the Docusaurus site, containing copyright information, links, and potentially author credits.
- **Attributes**:
  - `style` (String): Styling (e.g., 'dark', 'light').
  - `links` (Array): Navigation links within the footer.
  - `copyright` (String): The text displayed as the copyright notice.
- **Relationships**:
  - Part of the **Docusaurus Site**.
  - Displays a **Copyright String**.

### 2. Copyright String

- **Description**: The text content of the copyright notice, which will be modified to include the author's credit.
- **Attributes**:
  - `content` (String): The full text of the copyright (e.g., "Copyright © {year} ... Built with Docusaurus. MADE BY MUHAMMAD MOOSA").
- **Relationships**:
  - Displayed by the **Footer Component**.
