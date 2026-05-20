# Repro: `PickType` on dual-decorated class loses fields for one type in 13.4.0+

## Bug

When a class is decorated with both `@InputType()` and `@ObjectType()`, and a child class uses `PickType(Parent, [...])` and is also dual-decorated, the child's field registration is incomplete in `@nestjs/graphql` 13.4.0+.

`PickType` now only registers fields for **one** decorator type:
- `PickType(Parent, [...], ObjectType)` → ObjectType gets fields, InputType is empty → **"Input Object type Child must define one or more fields."**
- `PickType(Parent, [...])` (no arg) → InputType gets fields, ObjectType is empty → **"Type ChildObject must define one or more fields."**

Either way, one of the two type registrations ends up fieldless and schema generation fails. Removing the `ObjectType` arg does **not** fix the issue — it just shifts the error to the other side.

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
Actual: Schema generation fails.

To observe both failure modes, edit `src/child.model.ts`:

```ts
// Fails with: Input Object type Child must define one or more fields.
export class Child extends PickType(Parent, ['fieldA'] as const, ObjectType) {}

// Fails with: Type ChildObject must define one or more fields.
export class Child extends PickType(Parent, ['fieldA'] as const) {}
```

## Minimal repro

**Parent class** — decorated with both `@InputType()` and `@ObjectType()`, with nullable fields of complex dual-decorated types:

```ts
@InputType()
@ObjectType('ParentObject')
export class Parent {
  @Field({ nullable: true })
  @Type(() => NestedA)
  fieldA?: NestedA;
  // ... other nullable fields of dual-decorated types
}
```

**Child class** — picks one field, also dual-decorated:

```ts
@InputType()
@ObjectType('ChildObject')
export class Child extends PickType(Parent, ['fieldA'] as const, ObjectType) {}
```

**Resolver** — uses `Child` as both input and output type (required to include both registrations in the schema and observe both failure modes):

```ts
@Query(() => Child, { nullable: true })
hello(@Args('filter', { type: () => Child, nullable: true }) _filter?: Child): Child | null {
  return null;
}
```

## Root cause

PR #3959 ("Stopped double-registering PickType inputs") intentionally stopped registering PickType fields under both InputType and ObjectType. However, this broke the legitimate use case where a `PickType` child is itself dual-decorated (`@InputType()` + `@ObjectType()`) and needs fields registered in **both** registries.

## Workaround

Inline the fields directly instead of using `PickType`:

```ts
@InputType()
@ObjectType('ChildObject')
export class Child {
  @Field({ nullable: true })
  @Type(() => NestedA)
  fieldA?: NestedA;
}
```
