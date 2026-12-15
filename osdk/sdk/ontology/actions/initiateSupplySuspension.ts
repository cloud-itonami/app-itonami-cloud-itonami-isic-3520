import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateSupplySuspension {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditTrailHash: {
      displayName: 'AuditTrailHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    lifeSupportGatePassed: {
      displayName: 'LifeSupportGatePassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    reconnectionEligible: {
      displayName: 'ReconnectionEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    suspensionDate: {
      displayName: 'SuspensionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    suspensionReason: {
      displayName: 'SuspensionReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Create a suspension or disconnection order with reason code and life-support safety gate status.
   */
  export interface Params {
    readonly auditTrailHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lifeSupportGatePassed: ActionParam.PrimitiveType<'boolean'>;

    readonly reconnectionEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly suspensionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly suspensionReason: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a suspension or disconnection order with reason code and life-support safety gate status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateSupplySuspension.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateSupplySuspension.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a suspension or disconnection order with reason code and life-support safety gate status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditTrailHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} lifeSupportGatePassed
 * @param {ActionParam.PrimitiveType<"boolean">} [reconnectionEligible]
 * @param {ActionParam.PrimitiveType<"timestamp">} suspensionDate
 * @param {ActionParam.PrimitiveType<"string">} suspensionReason
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateSupplySuspension extends ActionDefinition<initiateSupplySuspension.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateSupplySuspension';
    description: 'Create a suspension or disconnection order with reason code and life-support safety gate status.';
    displayName: 'Initiate Supply Suspension';
    modifiedEntities: {
      SupplySuspensionOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateSupplySuspension.ParamsDefinition;
    rid: 'ri.action.initiate-supply-suspension';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-supply-suspension';

    signatures: initiateSupplySuspension.Signatures;
  };
  apiName: 'initiateSupplySuspension';
  type: 'action';
  unsanitizedApiName: 'initiate-supply-suspension';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateSupplySuspension: initiateSupplySuspension = {
  apiName: 'initiateSupplySuspension',
  type: 'action',
  unsanitizedApiName: 'initiate-supply-suspension',
  osdkMetadata: $osdkMetadata,
};
