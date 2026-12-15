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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-tur under ADR-2608130100 and ADR-0093.",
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

export const objComplianceRegistryEntry = defineObject({
  apiName: "ComplianceRegistryEntry",
  displayName: "Compliance Registry Entry",
  pluralDisplayName: "Compliance Registry Entrys",
  description: "A single entity registered in the public-sector market-entry compliance registry for Turkey, tracking VKN verification and entity-missing status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vknNumber: str(),
    vknVerified: bool(),
    entityMissingFlag: bool(),
    registrationTimestamp: ts(),
    iso3166Code: str(),
    statuteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A discrete phase in the public-sector market-entry process, governed by the compliance governor and tracked through lifecycle transitions.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    phaseStatus: str(),
    activatedAt: ts(),
    completedAt: ts(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegionalCultureItem = defineObject({
  apiName: "RegionalCultureItem",
  displayName: "Regional Culture Catalog Item",
  pluralDisplayName: "Regional Culture Catalog Items",
  description: "A single entry in Turkey's country-level regional-culture catalog, covering national dishes, protected products, beverages, crafts, festivals, and heritage sites.",
  primaryKeyPropertyApiName: "cultureItemId",
  titlePropertyApiName: "cultureItemId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cultureItemId: str(),
    itemName: str(),
    itemCategory: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    summaryText: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteRecord = defineObject({
  apiName: "StatuteRecord",
  displayName: "Statute Record",
  pluralDisplayName: "Statute Records",
  description: "A legal statute or regulation record in the statute catalog, keyed by uppercase ISO3 code, with provenance discipline matching the culture catalog.",
  primaryKeyPropertyApiName: "statuteId",
  titlePropertyApiName: "statuteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statuteId: str(),
    statuteName: str(),
    statuteCategory: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    effectiveDate: ts(),
    cultureItemId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDirective = defineObject({
  apiName: "GovernanceDirective",
  displayName: "Governance Directive",
  pluralDisplayName: "Governance Directives",
  description: "A governance directive issued by the market-entry-compliance governor to control registry operations, phase transitions, and catalog integrity.",
  primaryKeyPropertyApiName: "directiveId",
  titlePropertyApiName: "directiveId",
  implementsInterfaces: interfaceMapping,
  properties: {
    directiveId: str(),
    directiveType: str(),
    directiveReason: str(),
    issuedAt: ts(),
    isActive: bool(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerRecord = defineObject({
  apiName: "AuditLedgerRecord",
  displayName: "Audit Ledger Record",
  pluralDisplayName: "Audit Ledger Records",
  description: "An immutable audit trail entry recording state transitions, data mutations, and governance actions within the compliance system.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    verified: bool(),
    directiveId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkComplianceRegistryEntryHasPhase = defineLink({
  apiName: "complianceRegistryEntryHasPhase",
  one: {
    object: objComplianceRegistryEntry,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMarketEntryPhaseGovernedByDirective = defineLink({
  apiName: "marketEntryPhaseGovernedByDirective",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governingDirectives",
      displayName: "governingDirectives",
      pluralDisplayName: "governingDirectives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDirective,
    metadata: {
      apiName: "governedPhase",
      displayName: "governedPhase",
      pluralDisplayName: "governedPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkRegionalCultureItemCitesStatute = defineLink({
  apiName: "regionalCultureItemCitesStatute",
  one: {
    object: objRegionalCultureItem,
    metadata: {
      apiName: "citedStatutes",
      displayName: "citedStatutes",
      pluralDisplayName: "citedStatutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteRecord,
    metadata: {
      apiName: "citingCultureItem",
      displayName: "citingCultureItem",
      pluralDisplayName: "citingCultureItem",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cultureItemId",
});

export const linkGovernanceDirectiveTriggersAudit = defineLink({
  apiName: "governanceDirectiveTriggersAudit",
  one: {
    object: objGovernanceDirective,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerRecord,
    metadata: {
      apiName: "triggeringDirective",
      displayName: "triggeringDirective",
      pluralDisplayName: "triggeringDirective",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "directiveId",
});

export const linkComplianceRegistryEntryReferencedByStatute = defineLink({
  apiName: "complianceRegistryEntryReferencedByStatute",
  one: {
    object: objStatuteRecord,
    metadata: {
      apiName: "referencedEntries",
      displayName: "referencedEntries",
      pluralDisplayName: "referencedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceRegistryEntry,
    metadata: {
      apiName: "referencingStatute",
      displayName: "referencingStatute",
      pluralDisplayName: "referencingStatute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "statuteId",
});

export const actionVerifyVknRegistryEntry = defineCreateObjectAction({
  objectType: objComplianceRegistryEntry,
  apiName: "verify-vkn-registry-entry",
  displayName: "Verify VKN Registry Entry",
  description: "Verify the VKN number of a compliance registry entry against official Turkish tax records and update the vknVerified flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vknNumber: reqStr(),
    vknVerified: reqBool(),
    entityMissingFlag: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transition a market-entry phase from active to completed and activate the next phase in the pipeline.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    phaseStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCultureCatalogItem = defineCreateObjectAction({
  objectType: objRegionalCultureItem,
  apiName: "register-culture-catalog-item",
  displayName: "Register Culture Catalog Item",
  description: "Add a new regional-culture catalog item with mandatory source URL and retrieval timestamp, enforcing the no-fabrication invariant.",
  status: "active",
  parameterConfiguration: {
    cultureItemId: reqStr(),
    itemName: reqStr(),
    itemCategory: reqStr(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernanceDirective = defineCreateObjectAction({
  objectType: objGovernanceDirective,
  apiName: "issue-governance-directive",
  displayName: "Issue Governance Directive",
  description: "Issue a governance directive to block, allow, escalate, or annotate a market-entry phase or registry entry.",
  status: "active",
  parameterConfiguration: {
    directiveId: reqStr(),
    directiveType: reqStr(),
    directiveReason: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerRecord,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable audit trail entry recording a state transition or data mutation with payload hash verification.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagEntityMissing = defineCreateObjectAction({
  objectType: objComplianceRegistryEntry,
  apiName: "flag-entity-missing",
  displayName: "Flag Entity Missing",
  description: "Flag a compliance registry entry as having a missing entity record in official registries, triggering the tr-entity-missing taxonomy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vknNumber: reqStr(),
    vknVerified: reqBool(),
    entityMissingFlag: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
