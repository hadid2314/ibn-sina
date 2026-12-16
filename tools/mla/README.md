# MLA content map extraction

The GMC MLA content map (September 2026 update) is supplied by the editor as a PDF and not committed here.
`ex3.py` reads its text lines with pdfplumber (one call per page range), `parse_app.py` and `parse_az.py` join wrapped lines
(a vertical gap under 8 pt means the same entry) and write `systems.json` (Appendix A) and `az_parsed.json` (Domain 5 and 6 A-Z lists).
`gen.py` writes `src/content/mla/contentMap.ts`. `pmap.py` is OUR grouping of presentations by system; the content map does not make one.

Checks made on 2026-12-16: 429 conditions in Appendix A and 429 in the A-Z list; six differ only in spelling between the two lists
(the A-Z spelling is used, the Appendix A wording is kept as `appendixWording`); 220 presentations. The 43 gastroenterology conditions
and 21 presentations used by the gastro explorer are unchanged from the earlier web version.
