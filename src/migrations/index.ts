import * as migration_20261212_130550_baseline from './20261212_130550_baseline';
import * as migration_20261212_130727_reference_redesign from './20261212_130727_reference_redesign';
import * as migration_20261212_135001_melora_match from './20261212_135001_melora_match';

export const migrations = [
  {
    up: migration_20261212_130550_baseline.up,
    down: migration_20261212_130550_baseline.down,
    name: '20261212_130550_baseline',
  },
  {
    up: migration_20261212_130727_reference_redesign.up,
    down: migration_20261212_130727_reference_redesign.down,
    name: '20261212_130727_reference_redesign',
  },
  {
    up: migration_20261212_135001_melora_match.up,
    down: migration_20261212_135001_melora_match.down,
    name: '20261212_135001_melora_match'
  },
];
