import type { ResolvedPlayroomOptions } from './core/options.ts';

export type ClientConfig = Pick<
  ResolvedPlayroomOptions,
  | 'title'
  | 'baseUrl'
  | 'paramType'
  | 'storageKey'
  | 'widths'
  | 'exampleCode'
  | 'frameSettings'
  | 'iframeSandbox'
  | 'defaultVisibleThemes'
  | 'defaultVisibleWidths'
  | 'defaultEditorPosition'
>;

export const toClientConfig = ({
  title,
  baseUrl,
  paramType,
  storageKey,
  widths,
  exampleCode,
  frameSettings,
  iframeSandbox,
  defaultVisibleThemes,
  defaultVisibleWidths,
  defaultEditorPosition,
}: ResolvedPlayroomOptions): ClientConfig => ({
  title,
  baseUrl,
  paramType,
  storageKey,
  widths,
  exampleCode,
  frameSettings,
  iframeSandbox,
  defaultVisibleThemes,
  defaultVisibleWidths,
  defaultEditorPosition,
});
