import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductMeterVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accuracyDeviationPercent: {
      displayName: 'AccuracyDeviationPercent';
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
    meterSerialNumber: {
      displayName: 'MeterSerialNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nextVerificationDue: {
      displayName: 'NextVerificationDue';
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
    verificationDate: {
      displayName: 'VerificationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    verificationResult: {
      displayName: 'VerificationResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a meter inspection result including accuracy deviation and scheduling of next verification.
   */
  export interface Params {
    readonly accuracyDeviationPercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly meterSerialNumber: ActionParam.PrimitiveType<'string'>;

    readonly nextVerificationDue?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly verificationResult: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a meter inspection result including accuracy deviation and scheduling of next verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductMeterVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductMeterVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a meter inspection result including accuracy deviation and scheduling of next verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [accuracyDeviationPercent]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} meterSerialNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [nextVerificationDue]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verificationDate
 * @param {ActionParam.PrimitiveType<"string">} verificationResult
 */
export interface conductMeterVerification extends ActionDefinition<conductMeterVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductMeterVerification';
    description: 'Record a meter inspection result including accuracy deviation and scheduling of next verification.';
    displayName: 'Conduct Meter Verification';
    modifiedEntities: {
      MeterVerificationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: conductMeterVerification.ParamsDefinition;
    rid: 'ri.action.conduct-meter-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-meter-verification';

    signatures: conductMeterVerification.Signatures;
  };
  apiName: 'conductMeterVerification';
  type: 'action';
  unsanitizedApiName: 'conduct-meter-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductMeterVerification: conductMeterVerification = {
  apiName: 'conductMeterVerification',
  type: 'action',
  unsanitizedApiName: 'conduct-meter-verification',
  osdkMetadata: $osdkMetadata,
};
