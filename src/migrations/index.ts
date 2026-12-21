import * as migration_20261221_215116_initial from './20261221_215116_initial';
import * as migration_20261221_232347_work_plans from './20261221_232347_work_plans';

export const migrations = [
  {
    up: migration_20261221_215116_initial.up,
    down: migration_20261221_215116_initial.down,
    name: '20261221_215116_initial',
  },
  {
    up: migration_20261221_232347_work_plans.up,
    down: migration_20261221_232347_work_plans.down,
    name: '20261221_232347_work_plans'
  },
];
