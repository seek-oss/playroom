// Use a default import for better compatibility with ESM consumers
import lzString from 'lz-string';

import type { Widths } from './configModules/widths';

export type EditorPosition = 'left' | 'bottom';

export interface PlayroomConfig {
  components: string;
  outputPath: string;
  title?: string;
  themes?: string;
  widths?: number[];
  snippets?: string;
  scope?: string;
  typeScriptFiles?: string[];
  frameComponent?: string;
  frameSettings?: Array<{ id: string; label: string; defaultValue: boolean }>;
  exampleCode?: string;
  cwd?: string;
  storageKey?: string;
  port?: number;
  openBrowser?: boolean;
  webpackConfig?: () => void;
  baseUrl?: string;
  paramType?: 'hash' | 'search';
  iframeSandbox?: string;
  // eslint-disable-next-line @typescript-eslint/consistent-type-imports
  reactDocgenTypescriptConfig?: import('react-docgen-typescript').ParserOptions;
  defaultVisibleThemes?: string[];
  defaultVisibleWidths?: number[];
  defaultEditorPosition?: EditorPosition;
}

export type FrameSettingsValues = Record<string, boolean>;

export interface Snippet {
  group?: string;
  name: string;
  description?: string;
  code: string;
}

export type Snippets = Snippet[];

export interface CompressParamsOptions {
  code?: string;
  themes?: string[];
  widths?: Widths;
  theme?: string;
  title?: string;
  editorHidden?: boolean;
}

export const compressParams = ({
  code,
  themes,
  widths,
  theme,
  title,
  editorHidden,
}: CompressParamsOptions): string => {
  const data = JSON.stringify({
    ...(code ? { code } : {}),
    ...(themes && themes.length > 0 ? { themes } : {}),
    ...(widths && widths.length > 0 ? { widths } : {}),
    ...(theme ? { theme } : {}),
    ...(title ? { title } : {}),
    ...(editorHidden ? { editorHidden } : {}),
  });

  return lzString.compressToEncodedURIComponent(data);
};

export const decompressParams = (param: string | null) => {
  let parsed: Record<string, unknown> = {};

  if (param) {
    try {
      const decompressed = lzString.decompressFromEncodedURIComponent(param);
      const value: unknown = decompressed ? JSON.parse(decompressed) : null;

      if (value && typeof value === 'object' && !Array.isArray(value)) {
        parsed = value as Record<string, unknown>;
      }
    } catch {
      // A truncated or hand-edited share link should open an empty
      // playroom instead of crashing the whole app.
      parsed = {};
    }
  }

  // A hand-edited link can also decode to valid JSON with fields of the
  // wrong type (e.g. a numeric `code`), which would crash downstream
  // consumers expecting strings/arrays. Drop fields that don't match the
  // expected shape, keeping any valid siblings.
  const { code, title, widths, themes, theme, editorHidden } = parsed;

  const validThemes = Array.isArray(themes)
    ? themes.filter((value): value is string => typeof value === 'string')
    : [];
  const validWidths = Array.isArray(widths)
    ? widths.filter(
        (value): value is Widths[number] =>
          value === 'Fit to window' ||
          (typeof value === 'number' && Number.isFinite(value)),
      )
    : [];

  return {
    ...(typeof code === 'string' && code ? { code } : {}),
    ...(validThemes.length > 0 ? { themes: validThemes } : {}),
    ...(validWidths.length > 0 ? { widths: validWidths } : {}),
    ...(typeof theme === 'string' && theme ? { theme } : {}),
    ...(typeof title === 'string' && title ? { title } : {}),
    ...(editorHidden === true ? { editorHidden } : {}),
  };
};

export type ParamType = 'hash' | 'search';

export interface CreateUrlOptions {
  baseUrl?: string;
  code?: string;
  themes?: string[];
  widths?: Widths;
  paramType?: ParamType;
  title?: string;
  editorHidden?: boolean;
}

export const createUrl = ({
  baseUrl,
  code,
  themes,
  widths,
  title,
  editorHidden,
  paramType = 'hash',
}: CreateUrlOptions): string => {
  let path = '';

  if (code || themes || widths || title || editorHidden) {
    const compressedData = compressParams({
      code,
      themes,
      widths,
      title,
      editorHidden,
    });

    path = `${paramType === 'hash' ? '#' : ''}?code=${compressedData}`;
  }

  if (baseUrl) {
    const trimmedBaseUrl = baseUrl.replace(/\/$/, '');

    return `${trimmedBaseUrl}/${path}`;
  }

  return path;
};

export interface CreatePreviewUrlOptions {
  baseUrl?: string;
  code?: string;
  theme?: string;
  paramType?: ParamType;
  title?: string;
  editorHidden?: boolean;
}

export const createPreviewUrl = ({
  baseUrl,
  code,
  theme,
  title,
  editorHidden,
  paramType = 'hash',
}: CreatePreviewUrlOptions): string => {
  let path = '';

  if (code || theme || title || editorHidden) {
    const compressedData = compressParams({ code, theme, title, editorHidden });

    path = `/preview/${paramType === 'hash' ? '#' : ''}?code=${compressedData}`;
  }

  if (baseUrl) {
    const trimmedBaseUrl = baseUrl.replace(/\/$/, '');

    return `${trimmedBaseUrl}${path}`;
  }

  return path;
};
