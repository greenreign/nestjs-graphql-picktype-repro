import { Field, InputType, ObjectType } from '@nestjs/graphql';
import { Type } from 'class-transformer';

import { NestedA, NestedB, NestedC, NestedD } from './nested.model';

@InputType()
@ObjectType('ParentObject')
export class Parent {
  @Field({ nullable: true })
  @Type(() => NestedA)
  fieldA?: NestedA;

  @Field({ nullable: true })
  @Type(() => NestedB)
  fieldB?: NestedB;

  @Field({ nullable: true })
  @Type(() => NestedC)
  fieldC?: NestedC;

  @Field({ nullable: true })
  @Type(() => NestedD)
  fieldD?: NestedD;
}
