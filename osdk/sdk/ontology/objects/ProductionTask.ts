import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DairyCrewMember } from './DairyCrewMember.js';
import type { SupplyOrder } from './SupplyOrder.js';
import type { GovernorDecision } from './GovernorDecision.js';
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

export namespace ProductionTask {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedDurationMinutes'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCompleted'
    | 'priorityScore'
    | 'taskCategory'
    | 'taskName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedCrewMembers: $SingleLinkAccessor<DairyCrewMember>;
    readonly fulfillsSupplyOrder: SupplyOrder.ObjectSet;
    readonly governedDecisions: GovernorDecision.ObjectSet;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EstimatedDurationMinutes'
     */
    readonly estimatedDurationMinutes: $PropType['integer'] | undefined;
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
     *   display name: 'IsCompleted'
     */
    readonly isCompleted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PriorityScore'
     */
    readonly priorityScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskCategory'
     */
    readonly taskCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskName'
     */
    readonly taskName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProductionTask, ProductionTask.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionTask.Props = keyof ProductionTask.Props,
  > = $Osdk.Instance<ProductionTask, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProductionTask.Props = keyof ProductionTask.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProductionTask extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProductionTask';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProductionTask.ObjectSet;
    props: ProductionTask.Props;
    linksType: ProductionTask.Links;
    strictProps: ProductionTask.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ProductionTask';
    description: 'A discrete dairy-processing task (e.g., pasteurization, churning, packaging) assigned to a crew member within a scheduling window.';
    displayName: 'Production Task';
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
      assignedCrewMembers: $ObjectMetadata.Link<DairyCrewMember, false>;
      fulfillsSupplyOrder: $ObjectMetadata.Link<SupplyOrder, true>;
      governedDecisions: $ObjectMetadata.Link<GovernorDecision, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedDurationMinutes'
       */
      estimatedDurationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'IsCompleted'
       */
      isCompleted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PriorityScore'
       */
      priorityScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskCategory'
       */
      taskCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskName'
       */
      taskName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ProductionTask';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProductionTask = {
  type: 'object',
  apiName: 'ProductionTask',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProductionTask',
  },
} satisfies ProductionTask & { internalDoNotUseMetadata: { rid: string } } as ProductionTask;
