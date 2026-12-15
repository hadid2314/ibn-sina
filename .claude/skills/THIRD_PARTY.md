# Third-party skills

Vendored copies, so every Claude Code session in this repo has them. Update by re-copying from upstream at a newer commit.

| Skill | Upstream | Commit | Licence | Network use |
|---|---|---|---|---|
| impeccable (v4.13.16) | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) `.claude/skills/impeccable` | b8550a60eb2a | Apache 2.0 | `scripts/impeccable` downloads its rendering engine on first use, checked against `engine-checksums.txt`. Upstream also offers `/plugin marketplace add pbakaus/impeccable`. |
| frontend-design | [anthropics/skills](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | c82f95bc9d46 | Apache 2.0 | None. |
| citation-management | [K-Dense-AI/claude-scientific-writer](https://github.com/K-Dense-AI/claude-scientific-writer/tree/main/scientific_writer/.claude/skills/citation-management) | 9820740d2528 | MIT | Scripts query public metadata APIs only: Crossref, DataCite, PubMed E-utilities, PMC ID converter, OpenAlex, arXiv, Google Scholar. Optional `NCBI_API_KEY` from the environment. No uploads. These verify titles and identifiers; they cannot tell whether a passage supports a medical claim. |

Project skills (written for this project, from the Ibn Sina kit): `atlas-motion`, `nice-check`, `pathophys-check`, `backrefs`.
None of these skills can give clinical sign-off.
