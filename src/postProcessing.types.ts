import type { OpenAPIObject } from '@nestjs/swagger';
import type { KeysOfType } from './util.types';

type PathItemObject = OpenAPIObject['paths'][string];
type OperationObject = NonNullable<PathItemObject['get']>;
type SchemaOrReferenceObject = NonNullable<
  NonNullable<OpenAPIObject['components']>['schemas']
>[string];

export type Method = KeysOfType<Required<PathItemObject>, OperationObject>;

export type SchemaVisitor = (propSchema: SchemaOrReferenceObject, propName: string) => void;

/**
 * return 'delete' to remove the operation from the documentation
 */
export type OperationVisitor = (
  operation: OperationObject,
  operationMethod: Method,
  path: string,
) => void | 'delete';
