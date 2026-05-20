import { Field, InputType, ObjectType } from '@nestjs/graphql';

@InputType()
@ObjectType('ParentObject')
export class Parent {
  @Field(() => String, { nullable: true })
  nullableField?: string;

  @Field(() => String, { nullable: true })
  anotherNullableField?: string;
}
