import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

import { findUpSync } from 'find-up';

import type { EditorPosition } from '../../index.ts';

export interface PlayroomOptions {
  components: string;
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
  baseUrl?: string;
  paramType?: 'hash' | 'search';
  iframeSandbox?: string;
  // eslint-disable-next-line @typescript-eslint/consistent-type-imports
  reactDocgenTypescriptConfig?: import('react-docgen-typescript').ParserOptions;
  defaultVisibleThemes?: string[];
  defaultVisibleWidths?: number[];
  defaultEditorPosition?: EditorPosition;
}

export type ResolvedPlayroomOptions = PlayroomOptions &
  Required<
    Pick<PlayroomOptions, 'cwd' | 'storageKey' | 'paramType' | 'baseUrl'>
  >;

const getGitBranch = (): string | null => {
  try {
    return execSync('git branch --show-current').toString().trim();
  } catch {
    return null;
  }
};

const generateStorageKey = () => {
  const packageJsonPath = findUpSync('package.json');
  if (!packageJsonPath) {
    throw new Error("Unable to find 'package.json'");
  }

  const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf8')) as {
    name?: string;
  };
  const packageName = packageJson?.name || null;
  const branchName = getGitBranch();

  const packageLabel = packageName ? `package:${packageName}` : null;
  const branchLabel = branchName ? `branch:${branchName}` : null;

  return ['playroom', packageLabel, branchLabel].filter(Boolean).join('__');
};

export const resolveOptions = <Options extends PlayroomOptions>(
  { storageKey, cwd, ...restOptions }: Options,
  defaultCwd: string,
): Options & ResolvedPlayroomOptions =>
  ({
    storageKey: storageKey || generateStorageKey(),
    baseUrl: '',
    paramType: 'hash',
    ...restOptions,
    cwd: cwd ?? defaultCwd,
  }) as Options & ResolvedPlayroomOptions;
