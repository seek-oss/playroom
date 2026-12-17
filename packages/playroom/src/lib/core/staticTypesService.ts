import type { PlayroomConfig } from '../../index.ts';

import getStaticTypes from './getStaticTypes.ts';

export type StaticTypes = Record<string, Record<string, string[]>>;

export interface StaticTypesService {
  get(): Promise<StaticTypes>;
  update(changedFiles: string[]): Promise<{ changed: boolean }>;
  dispose(): void;
}

export const createStaticTypesService = (
  playroomConfig: Pick<
    PlayroomConfig,
    'cwd' | 'typeScriptFiles' | 'reactDocgenTypescriptConfig'
  >,
): StaticTypesService => {
  let staticTypes: Promise<StaticTypes> | null = null;

  const get = () => {
    staticTypes ??= getStaticTypes(playroomConfig);
    return staticTypes;
  };

  return {
    get,
    // `update` currently re-parses everything regardless of which files changed.
    // In the future this interface will enable incremental type updates during
    // local development, but is unused for the time being.
    update: async () => {
      const previous = JSON.stringify(await get());
      staticTypes = getStaticTypes(playroomConfig);

      return { changed: JSON.stringify(await staticTypes) !== previous };
    },
    dispose: () => {
      staticTypes = null;
    },
  };
};
