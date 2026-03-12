import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoMainMenuComponent } from './todo-main-menu.component';

describe('TodoMainMenuComponent', () => {
  let component: TodoMainMenuComponent;
  let fixture: ComponentFixture<TodoMainMenuComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TodoMainMenuComponent]
    });
    fixture = TestBed.createComponent(TodoMainMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
