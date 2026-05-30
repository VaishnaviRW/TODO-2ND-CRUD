import { Component, OnInit } from '@angular/core';
import { todoArr } from 'src/app/consts/todo';
import { Itodo } from 'src/app/models/todo';
import { SnakbarService } from 'src/app/services/snakbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  tododata !: Array<Itodo>
  gettodoforEdit!: Itodo
  constructor(
    private _snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
    if(localStorage.getItem('todoArr')){
      this.tododata = JSON.parse(localStorage.getItem('todoArr') || '[]')
    }
    else{
      this.tododata = []
    }
   
  }

  onchecked(todo: Itodo) {
    let getindex = this.tododata.findIndex((ele) => ele.todoId === todo.todoId)
    this.tododata[getindex] = todo
    console.log(this.tododata);

    localStorage.setItem('todoArr', JSON.stringify(this.tododata))
  }

  addtodo(todo: Itodo) {
    this.tododata.push(todo)
    this._snakbar.opensnakbar(`The todo item with id ${todo.todoId} is added successfully!!!`)
    localStorage.setItem('todoArr', JSON.stringify(this.tododata))
  }

  onRemovetodo(id: number) {
    let getindex = this.tododata.findIndex((eel) => eel.todoId === id)
    let item = this.tododata.splice(getindex, 1)

    this._snakbar.opensnakbar(`The todo item with id ${item[0].todoId} is removed successfully!!!`)
    localStorage.setItem('todoArr', JSON.stringify(this.tododata))
  }

  getedittodo(todo: Itodo) {
    this.gettodoforEdit = todo
  }

  onUpdatetodo(todo : Itodo){
    let getindex = this.tododata.findIndex((ele) => ele.todoId === todo.todoId)
    this.tododata[getindex] = todo

    this._snakbar.opensnakbar(`The todo item with id ${todo.todoId} is Updated successfully!!!`)
    localStorage.setItem('todoArr', JSON.stringify(this.tododata))
  }
}
