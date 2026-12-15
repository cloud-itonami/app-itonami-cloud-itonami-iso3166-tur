import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagEntityMissing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityMissingFlag: {
      displayName: 'EntityMissingFlag';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationTimestamp: {
      displayName: 'RegistrationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    statuteId: {
      displayName: 'StatuteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vknNumber: {
      displayName: 'VknNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vknVerified: {
      displayName: 'VknVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Flag a compliance registry entry as having a missing entity record in official registries, triggering the tr-entity-missing taxonomy.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entityMissingFlag: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Code?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly statuteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vknNumber: ActionParam.PrimitiveType<'string'>;

    readonly vknVerified: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flag a compliance registry entry as having a missing entity record in official registries, triggering the tr-entity-missing taxonomy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagEntityMissing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagEntityMissing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flag a compliance registry entry as having a missing entity record in official registries, triggering the tr-entity-missing taxonomy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} entityMissingFlag
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [iso3166Code]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [statuteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vknNumber
 * @param {ActionParam.PrimitiveType<"boolean">} vknVerified
 */
export interface flagEntityMissing extends ActionDefinition<flagEntityMissing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagEntityMissing';
    description: 'Flag a compliance registry entry as having a missing entity record in official registries, triggering the tr-entity-missing taxonomy.';
    displayName: 'Flag Entity Missing';
    modifiedEntities: {
      ComplianceRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: flagEntityMissing.ParamsDefinition;
    rid: 'ri.action.flag-entity-missing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-entity-missing';

    signatures: flagEntityMissing.Signatures;
  };
  apiName: 'flagEntityMissing';
  type: 'action';
  unsanitizedApiName: 'flag-entity-missing';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagEntityMissing: flagEntityMissing = {
  apiName: 'flagEntityMissing',
  type: 'action',
  unsanitizedApiName: 'flag-entity-missing',
  osdkMetadata: $osdkMetadata,
};
