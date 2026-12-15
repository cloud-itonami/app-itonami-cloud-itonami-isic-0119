import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleFieldOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualCostYen: {
      displayName: 'ActualCostYen';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    completedDate: {
      displayName: 'CompletedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    costEstimateYen: {
      displayName: 'CostEstimateYen';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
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
  };

  /**
   * Schedule a field operation on a crop cycle, triggering the advise-govern-phase-gate pipeline.
   */
  export interface Params {
    readonly actualCostYen?: ActionParam.PrimitiveType<'double'> | null;

    readonly completedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly costEstimateYen?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedule a field operation on a crop cycle, triggering the advise-govern-phase-gate pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleFieldOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleFieldOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedule a field operation on a crop cycle, triggering the advise-govern-phase-gate pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [actualCostYen]
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedDate]
 * @param {ActionParam.PrimitiveType<"double">} [costEstimateYen]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleFieldOperation extends ActionDefinition<scheduleFieldOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleFieldOperation';
    description: 'Schedule a field operation on a crop cycle, triggering the advise-govern-phase-gate pipeline.';
    displayName: 'Schedule Field Operation';
    modifiedEntities: {
      FieldOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleFieldOperation.ParamsDefinition;
    rid: 'ri.action.schedule-field-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-field-operation';

    signatures: scheduleFieldOperation.Signatures;
  };
  apiName: 'scheduleFieldOperation';
  type: 'action';
  unsanitizedApiName: 'schedule-field-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleFieldOperation: scheduleFieldOperation = {
  apiName: 'scheduleFieldOperation',
  type: 'action',
  unsanitizedApiName: 'schedule-field-operation',
  osdkMetadata: $osdkMetadata,
};
