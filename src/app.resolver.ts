import { Args, Query, Resolver } from '@nestjs/graphql';

import { Child } from './child.model';

@Resolver()
export class AppResolver {
  @Query(() => Child, { nullable: true })
  hello(@Args('filter', { type: () => Child, nullable: true }) _filter?: Child): Child | null {
    return null;
  }
}
