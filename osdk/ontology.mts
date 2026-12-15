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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8122 under ADR-2608130100 and ADR-0093.",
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

export const objPlatingCrewRecord = defineObject({
  apiName: "PlatingCrewRecord",
  displayName: "Plating Crew Record",
  pluralDisplayName: "Plating Crew Records",
  description: "A registered crew of metal-finishing operators assigned to a plating or coating line.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    headcount: int(),
    certificationLevel: str(),
    lastActiveAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlatingTaskOrder = defineObject({
  apiName: "PlatingTaskOrder",
  displayName: "Plating Task Order",
  pluralDisplayName: "Plating Task Orders",
  description: "A scheduled plating or coating task assigned to a crew for a specific production run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    estimatedDurationMinutes: int(),
    priorityScore: dbl(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyChainLot = defineObject({
  apiName: "SupplyChainLot",
  displayName: "Supply Chain Lot",
  pluralDisplayName: "Supply Chain Lots",
  description: "A batch of raw materials or consumables tracked through the plating supply chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialType: str(),
    quantityKg: dbl(),
    isInTransit: bool(),
    receivedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecisionLog = defineObject({
  apiName: "GovernorDecisionLog",
  displayName: "Governor Decision Log",
  pluralDisplayName: "Governor Decision Logs",
  description: "An immutable audit entry recording a governor gate decision on a scheduling action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    governorId: str(),
    confidenceScore: dbl(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlatingLineStation = defineObject({
  apiName: "PlatingLineStation",
  displayName: "Plating Line Station",
  pluralDisplayName: "Plating Line Stations",
  description: "A physical station on the metal-finishing production line where plating or coating occurs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stationCode: str(),
    capacityPerHour: int(),
    isOperational: bool(),
    lastMaintenanceAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedToTask = defineLink({
  apiName: "crewAssignedToTask",
  one: {
    object: objPlatingCrewRecord,
    metadata: {
      apiName: "taskOrders",
      displayName: "taskOrders",
      pluralDisplayName: "taskOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlatingTaskOrder,
    metadata: {
      apiName: "assignedCrews",
      displayName: "assignedCrews",
      pluralDisplayName: "assignedCrews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskConsumesSupplyLot = defineLink({
  apiName: "taskConsumesSupplyLot",
  one: {
    object: objPlatingTaskOrder,
    metadata: {
      apiName: "consumedLots",
      displayName: "consumedLots",
      pluralDisplayName: "consumedLots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyChainLot,
    metadata: {
      apiName: "feedingTasks",
      displayName: "feedingTasks",
      pluralDisplayName: "feedingTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskRunsOnStation = defineLink({
  apiName: "taskRunsOnStation",
  one: {
    object: objPlatingTaskOrder,
    metadata: {
      apiName: "stationTasks",
      displayName: "stationTasks",
      pluralDisplayName: "stationTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlatingLineStation,
    metadata: {
      apiName: "runningTask",
      displayName: "runningTask",
      pluralDisplayName: "runningTask",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorReviewedTask = defineLink({
  apiName: "governorReviewedTask",
  one: {
    object: objGovernorDecisionLog,
    metadata: {
      apiName: "reviewedTasks",
      displayName: "reviewedTasks",
      pluralDisplayName: "reviewedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlatingTaskOrder,
    metadata: {
      apiName: "governorLogs",
      displayName: "governorLogs",
      pluralDisplayName: "governorLogs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewOperatesAtStation = defineLink({
  apiName: "crewOperatesAtStation",
  one: {
    object: objPlatingCrewRecord,
    metadata: {
      apiName: "stationAssignments",
      displayName: "stationAssignments",
      pluralDisplayName: "stationAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlatingLineStation,
    metadata: {
      apiName: "operatingCrews",
      displayName: "operatingCrews",
      pluralDisplayName: "operatingCrews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApprovePlatingTask = defineCreateObjectAction({
  objectType: objPlatingTaskOrder,
  apiName: "approve-plating-task",
  displayName: "Approve Plating Task",
  description: "Sets isApproved to true on a task order after governor gate passes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedDurationMinutes: reqInt(),
    priorityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewToTask = defineCreateObjectAction({
  objectType: objPlatingTaskOrder,
  apiName: "assign-crew-to-task",
  displayName: "Assign Crew to Task",
  description: "Links a crew record to a task order for scheduling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedDurationMinutes: reqInt(),
    priorityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecisionLog,
  apiName: "log-governor-decision",
  displayName: "Log Governor Decision",
  description: "Records an immutable governor gate decision with outcome and confidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    governorId: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMarkSupplyLotReceived = defineCreateObjectAction({
  objectType: objSupplyChainLot,
  apiName: "mark-supply-lot-received",
  displayName: "Mark Supply Lot Received",
  description: "Updates a supply lot to reflect arrival at the plant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialType: reqStr(),
    quantityKg: reqDbl(),
    isInTransit: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionToggleStationOperational = defineCreateObjectAction({
  objectType: objPlatingLineStation,
  apiName: "toggle-station-operational",
  displayName: "Toggle Station Operational Status",
  description: "Sets or clears the operational flag on a plating line station.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    stationCode: reqStr(),
    capacityPerHour: reqInt(),
    isOperational: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
