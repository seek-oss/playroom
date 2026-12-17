import { describe, expect, it } from 'vitest';

import { resolvePlayroomModule } from './resolvePlayroomModule.ts';
import { resolveUserModulePaths, resolveUserModules } from './userModules.ts';

describe('resolveUserModules', () => {
  it('should fall back to default modules when no user paths are configured', () => {
    expect(resolveUserModules({ components: './components' })).toEqual({
      __PLAYROOM_ALIAS__COMPONENTS__: {
        userPath: './components',
        defaultModule: null,
      },
      __PLAYROOM_ALIAS__SNIPPETS__: {
        userPath: undefined,
        defaultModule: resolvePlayroomModule('#defaultModules/snippets'),
      },
      __PLAYROOM_ALIAS__THEMES__: {
        userPath: undefined,
        defaultModule: resolvePlayroomModule('#defaultModules/themes'),
      },
      __PLAYROOM_ALIAS__FRAME_COMPONENT__: {
        userPath: undefined,
        defaultModule: resolvePlayroomModule('#defaultModules/FrameComponent'),
      },
      __PLAYROOM_ALIAS__USE_SCOPE__: {
        userPath: undefined,
        defaultModule: resolvePlayroomModule('#defaultModules/useScope'),
      },
    });
  });

  it('should include configured user paths', () => {
    const userModules = resolveUserModules({
      components: './components',
      snippets: './snippets',
      themes: './themes',
      frameComponent: './FrameComponent',
      scope: './useScope',
    });

    expect(Object.values(userModules).map(({ userPath }) => userPath)).toEqual([
      './components',
      './snippets',
      './themes',
      './FrameComponent',
      './useScope',
    ]);
  });
});

describe('resolveUserModulePaths', () => {
  const resolveUserPath = (userPath: string) => `/project/${userPath}`;

  it('should resolve user paths and fall back to default modules', () => {
    expect(
      resolveUserModulePaths(
        { components: 'components', themes: 'themes' },
        resolveUserPath,
      ),
    ).toEqual({
      __PLAYROOM_ALIAS__COMPONENTS__: '/project/components',
      __PLAYROOM_ALIAS__SNIPPETS__: resolvePlayroomModule(
        '#defaultModules/snippets',
      ),
      __PLAYROOM_ALIAS__THEMES__: '/project/themes',
      __PLAYROOM_ALIAS__FRAME_COMPONENT__: resolvePlayroomModule(
        '#defaultModules/FrameComponent',
      ),
      __PLAYROOM_ALIAS__USE_SCOPE__: resolvePlayroomModule(
        '#defaultModules/useScope',
      ),
    });
  });

  it('should throw when a module without a default is not configured', () => {
    expect(() =>
      resolveUserModulePaths({ components: '' }, resolveUserPath),
    ).toThrowErrorMatchingInlineSnapshot(
      `[Error: No module configured for __PLAYROOM_ALIAS__COMPONENTS__]`,
    );
  });
});
