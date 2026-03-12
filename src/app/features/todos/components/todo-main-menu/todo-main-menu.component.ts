import { Component, OnInit } from '@angular/core';
import { TodoAddComponent } from '../todo-add/todo-add.component';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from 'src/app/shared/components/confirm-dialog/confirm-dialog.component';
import { Todo } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';
import { MatCheckboxChange } from '@angular/material/checkbox';

@Component({
  selector: 'app-todo-main-menu',
  templateUrl: './todo-main-menu.component.html',
  styleUrls: ['./todo-main-menu.component.scss'],
})
export class TodoMainMenuComponent implements OnInit {
  todos: Todo[] = [];

  todaysTasks: Todo[] = [];
  otherTasks: Todo[] = [];

  totalTodayTasks = 0;
  progressValue = 0;

  completedTodayTaskIds: Set<string> = new Set();

  constructor(
    private todoService: TodoService,
    private dialog: MatDialog,
  ) {}

  ngOnInit() {
    this.loadTodos();
  }

  loadTodos() {
    this.todoService.getTodos().subscribe((res) => {
      this.todos = res.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );

      const today = new Date().toDateString();

      this.todaysTasks = this.todos.filter(
        (t) => new Date(t.createdAt).toDateString() === today,
      );

      this.otherTasks = this.todos.filter(
        (t) => new Date(t.createdAt).toDateString() !== today,
      );

      this.totalTodayTasks = this.todaysTasks.length;

      this.updateProgress();
    });
  }

  updateProgress() {
    if (this.totalTodayTasks === 0) {
      this.progressValue = 0;
      return;
    }

    const completed = this.completedTodayTaskIds.size;
    this.progressValue = (completed / this.totalTodayTasks) * 100;
  }

  openAddDialog() {
    const dialogRef = this.dialog.open(TodoAddComponent, { width: '420px' });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadTodos();
      }
    });
  }

  deleteTodo(id: string) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: { message: 'Are you sure you want to delete this task?' },
    });

    dialogRef.afterClosed().subscribe((confirm) => {
      if (confirm) {
        this.todoService.deleteTodo(id).subscribe(() => {
          this.completedTodayTaskIds.delete(id);
          this.loadTodos();
        });
      }
    });
  }

  completeTask(id: string, event: MatCheckboxChange) {
    if (event.checked) {
      this.completedTodayTaskIds.add(id);
    } else {
      this.completedTodayTaskIds.delete(id);
    }

    this.updateProgress();
  }
}
