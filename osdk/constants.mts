export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3520" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-352-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gassupplydistributionoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3520" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Gas Supply Distribution Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 3520 gas distribution covering customer intake, meter verification, supply provisioning, suspension/disconnection with life-support safety gates, and telemetry recording." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gas-supply-distribution-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GasSupplyCustomer": "entityId",
  "MeterVerificationRecord": "entityId",
  "SupplyProvisioningOrder": "entityId",
  "SupplySuspensionOrder": "entityId",
  "TelemetryReading": "entityId",
  "SafetyGateDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-gas-supply-customer": {
    "objectType": "GasSupplyCustomer",
    "primaryKey": "entityId"
  },
  "conduct-meter-verification": {
    "objectType": "MeterVerificationRecord",
    "primaryKey": "entityId"
  },
  "issue-supply-provisioning-order": {
    "objectType": "SupplyProvisioningOrder",
    "primaryKey": "entityId"
  },
  "initiate-supply-suspension": {
    "objectType": "SupplySuspensionOrder",
    "primaryKey": "entityId"
  },
  "record-telemetry-reading": {
    "objectType": "TelemetryReading",
    "primaryKey": "entityId"
  },
  "render-safety-gate-decision": {
    "objectType": "SafetyGateDecision",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
