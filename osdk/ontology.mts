import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-3520 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGasSupplyCustomer = defineObject({
  apiName: "GasSupplyCustomer",
  displayName: "Gas Supply Customer",
  pluralDisplayName: "Gas Supply Customers",
  description: "A registered customer or premises receiving gas distribution service under ISIC 3520.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    customerName: str(),
    serviceAddress: str(),
    intakeDate: ts(),
    isCriticalInfrastructure: bool(),
    supplyStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeterVerificationRecord = defineObject({
  apiName: "MeterVerificationRecord",
  displayName: "Meter Verification Record",
  pluralDisplayName: "Meter Verification Records",
  description: "A record of meter inspection, calibration, or verification performed on a gas supply point.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    meterSerialNumber: str(),
    verificationDate: ts(),
    verificationResult: str(),
    accuracyDeviationPercent: dbl(),
    nextVerificationDue: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyProvisioningOrder = defineObject({
  apiName: "SupplyProvisioningOrder",
  displayName: "Supply Provisioning Order",
  pluralDisplayName: "Supply Provisioning Orders",
  description: "An order to provision or activate gas supply to a customer premises.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderDate: ts(),
    requestedCapacityM3h: dbl(),
    provisioningStatus: str(),
    safetyGateCleared: bool(),
    dispatchDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplySuspensionOrder = defineObject({
  apiName: "SupplySuspensionOrder",
  displayName: "Supply Suspension Order",
  pluralDisplayName: "Supply Suspension Orders",
  description: "An order to suspend or disconnect gas supply, subject to life-support safety gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suspensionDate: ts(),
    suspensionReason: str(),
    lifeSupportGatePassed: bool(),
    reconnectionEligible: bool(),
    auditTrailHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTelemetryReading = defineObject({
  apiName: "TelemetryReading",
  displayName: "Telemetry Reading",
  pluralDisplayName: "Telemetry Readings",
  description: "A recorded telemetry data point from gas distribution infrastructure including pressure and flow measurements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    readingTimestamp: ts(),
    pressureBar: dbl(),
    flowRateM3h: dbl(),
    isAnomalous: bool(),
    sensorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyGateDecision = defineObject({
  apiName: "SafetyGateDecision",
  displayName: "Safety Gate Decision",
  pluralDisplayName: "Safety Gate Decisions",
  description: "An auditable decision record for a hard safety gate review, particularly for disconnection of critical infrastructure.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionTimestamp: ts(),
    decisionOutcome: str(),
    reviewerId: str(),
    justification: str(),
    escalationLevel: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCustomerMeterVerifications = defineLink({
  apiName: "customerMeterVerifications",
  one: {
    object: objGasSupplyCustomer,
    metadata: {
      apiName: "meterVerifications",
      displayName: "meterVerifications",
      pluralDisplayName: "meterVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeterVerificationRecord,
    metadata: {
      apiName: "customer",
      displayName: "customer",
      pluralDisplayName: "customer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCustomerProvisioningOrders = defineLink({
  apiName: "customerProvisioningOrders",
  one: {
    object: objGasSupplyCustomer,
    metadata: {
      apiName: "provisioningOrders",
      displayName: "provisioningOrders",
      pluralDisplayName: "provisioningOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyProvisioningOrder,
    metadata: {
      apiName: "customer",
      displayName: "customer",
      pluralDisplayName: "customer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCustomerSuspensionOrders = defineLink({
  apiName: "customerSuspensionOrders",
  one: {
    object: objGasSupplyCustomer,
    metadata: {
      apiName: "suspensionOrders",
      displayName: "suspensionOrders",
      pluralDisplayName: "suspensionOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplySuspensionOrder,
    metadata: {
      apiName: "customer",
      displayName: "customer",
      pluralDisplayName: "customer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeterTelemetryReadings = defineLink({
  apiName: "meterTelemetryReadings",
  one: {
    object: objMeterVerificationRecord,
    metadata: {
      apiName: "telemetryReadings",
      displayName: "telemetryReadings",
      pluralDisplayName: "telemetryReadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTelemetryReading,
    metadata: {
      apiName: "meterRecord",
      displayName: "meterRecord",
      pluralDisplayName: "meterRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSuspensionSafetyGateDecisions = defineLink({
  apiName: "suspensionSafetyGateDecisions",
  one: {
    object: objSupplySuspensionOrder,
    metadata: {
      apiName: "safetyGateDecisions",
      displayName: "safetyGateDecisions",
      pluralDisplayName: "safetyGateDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyGateDecision,
    metadata: {
      apiName: "suspensionOrder",
      displayName: "suspensionOrder",
      pluralDisplayName: "suspensionOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterGasSupplyCustomer = defineCreateObjectAction({
  objectType: objGasSupplyCustomer,
  apiName: "register-gas-supply-customer",
  displayName: "Register Gas Supply Customer",
  description: "Create a new gas supply customer record with intake details and critical-infrastructure classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    customerName: reqStr(),
    serviceAddress: reqStr(),
    intakeDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductMeterVerification = defineCreateObjectAction({
  objectType: objMeterVerificationRecord,
  apiName: "conduct-meter-verification",
  displayName: "Conduct Meter Verification",
  description: "Record a meter inspection result including accuracy deviation and scheduling of next verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    meterSerialNumber: reqStr(),
    verificationDate: reqTs(),
    verificationResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueSupplyProvisioningOrder = defineCreateObjectAction({
  objectType: objSupplyProvisioningOrder,
  apiName: "issue-supply-provisioning-order",
  displayName: "Issue Supply Provisioning Order",
  description: "Create a provisioning order for gas supply activation with capacity specification and safety gate tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderDate: reqTs(),
    requestedCapacityM3h: reqDbl(),
    provisioningStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateSupplySuspension = defineCreateObjectAction({
  objectType: objSupplySuspensionOrder,
  apiName: "initiate-supply-suspension",
  displayName: "Initiate Supply Suspension",
  description: "Create a suspension or disconnection order with reason code and life-support safety gate status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suspensionDate: reqTs(),
    suspensionReason: reqStr(),
    lifeSupportGatePassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTelemetryReading = defineCreateObjectAction({
  objectType: objTelemetryReading,
  apiName: "record-telemetry-reading",
  displayName: "Record Telemetry Reading",
  description: "Log a gas pressure and flow telemetry data point with anomaly detection flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    readingTimestamp: reqTs(),
    pressureBar: reqDbl(),
    flowRateM3h: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderSafetyGateDecision = defineCreateObjectAction({
  objectType: objSafetyGateDecision,
  apiName: "render-safety-gate-decision",
  displayName: "Render Safety Gate Decision",
  description: "Record an auditable safety gate decision for a suspension or disconnection order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionTimestamp: reqTs(),
    decisionOutcome: reqStr(),
    reviewerId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
