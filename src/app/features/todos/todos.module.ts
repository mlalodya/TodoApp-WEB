import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodosRoutingModule } from './todos-routing.module';
import { MaterialModule } from 'src/app/shared/material/material.module';
import { ReactiveFormsModule } from '@angular/forms';
import { TodoMainMenuComponent } from './components/todo-main-menu/todo-main-menu.component';
import { TodoAddComponent } from './components/todo-add/todo-add.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [TodoMainMenuComponent, TodoAddComponent],
  imports: [
    CommonModule,
    TodosRoutingModule,
    ReactiveFormsModule,
    MaterialModule,
    SharedModule,
    HttpClientModule,
  ],
  exports: [],
})
export class TodosModule {}
