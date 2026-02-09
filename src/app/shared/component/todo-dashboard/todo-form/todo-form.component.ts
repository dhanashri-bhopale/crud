import {
  Component,
  EventEmitter,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/shared/model/todo';
import { TodoService } from 'src/app/shared/service/todo.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss'],
})
export class TodoFormComponent implements OnInit {
  isInEditMode: boolean = false;
  @ViewChild('todoForm') todoForm!: NgForm;
  @Output() emitnewTodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Output() emitUpdateTodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  editId!: string;

  constructor(private _todoService: TodoService) {}

  ngOnInit(): void {
    this.editValue();
  }

  editValue() {
    this._todoService.editTodoObs$.subscribe((res) => {
      if (res) {
        this.editId = res.todoId
        this.todoForm.form.patchValue(res);
        this.isInEditMode = true;
      }
    });
  }

  onAddTodo() {
    if (this.todoForm.valid) {
      let TODO_OBJ: Itodo = {
        ...this.todoForm.value,
        todoId: Date.now().toString(),
      };
      this._todoService.createNewTodo(TODO_OBJ).subscribe({
        next: (data) => {
          this.todoForm.reset();
          this.emitnewTodo.emit(data);
        },
      });
    }
  }

  onUpdate() {
    if (this.todoForm.valid) {
      let UPDATED_OBJ: Itodo = {
        ...this.todoForm.value,
        todoId : this.editId
      };
      this._todoService.updatedTodo(UPDATED_OBJ)
      .subscribe({
        next : data => {
          console.log(data)
          this.isInEditMode = false
          this.todoForm.reset()
          this.emitUpdateTodo.emit(data)
        },
        error : err => {
          console.log(err)
        }
      })
    }
  }
}
