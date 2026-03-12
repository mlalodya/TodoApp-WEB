import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// const routes: Routes = [
//   // { path: '', component: TodoListComponent },
//   // { path: 'add', component: TodoFormComponent },
//   // { path: '**', redirectTo: '' },
// ];
const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./features/todos/todos.module').then((m) => m.TodosModule),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
