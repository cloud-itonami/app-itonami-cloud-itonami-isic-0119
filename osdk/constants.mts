export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0119" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-011-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.othernonperennialcropgrowingops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0119" as const;
export const ONTOLOGY_DISPLAY_NAME = "Other Non-Perennial Crop Growing Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for field-management and record-keeping of ISIC Rev. 4 0119 (growing of other non-perennial crops) covering planting, yield logging, field-operation scheduling, and supply procurement under a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/other-non-perennial-crop-growing-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FieldPlot": "entityId",
  "CropCycle": "entityId",
  "FieldOperation": "entityId",
  "SupplyProcurement": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-field-plot": {
    "objectType": "FieldPlot",
    "primaryKey": "entityId"
  },
  "initiate-crop-cycle": {
    "objectType": "CropCycle",
    "primaryKey": "entityId"
  },
  "schedule-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "record-supply-delivery": {
    "objectType": "SupplyProcurement",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
