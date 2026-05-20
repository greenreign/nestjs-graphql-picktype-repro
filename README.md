# Repro: `PickType` with `ObjectType` decorator on dual-decorated parent produces empty `InputType` in 13.4.0+

## Bug

When a class is decorated with both `@InputType()` and `@ObjectType()`, and you use `PickType(Parent, [...], ObjectType)` to pick nullable fields from it, the resulting child class registered as `@InputType()` has no fields in `@nestjs/graphql` 13.4.0+.

**Error:**
```
GraphQLError: Input Object type Child must define one or more fields.
```

## Versions

| `@nestjs/graphql` | Result |
|---|---|
| 13.2.4 | ✅ works |
| 13.4.0 | ❌ fails |
| 13.4.1 | ❌ fails |

## Steps to reproduce

```bash
npm install
npm start
```

Expected: App starts successfully.  
Actual: Schema generation fails with `Input Object type Child must define one or more fields.`

## Minimal repro

**Parent class** — decorated with both `@InputType()` and `@ObjectType()`, with a nullable field:

```ts
@InputType()
@ObjectType('ParentObject')
export class Parent {
  @Field(() => String, { nullable: true })
  nullableField?: string;
}
```

**Child class** — picks one nullable field using `PickType(..., ObjectType)`, also dual-decorated:

```ts
@InputType()
@ObjectType('ChildObject')
export class Child extends PickType(Parent, ['nullableField'] as const, ObjectType) {}
```

## Root cause hypothesis

The 13.4.0 changelog references [PR #3959](https://github.com/nestjs/graphql/pull/3959) ("Stopped double-registering PickType inputs"). The fix prevents the `PickType`-generated class from being registered as an InputType automatically.

However, when `ObjectType` is passed as the third argument to `PickType`, the picked fields are only stored in the ObjectType metadata registry — not the InputType registry. Prior to the fix, the double-registration incidentally also populated the InputType registry, making the class work as an `@InputType()`. After the fix, no InputType fields are registered, resulting in an empty input type.

## Workaround

Inline the field directly instead of using `PickType`:

```ts
@InputType()
@ObjectType('ChildObject')
export class Child {
  @Field(() => String, { nullable: true })
  nullableField?: string;
}
```
