export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-tur" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.turmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Tur" as const;
export const ONTOLOGY_DISPLAY_NAME = "Turkey Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Turkey's public-sector market-entry, procurement compliance, and regional-culture catalog governance under ISO 3166 TUR." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tur-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ComplianceRegistryEntry": "entityId",
  "MarketEntryPhase": "phaseId",
  "RegionalCultureItem": "cultureItemId",
  "StatuteRecord": "statuteId",
  "GovernanceDirective": "directiveId",
  "AuditLedgerRecord": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "verify-vkn-registry-entry": {
    "objectType": "ComplianceRegistryEntry",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "register-culture-catalog-item": {
    "objectType": "RegionalCultureItem",
    "primaryKey": "cultureItemId"
  },
  "issue-governance-directive": {
    "objectType": "GovernanceDirective",
    "primaryKey": "directiveId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerRecord",
    "primaryKey": "ledgerEntryId"
  },
  "flag-entity-missing": {
    "objectType": "ComplianceRegistryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
