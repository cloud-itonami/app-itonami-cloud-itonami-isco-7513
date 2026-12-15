export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7513" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-751-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dairyshopschedulinglogisticscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7513" as const;
export const ONTOLOGY_DISPLAY_NAME = "Dairy Shop Scheduling & Logistics Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 7513 (Dairy Products Makers) covering crew scheduling, task assignment, supply coordination, and audit-ledger governance under the itonami actor pattern." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dairy-shop-scheduling-logistics-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DairyCrewMember": "entityId",
  "ProductionTask": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId",
  "DairyShopFacility": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-task": {
    "objectType": "ProductionTask",
    "primaryKey": "entityId"
  },
  "submit-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "update-facility-status": {
    "objectType": "DairyShopFacility",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
