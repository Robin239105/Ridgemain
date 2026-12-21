import * as migration_20261221_215116_initial from './20261221_215116_initial';
import * as migration_20261221_231609_work_plans_demo from './20261221_231609_work_plans_demo';

export const migrations = [
  {
    up: migration_20261221_215116_initial.up,
    down: migration_20261221_215116_initial.down,
    name: '20261221_215116_initial',
  },
  {
    up: migration_20261221_231609_work_plans_demo.up,
    down: migration_20261221_231609_work_plans_demo.down,
    name: '20261221_231609_work_plans_demo'
  },
];
