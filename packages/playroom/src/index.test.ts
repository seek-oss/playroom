import { describe, expect, it } from 'vitest';

import { compressParams, decompressParams } from './index';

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
});
