import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TodoMainMenuComponent } from './components/todo-main-menu/todo-main-menu.component';

const routes: Routes = [
  {
    path: '',
    component: TodoMainMenuComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TodosRoutingModule {}
