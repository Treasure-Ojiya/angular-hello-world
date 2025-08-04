import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Signin } from './signin/signin';
import { List } from './list/list';

@NgModule({
  declarations: [],
  imports: [CommonModule, Signin, List],
  exports: [Signin, List],
})
export class OrganizationModule {}
