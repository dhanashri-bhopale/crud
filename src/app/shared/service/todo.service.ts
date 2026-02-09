import { Injectable } from '@angular/core';
import { Itodo } from '../model/todo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  todoArr: Array<Itodo> = [
    {
      todoItem: 'JavaScript',
      todoId: '123'
    },
    {
      todoItem: 'Flex',
      todoId: '124'
    },
    {
      todoItem: 'Angular',
      todoId: '125'
    },
    {
      todoItem: 'Rxjs',
      todoId: '126'
    }
  ]

  private editTodoSub : Subject<Itodo> = new Subject<Itodo>()
  editTodoObs$ : Observable<Itodo> = this.editTodoSub.asObservable()

  constructor() { }

  setEditTodo(todo: Itodo){
    this.editTodoSub.next(todo)
  }

  fetchTodo() : Observable<Itodo[]> {
    return of(this.todoArr)
  }

  createNewTodo(todo: Itodo) : Observable<Itodo> {
    return of(todo)
  }

  removeTodo(id: string) : Observable<Itodo> {
    let getIndex = this.todoArr.findIndex(todo => todo.todoId === id)
    this.todoArr.splice(getIndex, 1)
    return of(this.todoArr[0])
  }

  updatedTodo(todo : Itodo) : Observable<Itodo>{
    let getIndex = this.todoArr.findIndex(t => t.todoId === todo.todoId)
    this.todoArr[getIndex] = todo
    return of(todo)
  }
}
