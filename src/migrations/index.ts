import * as migration_20260918_151419_initial from './20260918_151419_initial';
import * as migration_20261207_040417_content_model from './20261207_040417_content_model';
import * as migration_20261207_041000_seed_content from './20261207_041000_seed_content';

export const migrations = [
  {
    up: migration_20260918_151419_initial.up,
    down: migration_20260918_151419_initial.down,
    name: '20260918_151419_initial',
  },
  {
    up: migration_20261207_040417_content_model.up,
    down: migration_20261207_040417_content_model.down,
    name: '20261207_040417_content_model'
  },
  {
    up: migration_20261207_041000_seed_content.up,
    down: migration_20261207_041000_seed_content.down,
    name: '20261207_041000_seed_content',
  },
];
