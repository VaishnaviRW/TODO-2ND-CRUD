import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/models/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges{

  isineditmode: boolean = false
  @ViewChild('todoform') todoform!: NgForm
  @Output() emitnewobj : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Output() emitupdateobj : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Input() geteditobj! :Itodo
  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['geteditobj'].currentValue){
      this.isineditmode = true
      this.todoform.form.patchValue(this.geteditobj)
    }
  }

  ngOnInit(): void {
  }

  onAddTodo() {
    if(this.todoform.valid){
      let newobj : Itodo = {
        ...this.todoform.value, todoId : Date.now()
      }

      this.emitnewobj.emit(newobj)
      this.todoform.reset()
    }
  }

  onUpdatetodo(){
    if(this.todoform.valid){
      let newUpdate_obj : Itodo = {
        ...this.todoform.value, todoId : this.geteditobj.todoId
      }

      this.emitupdateobj.emit(newUpdate_obj)
      this.isineditmode = false
      this.todoform.reset()
    }
  }
}
