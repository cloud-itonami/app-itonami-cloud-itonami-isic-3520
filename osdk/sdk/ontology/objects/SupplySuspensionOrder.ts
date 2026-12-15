import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GasSupplyCustomer } from './GasSupplyCustomer.js';
import type { SafetyGateDecision } from './SafetyGateDecision.js';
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

export namespace SupplySuspensionOrder {
  export type PropertyKeys =
    | 'auditTrailHash'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lifeSupportGatePassed'
    | 'reconnectionEligible'
    | 'suspensionDate'
    | 'suspensionReason'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly customer: $SingleLinkAccessor<GasSupplyCustomer>;
    readonly safetyGateDecisions: SafetyGateDecision.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuditTrailHash'
     */
    readonly auditTrailHash: $PropType['string'] | undefined;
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
     *   display name: 'LifeSupportGatePassed'
     */
    readonly lifeSupportGatePassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReconnectionEligible'
     */
    readonly reconnectionEligible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuspensionDate'
     */
    readonly suspensionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SuspensionReason'
     */
    readonly suspensionReason: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SupplySuspensionOrder, SupplySuspensionOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplySuspensionOrder.Props = keyof SupplySuspensionOrder.Props,
  > = $Osdk.Instance<SupplySuspensionOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplySuspensionOrder.Props = keyof SupplySuspensionOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SupplySuspensionOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SupplySuspensionOrder';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SupplySuspensionOrder.ObjectSet;
    props: SupplySuspensionOrder.Props;
    linksType: SupplySuspensionOrder.Links;
    strictProps: SupplySuspensionOrder.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SupplySuspensionOrder';
    description: 'An order to suspend or disconnect gas supply, subject to life-support safety gates.';
    displayName: 'Supply Suspension Order';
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
      safetyGateDecisions: $ObjectMetadata.Link<SafetyGateDecision, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuditTrailHash'
       */
      auditTrailHash: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LifeSupportGatePassed'
       */
      lifeSupportGatePassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReconnectionEligible'
       */
      reconnectionEligible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuspensionDate'
       */
      suspensionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SuspensionReason'
       */
      suspensionReason: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SupplySuspensionOrder';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SupplySuspensionOrder = {
  type: 'object',
  apiName: 'SupplySuspensionOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SupplySuspensionOrder',
  },
} satisfies SupplySuspensionOrder & { internalDoNotUseMetadata: { rid: string } } as SupplySuspensionOrder;
