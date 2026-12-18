import type { PlayroomConfig } from '../index.ts';

import {
  type ResolvedPlayroomOptions,
  resolveOptions,
} from './core/options.ts';

export type ResolvedPlayroomConfig = PlayroomConfig &
  ResolvedPlayroomOptions &
  Required<Pick<PlayroomConfig, 'port' | 'openBrowser'>>;

export default (config: PlayroomConfig): ResolvedPlayroomConfig => ({
  port: 9000,
  openBrowser: true,
  ...resolveOptions(config, process.cwd()),
});
