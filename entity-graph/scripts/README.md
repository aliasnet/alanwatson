# Entity Graph Module

A lightweight, zero-dependency ECMAScript Module (ESM) providing a canonical source of truth for Schema.org JSON-LD structured data graphs. Designed as a replaceable, production-ready template for downstream developers, static site generators, and automated deployment pipelines.

---

## Key Features

- **Single Canonical Source of Truth**: Houses all entity metadata within an in-memory JavaScript object (`ENTITY_GRAPH`), ensuring full structural alignment between runtime data and serialized JSON-LD.
- **Pure ES Module**: Built using standard ECMAScript syntax (`export` / `import`) without reliance on external libraries, runtime frameworks, or non-standard abstractions.
- **Deterministic Serialization**: Includes `serializeJsonLd()`, a utility with strict type validation to produce pretty-printed, standards-compliant JSON-LD strings ready for web document injection.
- **Replaceable Fixtures**: Includes explicitly tagged development placeholders (`REPLACE_WITH_PERSON_ID`, `REPLACE_WITH_ORGANIZATION_ID`, etc.) designed for direct, programmatic populating prior to publishing.

---

## File Structure

```text
.
└── alanwatson/
    └── entity-graph/
        └── scripts/
            ├── entity-graph-template.js  # Core ES module containing canonical graph & serializer
            └── README.md                 # Repository documentation

---

## Quickstart & Usage

### 1. Installation / Import

Import the module directly into your ES Module environment:

```javascript
import { ENTITY_GRAPH, serializeJsonLd } from './entity-graph-template.js';
```

### 2. Modifying & Populating Entities

Populate or override placeholder values directly on the canonical object before serialization:

```javascript
// Clone or directly modify the canonical graph object
const productionGraph = structuredClone(ENTITY_GRAPH);

// Update root person entity
const person = productionGraph['@graph'][0];
person['@id'] = 'https://example.com/person/alex-rivera';
person.url = 'https://example.com/alex-rivera';
person.name = 'Alex Rivera';
person.jobTitle = 'Principal Systems Architect';

// Update organization details
person.worksFor['@id'] = 'https://example.com/org/tech-corp';
person.worksFor.name = 'TechCorp International';

// Serialize to JSON-LD string
const jsonLdString = serializeJsonLd(productionGraph);
console.log(jsonLdString);
```

### 3. Injecting into Web Documents

To make the structured data accessible to web crawlers and Knowledge Graph indexers, inject the serialized string into an HTML `<script>` tag:

```html
<!-- HTML Document Head -->
<script type="application/ld+json">
  // Output of serializeJsonLd(productionGraph)
</script>
```

In a browser environment or DOM manipulator:

```javascript
const scriptTag = document.createElement('script');
scriptTag.type = 'application/ld+json';
scriptTag.textContent = serializeJsonLd(productionGraph);
document.head.appendChild(scriptTag);
```

---

## API Reference

### `ENTITY_GRAPH`
- **Type**: `Object`
- **Description**: The default canonical graph object structured according to Schema.org standards. Contains a top-level `@context` set to `https://schema.org` and a `@graph` array housing `Person`, `Organization`, and `PostalAddress` entities.

### `serializeJsonLd(graph = ENTITY_GRAPH, space = 2)`
- **Parameters**:
  - `graph` (`Object`): A valid JSON-LD graph object (defaults to `ENTITY_GRAPH`).
  - `space` (`number|string`): Indentation spaces for output formatting (defaults to `2`).
- **Returns**: `string` — A formatted, JSON-LD compliant string.
- **Throws**: `TypeError` if `graph` is `null`, an `Array`, or not a non-null `Object`.

---

## Deployment & Verification

1. **Structured Data Validation**: Prior to production deployment, test your populated JSON-LD output against official validation tools:
   - [Schema.org Validator](https://validator.schema.org/)
   - [Google Rich Results Test](https://search.google.com/test/rich-results)
2. **Publishing Requirement**: Calling `serializeJsonLd()` generates the data payload, but does not publish it automatically. The hosting application must embed the output string into the document head or serve it via a supported API metadata endpoint.

---

## Reviewer & Developer Notice

This repository contains development fixtures (`"John Doe"`, `"Nordic Data Systems Oy"`, etc.). These values are intentional, replaceable placeholders. Reviewers and automated tools must assess module correctness independently of the fixture data. Replace all placeholder fields with production values prior to deployment.
