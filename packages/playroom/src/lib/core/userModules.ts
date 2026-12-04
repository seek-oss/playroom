import type { PlayroomConfig } from '../../index.ts';

import { resolvePlayroomModule } from './resolvePlayroomModule.ts';

type UserModulesConfig = Pick<
  PlayroomConfig,
  'components' | 'snippets' | 'themes' | 'frameComponent' | 'scope'
>;

export interface UserModule {
  userPath?: string;
  defaultModule: string | null;
}

const userModuleAliases = {
  __PLAYROOM_ALIAS__COMPONENTS__: { configKey: 'components', default: null },
  __PLAYROOM_ALIAS__SNIPPETS__: {
    configKey: 'snippets',
    default: '#defaultModules/snippets',
  },
  __PLAYROOM_ALIAS__THEMES__: {
    configKey: 'themes',
    default: '#defaultModules/themes',
  },
  __PLAYROOM_ALIAS__FRAME_COMPONENT__: {
    configKey: 'frameComponent',
    default: '#defaultModules/FrameComponent',
  },
  __PLAYROOM_ALIAS__USE_SCOPE__: {
    configKey: 'scope',
    default: '#defaultModules/useScope',
  },
} satisfies Record<
  string,
  { configKey: keyof UserModulesConfig; default: string | null }
>;

export type UserModuleAlias = keyof typeof userModuleAliases;

export const resolveUserModules = (
  config: UserModulesConfig,
): Record<UserModuleAlias, UserModule> =>
  Object.fromEntries(
    Object.entries(userModuleAliases).map(([alias, module]) => [
      alias,
      {
        userPath: config[module.configKey],
        defaultModule: module.default
          ? resolvePlayroomModule(module.default)
          : null,
      },
    ]),
  ) as Record<UserModuleAlias, UserModule>;

export const resolveUserModulePaths = (
  config: UserModulesConfig,
  resolveUserPath: (userPath: string) => string,
): Record<UserModuleAlias, string> =>
  Object.fromEntries(
    Object.entries(resolveUserModules(config)).map(
      ([alias, { userPath, defaultModule }]) => {
        const resolvedPath = userPath
          ? resolveUserPath(userPath)
          : defaultModule;

        if (!resolvedPath) {
          throw new Error(`No module configured for ${alias}`);
        }

        return [alias, resolvedPath];
      },
    ),
  ) as Record<UserModuleAlias, string>;
