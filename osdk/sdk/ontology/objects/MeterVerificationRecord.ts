import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GasSupplyCustomer } from './GasSupplyCustomer.js';
import type { TelemetryReading } from './TelemetryReading.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MeterVerificationRecord {
  export type PropertyKeys =
    | 'accuracyDeviationPercent'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'meterSerialNumber'
    | 'nextVerificationDue'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationDate'
    | 'verificationResult';

  export interface Links {
    readonly customer: $SingleLinkAccessor<GasSupplyCustomer>;
    readonly telemetryReadings: TelemetryReading.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AccuracyDeviationPercent'
     */
    readonly accuracyDeviationPercent: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeterSerialNumber'
     */
    readonly meterSerialNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NextVerificationDue'
     */
    readonly nextVerificationDue: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationDate'
     */
    readonly verificationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationResult'
     */
    readonly verificationResult: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MeterVerificationRecord, MeterVerificationRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MeterVerificationRecord.Props = keyof MeterVerificationRecord.Props,
  > = $Osdk.Instance<MeterVerificationRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MeterVerificationRecord.Props = keyof MeterVerificationRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MeterVerificationRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MeterVerificationRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MeterVerificationRecord.ObjectSet;
    props: MeterVerificationRecord.Props;
    linksType: MeterVerificationRecord.Links;
    strictProps: MeterVerificationRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MeterVerificationRecord';
    description: 'A record of meter inspection, calibration, or verification performed on a gas supply point.';
    displayName: 'Meter Verification Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      customer: $ObjectMetadata.Link<GasSupplyCustomer, false>;
      telemetryReadings: $ObjectMetadata.Link<TelemetryReading, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AccuracyDeviationPercent'
       */
      accuracyDeviationPercent: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeterSerialNumber'
       */
      meterSerialNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NextVerificationDue'
       */
      nextVerificationDue: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationDate'
       */
      verificationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationResult'
       */
      verificationResult: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MeterVerificationRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MeterVerificationRecord = {
  type: 'object',
  apiName: 'MeterVerificationRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MeterVerificationRecord',
  },
} satisfies MeterVerificationRecord & { internalDoNotUseMetadata: { rid: string } } as MeterVerificationRecord;
