import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueSupplyProvisioningOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchDate: {
      displayName: 'DispatchDate';
      multiplicity: false;
      nullable: true;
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
    orderDate: {
      displayName: 'OrderDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    provisioningStatus: {
      displayName: 'ProvisioningStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestedCapacityM3h: {
      displayName: 'RequestedCapacityM3h';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    safetyGateCleared: {
      displayName: 'SafetyGateCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Create a provisioning order for gas supply activation with capacity specification and safety gate tracking.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly orderDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly provisioningStatus: ActionParam.PrimitiveType<'string'>;

    readonly requestedCapacityM3h: ActionParam.PrimitiveType<'double'>;

    readonly safetyGateCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a provisioning order for gas supply activation with capacity specification and safety gate tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueSupplyProvisioningOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueSupplyProvisioningOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a provisioning order for gas supply activation with capacity specification and safety gate tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} orderDate
 * @param {ActionParam.PrimitiveType<"string">} provisioningStatus
 * @param {ActionParam.PrimitiveType<"double">} requestedCapacityM3h
 * @param {ActionParam.PrimitiveType<"boolean">} [safetyGateCleared]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueSupplyProvisioningOrder extends ActionDefinition<issueSupplyProvisioningOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueSupplyProvisioningOrder';
    description: 'Create a provisioning order for gas supply activation with capacity specification and safety gate tracking.';
    displayName: 'Issue Supply Provisioning Order';
    modifiedEntities: {
      SupplyProvisioningOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: issueSupplyProvisioningOrder.ParamsDefinition;
    rid: 'ri.action.issue-supply-provisioning-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-supply-provisioning-order';

    signatures: issueSupplyProvisioningOrder.Signatures;
  };
  apiName: 'issueSupplyProvisioningOrder';
  type: 'action';
  unsanitizedApiName: 'issue-supply-provisioning-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueSupplyProvisioningOrder: issueSupplyProvisioningOrder = {
  apiName: 'issueSupplyProvisioningOrder',
  type: 'action',
  unsanitizedApiName: 'issue-supply-provisioning-order',
  osdkMetadata: $osdkMetadata,
};
