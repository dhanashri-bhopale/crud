import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../service/todo.service';
import { Itodo } from '../../model/todo';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
  todoArr: Array<Itodo> = []

  constructor(
    private _todoService : TodoService,
    private _snackBar : SnackbarService
  ) { }

  ngOnInit(): void {
    this._todoService.fetchTodo().subscribe({
      next : data => {
        this.todoArr = data
      }
    })
  }

  getNewTodo(todo: Itodo){
    this.todoArr.unshift(todo)
    this._snackBar.openSnackBar(`The TodoItem ' ${todo.todoItem}' Added Successfully!!!`)
  }

  getRemove(todo: Itodo){
    this._snackBar.openSnackBar(`The TodoItem ' ${todo.todoItem} ' Removed SuccessFully!!!`)
  }

  getUpdateTodo(todo : Itodo){
    this._snackBar.openSnackBar(`The TodoItem ' ${todo.todoItem} ' Updated Successfully!!!`)
  }

}
