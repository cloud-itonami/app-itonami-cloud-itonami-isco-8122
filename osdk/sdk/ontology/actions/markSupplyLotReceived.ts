import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace markSupplyLotReceived {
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
    isInTransit: {
      displayName: 'IsInTransit';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityKg: {
      displayName: 'QuantityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: true;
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
   * Updates a supply lot to reflect arrival at the plant.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isInTransit: ActionParam.PrimitiveType<'boolean'>;

    readonly materialType: ActionParam.PrimitiveType<'string'>;

    readonly quantityKg: ActionParam.PrimitiveType<'double'>;

    readonly receivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates a supply lot to reflect arrival at the plant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: markSupplyLotReceived.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<markSupplyLotReceived.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates a supply lot to reflect arrival at the plant.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isInTransit
 * @param {ActionParam.PrimitiveType<"string">} materialType
 * @param {ActionParam.PrimitiveType<"double">} quantityKg
 * @param {ActionParam.PrimitiveType<"timestamp">} [receivedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface markSupplyLotReceived extends ActionDefinition<markSupplyLotReceived.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'markSupplyLotReceived';
    description: 'Updates a supply lot to reflect arrival at the plant.';
    displayName: 'Mark Supply Lot Received';
    modifiedEntities: {
      SupplyChainLot: {
        created: true;
        modified: false;
      };
    };
    parameters: markSupplyLotReceived.ParamsDefinition;
    rid: 'ri.action.mark-supply-lot-received';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mark-supply-lot-received';

    signatures: markSupplyLotReceived.Signatures;
  };
  apiName: 'markSupplyLotReceived';
  type: 'action';
  unsanitizedApiName: 'mark-supply-lot-received';
  osdkMetadata: typeof $osdkMetadata;
}

export const markSupplyLotReceived: markSupplyLotReceived = {
  apiName: 'markSupplyLotReceived',
  type: 'action',
  unsanitizedApiName: 'mark-supply-lot-received',
  osdkMetadata: $osdkMetadata,
};
