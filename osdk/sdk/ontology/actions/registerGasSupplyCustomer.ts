import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerGasSupplyCustomer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    customerName: {
      displayName: 'CustomerName';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeDate: {
      displayName: 'IntakeDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isCriticalInfrastructure: {
      displayName: 'IsCriticalInfrastructure';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    serviceAddress: {
      displayName: 'ServiceAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supplyStatus: {
      displayName: 'SupplyStatus';
      multiplicity: false;
      nullable: true;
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
   * Create a new gas supply customer record with intake details and critical-infrastructure classification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly customerName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isCriticalInfrastructure?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly serviceAddress: ActionParam.PrimitiveType<'string'>;

    readonly supplyStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new gas supply customer record with intake details and critical-infrastructure classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerGasSupplyCustomer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerGasSupplyCustomer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new gas supply customer record with intake details and critical-infrastructure classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} customerName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isCriticalInfrastructure]
 * @param {ActionParam.PrimitiveType<"string">} serviceAddress
 * @param {ActionParam.PrimitiveType<"string">} [supplyStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerGasSupplyCustomer extends ActionDefinition<registerGasSupplyCustomer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerGasSupplyCustomer';
    description: 'Create a new gas supply customer record with intake details and critical-infrastructure classification.';
    displayName: 'Register Gas Supply Customer';
    modifiedEntities: {
      GasSupplyCustomer: {
        created: true;
        modified: false;
      };
    };
    parameters: registerGasSupplyCustomer.ParamsDefinition;
    rid: 'ri.action.register-gas-supply-customer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-gas-supply-customer';

    signatures: registerGasSupplyCustomer.Signatures;
  };
  apiName: 'registerGasSupplyCustomer';
  type: 'action';
  unsanitizedApiName: 'register-gas-supply-customer';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerGasSupplyCustomer: registerGasSupplyCustomer = {
  apiName: 'registerGasSupplyCustomer',
  type: 'action',
  unsanitizedApiName: 'register-gas-supply-customer',
  osdkMetadata: $osdkMetadata,
};
