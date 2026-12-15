import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCultureCatalogItem {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cultureItemId: {
      displayName: 'CultureItemId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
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
    itemCategory: {
      displayName: 'ItemCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    itemName: {
      displayName: 'ItemName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retrievedAt: {
      displayName: 'RetrievedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    summaryText: {
      displayName: 'SummaryText';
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
  };

  /**
   * Add a new regional-culture catalog item with mandatory source URL and retrieval timestamp, enforcing the no-fabrication invariant.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cultureItemId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly itemCategory: ActionParam.PrimitiveType<'string'>;

    readonly itemName: ActionParam.PrimitiveType<'string'>;

    readonly retrievedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly summaryText?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add a new regional-culture catalog item with mandatory source URL and retrieval timestamp, enforcing the no-fabrication invariant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCultureCatalogItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCultureCatalogItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add a new regional-culture catalog item with mandatory source URL and retrieval timestamp, enforcing the no-fabrication invariant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} cultureItemId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} itemCategory
 * @param {ActionParam.PrimitiveType<"string">} itemName
 * @param {ActionParam.PrimitiveType<"timestamp">} [retrievedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"string">} [summaryText]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCultureCatalogItem extends ActionDefinition<registerCultureCatalogItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCultureCatalogItem';
    description: 'Add a new regional-culture catalog item with mandatory source URL and retrieval timestamp, enforcing the no-fabrication invariant.';
    displayName: 'Register Culture Catalog Item';
    modifiedEntities: {
      RegionalCultureItem: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCultureCatalogItem.ParamsDefinition;
    rid: 'ri.action.register-culture-catalog-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-culture-catalog-item';

    signatures: registerCultureCatalogItem.Signatures;
  };
  apiName: 'registerCultureCatalogItem';
  type: 'action';
  unsanitizedApiName: 'register-culture-catalog-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCultureCatalogItem: registerCultureCatalogItem = {
  apiName: 'registerCultureCatalogItem',
  type: 'action',
  unsanitizedApiName: 'register-culture-catalog-item',
  osdkMetadata: $osdkMetadata,
};
