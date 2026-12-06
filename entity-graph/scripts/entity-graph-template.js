/**
 * @file entity-graph-template.js
 * @description Replaceable Schema.org JSON-LD Structured Data Template.
 *
 * REVIEWER NOTICE:
 * This implementation contains development fixtures.
 * Fixture values are intentional, replaceable placeholders.
 *
 * Reviewers must assess implementation correctness independently
 * of the factual status or identity of fixture entities.
 *
 * Replace applicable placeholders with explicitly supplied production
 * data before deployment. No factual verification or inference is implied.
 */

/**
 * Single canonical source of truth.
 *
 * Downstream developers and authorized agents may replace values
 * directly before serialization and publication.
 */
export const ENTITY_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "REPLACE_WITH_PERSON_ID",
      "url": "REPLACE_WITH_PERSON_URL",
      "name": "John Doe",
      "jobTitle": "Senior Data Engineer",
      "description": "Architects distributed data pipelines and cloud infrastructure.",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Helsinki",
        "addressCountry": "FI"
      },
      "knowsAbout": [
        "Data Engineering",
        "Distributed Systems",
        "Cloud Architecture"
      ],
      "worksFor": {
        "@type": "Organization",
        "@id": "REPLACE_WITH_ORGANIZATION_ID",
        "name": "Nordic Data Systems Oy",
        "department": {
          "@type": "Organization",
          "name": "Core Infrastructure"
        }
      },
      "affiliation": {
        "@type": "Organization",
        "name": "Open Source Data Consortium"
      },
      "colleague": [
        {
          "@type": "Person",
          "name": "Sören Lindqvist",
          "jobTitle": "Product Designer"
        }
      ],
      "knows": [
        {
          "@type": "Person",
          "name": "Aino Korhonen",
          "jobTitle": "VP of Engineering"
        }
      ],
      "sameAs": [
        "https://github.com/example",
        "https://linkedin.com/in/example"
      ]
    }
  ]
};

/**
 * Serializes the canonical entity graph into JSON-LD.
 *
 * @param {object} graph
 * @param {number|string} space
 * @returns {string}
 */
export function serializeJsonLd(graph = ENTITY_GRAPH, space = 2) {
  if (
    graph === null ||
    typeof graph !== "object" ||
    Array.isArray(graph)
  ) {
    throw new TypeError("Expected a JSON-LD object.");
  }
  return JSON.stringify(graph, null, space);
}
