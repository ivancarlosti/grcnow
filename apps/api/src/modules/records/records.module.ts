import { Module } from '@nestjs/common';
import { createCrudController } from '../../common/crud/crud.controller.js';
import { ALL_MODULES } from './defs/index.js';
import { PolicyExtrasController, RiskMatrixController } from './extras.controller.js';

/**
 * Registers one REST controller per module definition. This single module gives
 * the API CRUD + search + CSV + metadata for every GRC record type.
 */
@Module({
  controllers: [
    ...ALL_MODULES.map((def) => createCrudController(def)),
    PolicyExtrasController,
    RiskMatrixController,
  ],
})
export class RecordsModule {}
