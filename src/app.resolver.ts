import { Args, Query, Resolver } from '@nestjs/graphql';

import { Child } from './child.model';

@Resolver()
export class AppResolver {
  @Query(() => String)
  hello(@Args('filter', { type: () => Child, nullable: true }) _filter?: Child): string {
    return 'hello';
  }
}
