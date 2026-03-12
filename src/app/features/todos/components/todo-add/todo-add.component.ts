import { Component } from '@angular/core';
import { Validators, FormBuilder } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-add',
  templateUrl: './todo-add.component.html',
  styleUrls: ['./todo-add.component.scss'],
})
export class TodoAddComponent {
  form = this.fb.nonNullable.group({
    title: ['', Validators.required],
    description: [''],
  });

  constructor(
    private fb: FormBuilder,
    private todoService: TodoService,
    private dialogRef: MatDialogRef<TodoAddComponent>,
  ) {}

  submit() {
    if (this.form.invalid) return;

    const payload = {
      title: this.form.value.title!,
      description: this.form.value.description || undefined,
    };

    this.todoService.addTodo(payload).subscribe(() => {
      this.dialogRef.close(true);
    });
  }
}
