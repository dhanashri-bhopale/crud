import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Itodo } from 'src/app/shared/model/todo';
import { TodoService } from 'src/app/shared/service/todo.service';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  @Input() todoArr !: Array<Itodo>
  @Output() emitRemove : EventEmitter<Itodo> = new EventEmitter<Itodo>()

  constructor(
    private _todoService : TodoService,
    private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  trackById(index: number , todo: Itodo){
    return todo.todoId
  }

  onRemove(id: string){
    let matConfig = new MatDialogConfig()
    matConfig.disableClose = true
    matConfig.data = `Are You Sure, You want to Remove This TodoItem?`

    let matDialogRef = this._matDialog.open(GetConfirmComponent, matConfig)
    matDialogRef.afterClosed()
    .subscribe(res => {
      if(res){
        this._todoService.removeTodo(id).subscribe({
          next : data => {
            console.log(data)
            this.emitRemove.emit(data)
          },
          error : err => {
            console.log(err)
          }
        })
      }
    })
  }

  onEdit(todo: Itodo){
    this._todoService.setEditTodo(todo)
  }

}
