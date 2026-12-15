export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8122" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-812-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.platingcoordscheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8122" as const;
export const ONTOLOGY_DISPLAY_NAME = "Metal Finishing Plating Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for metal-finishing plating and coating plant scheduling, crew coordination, and supply-chain logistics under ISCO-08 8122." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/plating-coord-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PlatingCrewRecord": "entityId",
  "PlatingTaskOrder": "entityId",
  "SupplyChainLot": "entityId",
  "GovernorDecisionLog": "entityId",
  "PlatingLineStation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-plating-task": {
    "objectType": "PlatingTaskOrder",
    "primaryKey": "entityId"
  },
  "assign-crew-to-task": {
    "objectType": "PlatingTaskOrder",
    "primaryKey": "entityId"
  },
  "log-governor-decision": {
    "objectType": "GovernorDecisionLog",
    "primaryKey": "entityId"
  },
  "mark-supply-lot-received": {
    "objectType": "SupplyChainLot",
    "primaryKey": "entityId"
  },
  "toggle-station-operational": {
    "objectType": "PlatingLineStation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
