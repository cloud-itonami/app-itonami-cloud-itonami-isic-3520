import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MeterVerificationRecord } from './MeterVerificationRecord.js';
import type { SupplyProvisioningOrder } from './SupplyProvisioningOrder.js';
import type { SupplySuspensionOrder } from './SupplySuspensionOrder.js';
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

export namespace GasSupplyCustomer {
  export type PropertyKeys =
    | 'createdAt'
    | 'customerName'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeDate'
    | 'isCriticalInfrastructure'
    | 'serviceAddress'
    | 'supplyStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly meterVerifications: MeterVerificationRecord.ObjectSet;
    readonly provisioningOrders: SupplyProvisioningOrder.ObjectSet;
    readonly suspensionOrders: SupplySuspensionOrder.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CustomerName'
     */
    readonly customerName: $PropType['string'] | undefined;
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
     *   display name: 'IntakeDate'
     */
    readonly intakeDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCriticalInfrastructure'
     */
    readonly isCriticalInfrastructure: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceAddress'
     */
    readonly serviceAddress: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SupplyStatus'
     */
    readonly supplyStatus: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GasSupplyCustomer, GasSupplyCustomer.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GasSupplyCustomer.Props = keyof GasSupplyCustomer.Props,
  > = $Osdk.Instance<GasSupplyCustomer, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GasSupplyCustomer.Props = keyof GasSupplyCustomer.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GasSupplyCustomer extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GasSupplyCustomer';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GasSupplyCustomer.ObjectSet;
    props: GasSupplyCustomer.Props;
    linksType: GasSupplyCustomer.Links;
    strictProps: GasSupplyCustomer.StrictProps;
    requiredProps: 'entityId';
    apiName: 'GasSupplyCustomer';
    description: 'A registered customer or premises receiving gas distribution service under ISIC 3520.';
    displayName: 'Gas Supply Customer';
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
      meterVerifications: $ObjectMetadata.Link<MeterVerificationRecord, true>;
      provisioningOrders: $ObjectMetadata.Link<SupplyProvisioningOrder, true>;
      suspensionOrders: $ObjectMetadata.Link<SupplySuspensionOrder, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CustomerName'
       */
      customerName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IntakeDate'
       */
      intakeDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCriticalInfrastructure'
       */
      isCriticalInfrastructure: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceAddress'
       */
      serviceAddress: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SupplyStatus'
       */
      supplyStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.GasSupplyCustomer';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const GasSupplyCustomer = {
  type: 'object',
  apiName: 'GasSupplyCustomer',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GasSupplyCustomer',
  },
} satisfies GasSupplyCustomer & { internalDoNotUseMetadata: { rid: string } } as GasSupplyCustomer;
