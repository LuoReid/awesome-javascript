import { NgModule } from '@angular/core';
import { NgModel } from '@angular/forms';
import { Model } from './repository.model';
import { SimpleDataSource } from './datasource.model';

@NgModule({ providers: [Model, SimpleDataSource] })
export class ModelModule {}
