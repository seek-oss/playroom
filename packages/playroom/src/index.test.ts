import lzString from 'lz-string';
import { describe, expect, it } from 'vitest';

import { compressParams, decompressParams } from './index';

const encodeParams = (params: unknown) =>
  lzString.compressToEncodedURIComponent(JSON.stringify(params));

describe('decompressParams', () => {
  it('round-trips compressed params', () => {
    const param = compressParams({ code: '<Button />', title: 'Example' });

    expect(decompressParams(param)).toEqual({
      code: '<Button />',
      title: 'Example',
    });
  });

  it('returns no params for a malformed share link instead of throwing', () => {
    expect(decompressParams('not-a-valid-param!!!')).toEqual({});
    expect(decompressParams('')).toEqual({});
    expect(decompressParams(null)).toEqual({});
  });

  it('returns no params for a truncated share link', () => {
    const param = compressParams({ code: '<Button>Save</Button>' });

    expect(
      decompressParams(param.slice(0, Math.floor(param.length / 2))),
    ).toEqual({});
  });

  it('drops fields with the wrong type instead of returning them', () => {
    expect(decompressParams(encodeParams({ code: 123 }))).toEqual({});
    expect(decompressParams(encodeParams({ code: { x: 1 } }))).toEqual({});
    expect(decompressParams(encodeParams({ code: ['<Button />'] }))).toEqual(
      {},
    );
    expect(
      decompressParams(encodeParams({ title: { x: 1 }, theme: 42 })),
    ).toEqual({});
    expect(decompressParams(encodeParams({ editorHidden: 'false' }))).toEqual(
      {},
    );
  });

  it('drops non-array themes and widths', () => {
    expect(
      decompressParams(encodeParams({ themes: 'dark', widths: '1320' })),
    ).toEqual({});
  });

  it('keeps valid fields and array entries alongside invalid ones', () => {
    const param = encodeParams({
      code: '<Button />',
      title: 123,
      themes: [123, 'dark', null],
      widths: ['320', 768, null, 'Fit to window'],
      editorHidden: true,
    });

    expect(decompressParams(param)).toEqual({
      code: '<Button />',
      themes: ['dark'],
      widths: [768, 'Fit to window'],
      editorHidden: true,
    });
  });
});
