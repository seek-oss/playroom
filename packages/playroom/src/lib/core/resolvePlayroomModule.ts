import { fileURLToPath } from 'node:url';

export const resolvePlayroomModule = (specifier: string) =>
  fileURLToPath(import.meta.resolve(specifier));
