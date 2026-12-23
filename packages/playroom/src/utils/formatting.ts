import { parse } from '@babel/parser';
import * as babel from 'prettier/plugins/babel';
import * as estree from 'prettier/plugins/estree';
import * as postcss from 'prettier/plugins/postcss';
import * as prettier from 'prettier/standalone';

import type { CursorPosition } from '../contexts/StoreContext';

import { insertAtCursor } from './cursor';

interface CodeWithCursor {
  code: string;
  cursor: CursorPosition;
}

export const isMac = () => Boolean(navigator.platform.match('Mac'));

const runPrettier = async ({
  code,
  cursorOffset,
}: {
  code: string;
  cursorOffset: number;
}) => {
  try {
    return await prettier.formatWithCursor(code, {
      cursorOffset,
      parser: 'babel',
      plugins: [babel, estree, postcss],
    });
  } catch {
    return null;
  }
};

export const positionToCursorOffset = (
  code: string,
  { line, ch }: CursorPosition,
) =>
  code.split('\n').reduce((pos, currLine, index) => {
    if (index < line) {
      return pos + currLine.length + 1;
    } else if (index === line) {
      return pos + ch;
    }
    return pos;
  }, 0);

export const cursorOffsetToPosition = (
  code: string,
  cursorOffset: number,
): CursorPosition => {
  const substring = code.slice(0, cursorOffset);
  const line = substring.split('\n').length - 1;
  const indexOfLastLine = substring.lastIndexOf('\n');

  return {
    line,
    ch: cursorOffset - indexOfLastLine - 1,
  };
};

const wrapJsx = (code: string) => `<>\n${code}\n</>`;

interface SourceRange {
  start: number;
  end: number;
}

// Prettier preserves lines inside template literals, strings and block
// comments verbatim, so the wrapping indent was never added to them.
// Unindenting those lines would change string values, so collect their
// ranges and leave them alone. The exception is embedded languages
// (styled-jsx, css/graphql/etc. tagged templates), where Prettier does
// reindent the contents relative to the surrounding code, so those lines
// must be unindented like any other line.
const EMBEDDED_TEMPLATE_TAGS = new Set([
  'css',
  'styled',
  'createGlobalStyle',
  'keyframes',
  'graphql',
  'gql',
  'html',
  'md',
  'markdown',
]);

interface AstNode {
  type?: string;
  start?: number;
  end?: number;
  [key: string]: unknown;
}

const getTagName = (tag: unknown): string | undefined => {
  if (!tag || typeof tag !== 'object') {
    return undefined;
  }
  const { type, name, object } = tag as AstNode & { name?: string };
  if (type === 'Identifier') {
    return name;
  }
  if (type === 'MemberExpression' || type === 'CallExpression') {
    return getTagName(object ?? (tag as AstNode).callee);
  }
  return undefined;
};

const getVerbatimRanges = (code: string): SourceRange[] => {
  try {
    const ast = parse(code, { sourceType: 'script', plugins: ['jsx'] });
    const ranges: SourceRange[] = (ast.comments || []).flatMap(
      ({ start, end }) =>
        typeof start === 'number' && typeof end === 'number'
          ? [{ start, end }]
          : [],
    );

    const visit = (node: unknown, embedded = false): void => {
      if (!node || typeof node !== 'object') {
        return;
      }
      if (Array.isArray(node)) {
        node.forEach((child) => visit(child, embedded));
        return;
      }
      const { type, start, end } = node as AstNode;

      if (
        type === 'TemplateElement' &&
        !embedded &&
        typeof start === 'number' &&
        typeof end === 'number'
      ) {
        ranges.push({ start, end });
      }
      if (
        type === 'StringLiteral' &&
        typeof start === 'number' &&
        typeof end === 'number'
      ) {
        ranges.push({ start, end });
      }

      // Embedded template contents are reindented by Prettier, but
      // expressions interpolated into them are regular code again.
      if (type === 'TemplateLiteral') {
        const { quasis, expressions } = node as AstNode;
        visit(quasis, embedded);
        visit(expressions, false);
        return;
      }
      if (type === 'TaggedTemplateExpression') {
        const { tag, quasi } = node as AstNode;
        const tagName = getTagName(tag);
        visit(tag, false);
        visit(quasi, Boolean(tagName && EMBEDDED_TEMPLATE_TAGS.has(tagName)));
        return;
      }
      if (type === 'JSXElement') {
        const openingElement = (node as AstNode).openingElement as
          | AstNode
          | undefined;
        const elementName = (openingElement?.name as AstNode | undefined)?.name;
        Object.values(node).forEach((child) =>
          visit(child, embedded || elementName === 'style'),
        );
        return;
      }

      Object.values(node).forEach((child) => visit(child, embedded));
    };
    visit(ast.program);

    return ranges;
  } catch {
    return [];
  }
};

// Removes `<>\n`  and `\n</>` and unindents the two spaces due to the wrapping
const unwrapJsx = (code: string) => {
  if (!code.startsWith('<>\n')) {
    // Single-line: just remove wrapper tags
    return {
      code: code.slice(2).replace(/<\/>;?\n?$/, ''),
      unindentedLines: new Set<number>(),
    };
  }

  // Multi-line: remove indentation, then unwrap
  const verbatimRanges = getVerbatimRanges(code);
  const unindentedLines = new Set<number>();
  let offset = 0;
  const lines = code.split('\n').map((line, index) => {
    const lineStart = offset;
    offset += line.length + 1;

    const isVerbatim = verbatimRanges.some(
      ({ start, end }) => start < lineStart && lineStart < end,
    );
    if (index > 0 && line.startsWith('  ') && !isVerbatim) {
      unindentedLines.add(index);
      return line.slice(2);
    }
    return line;
  });

  return { code: lines.join('\n').slice(3, -5), unindentedLines };
};

// Handles running prettier, ensuring multiple root level JSX values are valid
// by wrapping the code in <>{code}</> then finally removing the layer of indentation
// all while maintaining the cursor position.
export const formatCode = async ({
  code,
  cursor,
}: CodeWithCursor): Promise<CodeWithCursor> => {
  // Since we're automatically adding a line due to the wrapping we need to
  // remove one
  const WRAPPED_LINE_OFFSET = 1;
  // Since we are wrapping we need to "unindent" the cursor one level , i.e two spaces.
  const WRAPPED_INDENT_OFFSET = 2;

  const wrappedCode = wrapJsx(code);

  const currentCursorPosition = positionToCursorOffset(wrappedCode, {
    line: cursor.line + WRAPPED_LINE_OFFSET,
    ch: cursor.ch,
  });

  const formatResult = await runPrettier({
    code: wrappedCode,
    cursorOffset: currentCursorPosition,
  });

  if (formatResult === null) {
    // Return inputs if formatting error occurs.
    return {
      code,
      cursor,
    };
  }

  const { code: formattedCode, unindentedLines } = unwrapJsx(
    formatResult.formatted,
  );
  const position = cursorOffsetToPosition(
    formatResult.formatted,
    formatResult.cursorOffset,
  );

  const isMultiLine = formatResult.formatted.startsWith('<>\n');
  // Only lines that were actually unindented shift the cursor. Lines inside
  // template literals, strings and comments keep their original column.
  const cursorLineWasUnindented =
    !isMultiLine || unindentedLines.has(position.line);

  return {
    code: formattedCode,
    cursor: {
      line: position.line - (isMultiLine ? WRAPPED_LINE_OFFSET : 0),
      ch: cursorLineWasUnindented
        ? Math.max(0, position.ch - WRAPPED_INDENT_OFFSET)
        : position.ch,
    },
  };
};

export const formatAndInsert = async ({
  code,
  cursor,
  snippet,
}: {
  code: string;
  cursor: CursorPosition;
  snippet: string;
}): Promise<CodeWithCursor> => {
  const { line, ch } = cursor;
  const snippetLines = snippet.split('\n');
  const lastLineOfSnippet = snippetLines[snippetLines.length - 1];
  const updatedCursor =
    snippetLines.length === 1
      ? { line, ch: ch + lastLineOfSnippet.length }
      : {
          line: line + snippetLines.length - 1,
          ch: lastLineOfSnippet.length,
        };
  const newCode = insertAtCursor({
    code,
    cursor,
    snippet,
  });

  return formatCode({
    code: newCode,
    cursor: updatedCursor,
  });
};

export const formatForInsertion = async ({
  code,
  cursor,
}: CodeWithCursor): Promise<CodeWithCursor> => {
  const snippet =
    '<AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz0123456789 />';
  const { code: formattedCode, cursor: formattedCursor } =
    await formatAndInsert({
      code,
      snippet,
      cursor,
    });

  return {
    code: formattedCode.replace(snippet, ''),
    cursor: formattedCursor,
  };
};
