import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateCropCycle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualHarvestDate: {
      displayName: 'ActualHarvestDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cropType: {
      displayName: 'CropType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cycleId: {
      displayName: 'CycleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expectedHarvestDate: {
      displayName: 'ExpectedHarvestDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    plantingDate: {
      displayName: 'PlantingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    yieldQuantityKg: {
      displayName: 'YieldQuantityKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Start a new crop cycle on a registered field plot, setting planting date and expected harvest.
   */
  export interface Params {
    readonly actualHarvestDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cropType: ActionParam.PrimitiveType<'string'>;

    readonly cycleId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedHarvestDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly plantingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldQuantityKg?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Start a new crop cycle on a registered field plot, setting planting date and expected harvest.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateCropCycle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateCropCycle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Start a new crop cycle on a registered field plot, setting planting date and expected harvest.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [actualHarvestDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cropType
 * @param {ActionParam.PrimitiveType<"string">} cycleId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expectedHarvestDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} plantingDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [yieldQuantityKg]
 */
export interface initiateCropCycle extends ActionDefinition<initiateCropCycle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateCropCycle';
    description: 'Start a new crop cycle on a registered field plot, setting planting date and expected harvest.';
    displayName: 'Initiate Crop Cycle';
    modifiedEntities: {
      CropCycle: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateCropCycle.ParamsDefinition;
    rid: 'ri.action.initiate-crop-cycle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-crop-cycle';

    signatures: initiateCropCycle.Signatures;
  };
  apiName: 'initiateCropCycle';
  type: 'action';
  unsanitizedApiName: 'initiate-crop-cycle';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateCropCycle: initiateCropCycle = {
  apiName: 'initiateCropCycle',
  type: 'action',
  unsanitizedApiName: 'initiate-crop-cycle',
  osdkMetadata: $osdkMetadata,
};
