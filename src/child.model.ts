import { InputType, ObjectType, PickType } from '@nestjs/graphql';

import { Parent } from './parent.model';

/**
 * Picking a single nullable field from a class decorated with both @InputType() and @ObjectType().
 * The third argument to PickType is ObjectType, matching the real-world pattern.
 *
 * Works in @nestjs/graphql 13.2.4.
 * Fails in 13.4.0+ with: "Input Object type must define one or more fields."
 *
 * Regression introduced by https://github.com/nestjs/graphql/pull/3959
 * ("Stopped double-registering PickType inputs").
 */
@InputType()
@ObjectType('ChildObject')
export class Child extends PickType(Parent, ['nullableField'] as const, ObjectType) {}
