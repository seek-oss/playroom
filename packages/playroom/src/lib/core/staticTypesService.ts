import getStaticTypes from './getStaticTypes.ts';
import type { PlayroomOptions } from './options.ts';

export type StaticTypes = Record<string, Record<string, string[]>>;

export interface StaticTypesService {
  get(): Promise<StaticTypes>;
  update(changedFiles: string[]): Promise<{ changed: boolean }>;
  dispose(): void;
}

export const createStaticTypesService = (
  playroomConfig: Pick<
    PlayroomOptions,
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
    // Re-parses everything regardless of which files changed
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
