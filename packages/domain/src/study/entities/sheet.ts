import { Entity } from "@terramath/kernel";
import type { CourseContent, MethodContent, SheetBody, SheetId, SheetKind, SheetSummary } from "../types.ts";
import type { Notion, NotionFormat } from "./notion.ts";

/** What a sheet is made of. */
export type SheetProperties = { id: SheetId; notion: Notion; ownerId: string | null; body: SheetBody };

/** What a sheet shows of itself (`Sheet.format`): its notion and its content; its owner stays inside. */
export type SheetFormat = Omit<SheetProperties, "notion" | "ownerId" | "body"> & { notion: NotionFormat } & SheetBody;

/**
 * A sheet and the notion it belongs to. Without owner it belongs to the bank, shared by
 * everyone; with one, it is a private sheet, made on request for its owner.
 */
export class Sheet extends Entity<SheetProperties, SheetFormat> {
  private constructor(props: SheetProperties) {
    super(props);
  }

  get id(): SheetId {
    return this.props.id;
  }

  format(): SheetFormat {
    const { id, notion, body } = this.props;
    return { id, notion: notion.format(), ...body };
  }

  /** The sheet as a list shows it: its kind and its notion, not its content. */
  summary(): SheetSummary {
    return { id: this.id, kind: this.kind, notion: this.props.notion };
  }

  /** A sheet read from storage, where its content was validated when written. */
  static restore({ id, notion, ownerId, body }: SheetProperties): Sheet {
    return new Sheet({ id, notion, ownerId, body });
  }

  get kind(): SheetKind {
    return this.props.body.kind;
  }

  /** Shared by everyone, rather than private to its owner. */
  get isInBank(): boolean {
    return this.props.ownerId === null;
  }

  /**
   * Who may read it: anyone for a bank sheet, only its owner for a private one. A visitor
   * (`viewerId` null) reads the bank only.
   */
  isReadableBy(viewerId: string | null): boolean {
    return this.isInBank || this.props.ownerId === viewerId;
  }

  /** The paths of its texts that leave a formula open ("steps.2.detail"); empty when all close. */
  unclosedFormulas(): string[] {
    return unclosedFormulas(this.props.body.content);
  }
}

/** The order of the library: by notion title (French collation), then course before method. */
export function libraryOrder(a: SheetSummary, b: SheetSummary): number {
  return a.notion.format().title.localeCompare(b.notion.format().title, "fr") || kindRank(a.kind) - kindRank(b.kind);
}

const kindRank = (kind: SheetKind) => (kind === "course" ? 0 : 1);

/** Every text of a sheet's content, with its path ("steps.2.detail"). */
export function sheetTexts(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => sheetTexts(v, path ? `${path}.${i}` : String(i)));
  if (typeof value === "object" && value !== null)
    return Object.entries(value).flatMap(([k, v]) => sheetTexts(v, path ? `${path}.${k}` : k));
  return [];
}

/** The paths of the texts of some content that leave a formula open. */
export function unclosedFormulas(content: CourseContent | MethodContent): string[] {
  return sheetTexts(content)
    .filter(([, text]) => !closesFormulas(text))
    .map(([path]) => path);
}

/** Whether a text closes every formula it opens: an even number of unescaped `$`. */
export function closesFormulas(text: string): boolean {
  return (text.replace(/\\\$/g, "").match(/\$/g)?.length ?? 0) % 2 === 0;
}
