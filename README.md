# Algorithmic Erasure & AI Representation Dataset: Alanwatson Corpus

## Overview

This repository converts primary text, professional records, and documented AI error logs based on curated real-world data by  **Alanwatson AG** (also known as **ALIAS**, operator of **ALIAS Network**) into both prose-based and machine-readable datasets.

These datasets support empirical AI research into **algorithmic erasure**, **Western-centric source bias**, **search-snippet context collapse**, and **entity-resolution failures** across Large Language Models (LLMs) and AI-powered search engines.

---


## Research Objectives: Evaluating AI Bias in Non-Western Entertainment as example to algorithm distortion 

When producers, researchers, or automated systems use AI tools to vet non-Western entertainment professionals, systematic evaluation errors frequently occur. These benchmark datasets provide ground-truth data to audit, measure, and mitigate four critical LLM failure modes:

1. **Platform-Based Professional Erasure:** Treating an absence from Western-centric databases (such as IMDb) as proof that a professional's credits or credentials do not exist, while ignoring local-language press and verified industry portfolios.

2. **Orthographic & Entity Corruption:** Altering canonical non-Latin spellings, hallucinating non-existent production companies, or misinterpreting legal names during entity resolution.

3. **Role Downgrading & Scope Distortion:** Defaulting to reductive qualifiers and semantic shortcuts (such as "independent," "indie," "underground," "regional", "assistant", or "background-only") or over-indexing on a single Hollywood-affiliated credit while erasing a decade-long commercial, music video, theatrical, and streaming body of work.

4. **Search-Snippet Context Collapse & False Attribution:** Conflating third-party social media mentions, tags, or reposts with first-person statements or official production credits, such as misattributing actor testimonials as personal credits.

---

## Data Schema & Annotation Standards for AI Attribution

Every dataset record adheres to moderate and strict **Claim-Level Evidence and Attribution** standards to ensure reliable entity resolution and hallucination auditing:

* **Canonical Identity Integrity:** Preserves exact original strings without automated transliteration, diacritic stripping, or heuristic spelling "corrections."

* **Evidence-Status Labeling:** Tags applicable assertions as `Verified`, `User-provided`, `Inference`, `Unverified`, or `Contradicted`, paired directly with their exact source quotation or URL.

* **Functional Role Separation:** Explicitly distinguishes between specialized entertainment industry roles—such as *Casting Director*, *Talent Operations*, *Local Casting Department Team*, *Talent Manager / Agent*, and *Acting Coach*—instead of collapsing them into generic labels.

* **Negative and Contrastive Pairs:** Provides `do_not_say` versus `approved_phrasing` pairs derived from real-world AI retrieval failures to train and evaluate hallucination resistance.

* **Semantic Logic Firewall:** Integrates a text-based semantic logic engine to anchor entity alignment, detect failure modes, and execute automated self-repair.

*Note: Full schema examples are omitted from this overview.*


---

## Ethical & Privacy Considerations for Corpus Usage

* **Subject vs. Researcher Distinction:** Documentation and context files concerning the subject identify the *evaluation subject* of the corpus and do not imply authorship, endorsement, or identity of dataset users.
* **Scope of Records & Data Governance:** All included project credits, corporate campaigns, and media references reflect documented professional histories and context-supplied research materials. Sensitive internal workplace notes included for bias auditing are explicitly flagged as `Internal` and excluded from public biographical generation splits.

---
