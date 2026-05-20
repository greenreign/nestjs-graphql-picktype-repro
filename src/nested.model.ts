import { Field, InputType, ObjectType } from '@nestjs/graphql';

@ObjectType({ isAbstract: true })
@InputType({ isAbstract: true })
export class NestedBase {
  @Field({ nullable: true })
  baseField?: boolean;
}

@InputType()
@ObjectType('NestedAObject')
export class NestedA extends NestedBase {
  @Field(() => [String])
  values!: string[];
}

@InputType()
@ObjectType('NestedBObject')
export class NestedB extends NestedBase {
  @Field(() => [String])
  values!: string[];
}

@InputType()
@ObjectType('NestedCObject')
export class NestedC extends NestedBase {
  @Field(() => [String])
  values!: string[];
}

@InputType()
@ObjectType('NestedDObject')
export class NestedD extends NestedBase {
  @Field(() => [String])
  values!: string[];
}
