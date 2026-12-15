import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSupplyDelivery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    itemDescription: {
      displayName: 'ItemDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procurementId: {
      displayName: 'ProcurementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    supplierName: {
      displayName: 'SupplierName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalCostYen: {
      displayName: 'TotalCostYen';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    unitCostYen: {
      displayName: 'UnitCostYen';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Record the delivery of procured supplies, updating actual costs and closing the procurement.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly itemDescription: ActionParam.PrimitiveType<'string'>;

    readonly procurementId: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'double'>;

    readonly supplierName?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalCostYen?: ActionParam.PrimitiveType<'double'> | null;

    readonly unitCostYen?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the delivery of procured supplies, updating actual costs and closing the procurement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSupplyDelivery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSupplyDelivery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record the delivery of procured supplies, updating actual costs and closing the procurement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} itemDescription
 * @param {ActionParam.PrimitiveType<"string">} procurementId
 * @param {ActionParam.PrimitiveType<"double">} quantity
 * @param {ActionParam.PrimitiveType<"string">} [supplierName]
 * @param {ActionParam.PrimitiveType<"double">} [totalCostYen]
 * @param {ActionParam.PrimitiveType<"double">} [unitCostYen]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSupplyDelivery extends ActionDefinition<recordSupplyDelivery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSupplyDelivery';
    description: 'Record the delivery of procured supplies, updating actual costs and closing the procurement.';
    displayName: 'Record Supply Delivery';
    modifiedEntities: {
      SupplyProcurement: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSupplyDelivery.ParamsDefinition;
    rid: 'ri.action.record-supply-delivery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-supply-delivery';

    signatures: recordSupplyDelivery.Signatures;
  };
  apiName: 'recordSupplyDelivery';
  type: 'action';
  unsanitizedApiName: 'record-supply-delivery';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSupplyDelivery: recordSupplyDelivery = {
  apiName: 'recordSupplyDelivery',
  type: 'action',
  unsanitizedApiName: 'record-supply-delivery',
  osdkMetadata: $osdkMetadata,
};
