import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StatuteRecord } from './StatuteRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RegionalCultureItem {
  export type PropertyKeys =
    | 'createdAt'
    | 'cultureItemId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'itemCategory'
    | 'itemName'
    | 'retrievedAt'
    | 'sourceUrl'
    | 'summaryText'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly citedStatutes: StatuteRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CultureItemId'
     */
    readonly cultureItemId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ItemCategory'
     */
    readonly itemCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ItemName'
     */
    readonly itemName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetrievedAt'
     */
    readonly retrievedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceUrl'
     */
    readonly sourceUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SummaryText'
     */
    readonly summaryText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RegionalCultureItem, RegionalCultureItem.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegionalCultureItem.Props = keyof RegionalCultureItem.Props,
  > = $Osdk.Instance<RegionalCultureItem, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegionalCultureItem.Props = keyof RegionalCultureItem.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegionalCultureItem extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegionalCultureItem';
  primaryKeyApiName: 'cultureItemId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegionalCultureItem.ObjectSet;
    props: RegionalCultureItem.Props;
    linksType: RegionalCultureItem.Links;
    strictProps: RegionalCultureItem.StrictProps;
    requiredProps: 'cultureItemId';
    apiName: 'RegionalCultureItem';
    description: "A single entry in Turkey's country-level regional-culture catalog, covering national dishes, protected products, beverages, crafts, festivals, and heritage sites.";
    displayName: 'Regional Culture Catalog Item';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      citedStatutes: $ObjectMetadata.Link<StatuteRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'cultureItemId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CultureItemId'
       */
      cultureItemId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ItemCategory'
       */
      itemCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ItemName'
       */
      itemName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetrievedAt'
       */
      retrievedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceUrl'
       */
      sourceUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SummaryText'
       */
      summaryText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RegionalCultureItem';
    status: 'ACTIVE';
    titleProperty: 'cultureItemId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegionalCultureItem = {
  type: 'object',
  apiName: 'RegionalCultureItem',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'cultureItemId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegionalCultureItem',
  },
} satisfies RegionalCultureItem & { internalDoNotUseMetadata: { rid: string } } as RegionalCultureItem;
