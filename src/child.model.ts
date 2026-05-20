import { InputType, ObjectType, PickType } from '@nestjs/graphql';

import { Parent } from './parent.model';

@InputType()
@ObjectType('ChildObject')
export class Child extends PickType(Parent, ['fieldA'] as const, ObjectType) {}
