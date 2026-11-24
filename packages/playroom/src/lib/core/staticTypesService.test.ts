import { resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

import getStaticTypes from './getStaticTypes.ts';
import { createStaticTypesService } from './staticTypesService.ts';

const config = {
  cwd: resolve(__dirname, '../../../../../fixtures/typescript'),
};

describe('createStaticTypesService', () => {
  it('should parse static types once and report unchanged updates', async () => {
    const service = createStaticTypesService(config);
    const staticTypes = await service.get();

    expect(staticTypes).toEqual(await getStaticTypes(config));
    expect(await service.get()).toBe(staticTypes);
    expect(await service.update([])).toEqual({ changed: false });
  });
});
