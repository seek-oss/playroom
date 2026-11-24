import type { ClientConfig } from './lib/clientConfig';
import type { StaticTypes } from './lib/core/staticTypesService';

declare global {
  const __PLAYROOM_GLOBAL__CONFIG__: ClientConfig;
  const __PLAYROOM_GLOBAL__STATIC_TYPES__: StaticTypes;

  interface Window {
    __playroomConfig__: ClientConfig;
  }
}
