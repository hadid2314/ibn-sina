declare module "@citation-js/core" {
  export class Cite {
    constructor(data: unknown);
    static async(data: unknown): Promise<Cite>;
    data: Array<Record<string, unknown>>;
    format(
      type: "bibliography" | "citation" | "data" | "bibtex",
      options?: Record<string, unknown>,
    ): string;
  }
}
declare module "@citation-js/plugin-csl";
declare module "@citation-js/plugin-bibtex";
