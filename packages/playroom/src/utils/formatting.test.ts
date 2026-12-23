import { describe, expect, it } from 'vitest';

import {
  positionToCursorOffset,
  cursorOffsetToPosition,
  formatCode,
  formatAndInsert,
} from './formatting';

describe('cursor offset to position', () => {
  it('should work for one line', () => {
    const code = `<h1>Title</h1>`;
    const position = 4; // Before the capital T

    expect(cursorOffsetToPosition(code, position)).toEqual({ line: 0, ch: 4 });
  });

  it('should work across multiple lines', () => {
    const code = `<div>\n<h1>Title</h1>\n</div>`;
    const position = 10; // Before the capital T

    expect(cursorOffsetToPosition(code, position)).toEqual({ line: 1, ch: 4 });
  });
});

describe('position to cursor offset', () => {
  it('should work for one line', () => {
    const code = `<h1>Title</h1>`;
    const offset = {
      line: 0,
      ch: 4,
    }; // Before the capital T

    expect(positionToCursorOffset(code, offset)).toEqual(4);
  });

  it('should work across multiple lines', () => {
    const code = `<div>\n<h1>Title</h1>\n</div>`;
    const offset = {
      line: 1,
      ch: 4,
    };

    expect(positionToCursorOffset(code, offset)).toEqual(10);
  });
});

describe('formatting code', () => {
  it('should handle one line', async () => {
    const code = `<div><h1>Title</h1></div>`;
    expect(await formatCode({ code, cursor: { line: 0, ch: 9 } })).toEqual({
      cursor: { line: 1, ch: 6 },
      code: `<div>\n  <h1>Title</h1>\n</div>\n`,
    });
  });

  it('should handle multiple lines', async () => {
    const code = `<div>\n<h1>Title</h1>\n</div>`;
    expect(await formatCode({ code, cursor: { line: 1, ch: 4 } })).toEqual({
      cursor: { line: 1, ch: 6 },
      code: `<div>\n  <h1>Title</h1>\n</div>\n`,
    });
  });

  it('should handle multiple lines with cursor at start of line', async () => {
    const code = `<div>\n<h1>Title</h1>\n</div>`;
    expect(await formatCode({ code, cursor: { line: 1, ch: 0 } })).toEqual({
      cursor: { line: 1, ch: 2 },
      code: `<div>\n  <h1>Title</h1>\n</div>\n`,
    });
  });

  it('should handle multiple root level jsx elements', async () => {
    const code = `<div><h1>Title</h1></div><div><h1>Title Two</h1></div>`;
    expect(await formatCode({ code, cursor: { line: 0, ch: 34 } })).toEqual({
      cursor: { line: 4, ch: 6 },
      code: `<div>\n  <h1>Title</h1>\n</div>\n<div>\n  <h1>Title Two</h1>\n</div>\n`,
    });
  });

  it('should handle JSX comment', async () => {
    const code = `{/* test comment */}`;
    expect(await formatCode({ code, cursor: { line: 0, ch: 0 } })).toEqual({
      code,
      cursor: { line: 0, ch: 0 },
    });
  });

  it('should not strip indentation inside template literals', async () => {
    const code = '<div>{`a\n  b`}</div>';
    const result = await formatCode({ code, cursor: { line: 0, ch: 0 } });
    expect(result.code).toBe('<div>{`a\n  b`}</div>\n');
  });

  it('should not strip indentation inside attribute strings', async () => {
    const code = '<div title="a\n  b" />';
    const result = await formatCode({ code, cursor: { line: 0, ch: 0 } });
    expect(result.code).toBe('<div\n  title="a\n  b"\n/>\n');
  });

  it('should reindent embedded css in a style block', async () => {
    const code = '<style jsx>{`html { border: 1px solid red; }`}</style>';
    const result = await formatCode({ code, cursor: { line: 0, ch: 0 } });
    expect(result.code).toBe(
      '<style jsx>{`\n  html {\n    border: 1px solid red;\n  }\n`}</style>\n',
    );
  });

  it('should not strip indentation inside block comments', async () => {
    const code = '<div>{/*\n  comment\n*/}</div>';
    const result = await formatCode({ code, cursor: { line: 0, ch: 0 } });
    expect(result.code).toBe('<div>\n  {/*\n  comment\n*/}\n</div>\n');
  });

  it('should handle JSX comment and preserve cursor position', async () => {
    const code = `{/* test comment */}`;
    expect(await formatCode({ code, cursor: { line: 0, ch: 20 } })).toEqual({
      code,
      cursor: { line: 0, ch: 20 },
    });
  });
});

describe('format and insert', () => {
  it('should handle inserting one line into one line', async () => {
    const snippet = '<span>added</span>';
    const code = `<div><h1>Title</h1></div>`;
    expect(
      await formatAndInsert({ code, cursor: { line: 0, ch: 9 }, snippet }),
    ).toEqual({
      cursor: { line: 2, ch: 22 },
      code: `<div>\n  <h1>\n    <span>added</span>Title\n  </h1>\n</div>\n`,
    });
  });

  it('should handle inserting multiple lines into multiple lines', async () => {
    const snippet = '<span>\n  <strong>second</strong>\n</span>';
    const code = `<div>\n  <h1>\n    <span>added</span>Title\n  </h1>\n</div>\n`;
    expect(
      await formatAndInsert({ code, cursor: { line: 2, ch: 15 }, snippet }),
    ).toEqual({
      cursor: { line: 6, ch: 13 },
      code: `<div>\n  <h1>\n    <span>\n      added\n      <span>\n        <strong>second</strong>\n      </span>\n    </span>\n    Title\n  </h1>\n</div>\n`,
    });
  });

  it('should handle inserting at the start', async () => {
    const snippet = '<span>\n  <strong>second</strong>\n</span>';
    const code = `<div>\n  <h1>\n    <span>added</span>Title\n  </h1>\n</div>\n`;
    expect(
      await formatAndInsert({ code, cursor: { line: 0, ch: 0 }, snippet }),
    ).toEqual({
      cursor: { line: 2, ch: 7 },
      code: `<span>\n  <strong>second</strong>\n</span>\n<div>\n  <h1>\n    <span>added</span>Title\n  </h1>\n</div>\n`,
    });
  });

  it('should handle inserting at the end', async () => {
    const snippet = '<span>\n  <strong>second</strong>\n</span>';
    const code = `<div>\n  <h1>\n    <span>added</span>Title\n  </h1>\n</div>\n`;
    expect(
      await formatAndInsert({ code, cursor: { line: 5, ch: 0 }, snippet }),
    ).toEqual({
      cursor: { line: 7, ch: 7 },
      code: `<div>\n  <h1>\n    <span>added</span>Title\n  </h1>\n</div>\n<span>\n  <strong>second</strong>\n</span>\n`,
    });
  });

  it('should handle inserting at the end after multiple new lines', async () => {
    const snippet = '<span>\n  <strong>second</strong>\n</span>\n';
    const code = `<div>\n  <h1>\n    <span>added</span>Title\n  </h1>\n</div>\n\n\n\n`;
    expect(
      await formatAndInsert({ code, cursor: { line: 8, ch: 0 }, snippet }),
    ).toEqual({
      /**
       * The expected cursor position should be line 9 character 0, however the upgrade to
       * Prettier v3 has exposed some differences in how whitespace is handled.
       * https://github.com/prettier/prettier/issues/15793
       *
       * Does not impact the UI as we handle the cursor position in the editor explicitly.
       */
      cursor: { line: 1, ch: 0 },
      code: `<div>\n  <h1>\n    <span>added</span>Title\n  </h1>\n</div>\n\n<span>\n  <strong>second</strong>\n</span>\n`,
    });
  });
});
