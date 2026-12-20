import type { Node, NodeWithoutIndent } from "./node/node.ts";
import type { BaseLine } from "./base.ts";

export type Line =
  & BaseLine
  & {
    section: {
      /** section number */
      number: number;

      /** `true` if section start line */
      start: boolean;

      /** `true` if section end line */
      end: boolean;
    };
  }
  & ({
    /** appears only when it was a title line */
    title?: true;
  } | {
    codeBlock: CodeBlock;
  } | {
    tableBlock: TableBlock;
  } | {
    helpfeel: Helpfeel;
  } | {
    cli: Cli;
  } | {
    /** Only present for numbered lists */
    numberList?: {
      /** Length of the number */
      digit: number;
    };

    /** Only present for lines containing a formula */
    formulaLine?: true;

    /** Only present when images are arranged side by side */
    numberOfImages?: number;

    /** Only present for quotations */
    quoteLine?: true;

    /** Nodes contained inside */
    get nodes(): Node | NodeWithoutIndent[];
  });

/**  the type which represents a line in a block */
export interface Block {
  /** the number of indents */
  indent: number;

  /** is the start line of this block */
  start: boolean;

  /** is the end line of this block */
  end: boolean;
}

/**  the type which represents a line in a code block */
export interface CodeBlock extends Block {
  /** the language of the code block */
  lang: string;

  /** the file name of the code block */
  filename: string;

  hasCursor: boolean;
}

/**  the type which represents a line in a table block */
export interface TableBlock extends Block {
  /** the title of the table block */
  title: string;

  /** cells included in the present line */
  cells: string[];
}

/** Helpfeel notation */
export interface Helpfeel {
  prefix: "?";

  /** Helpfeel body text */
  entry: string;
}

/** Command Line notation */
export interface Cli {
  prefix: "$" | "%";

  /** Command Line body text */
  command: string;
}
