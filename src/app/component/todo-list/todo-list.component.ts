import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Itodo } from 'src/app/models/todo';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() todoarr!:Array<Itodo>
  @Output() emitchecket : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Output() emiteditobj : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Output() emitremoveId : EventEmitter<number> = new EventEmitter<number>()
  constructor(
    private Matdilog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  trackbyfun(index : number, item:Itodo){
    return item.todoId
  }

  onChecked(event : any, todo : Itodo)
  {
    todo.isConfirm = event.checked;
    this.emitchecket.emit(todo)
  }

  onRemove(id:number){
    this.Matdilog.open(GetconfirmComponent, {
      width:'450px',
      disableClose:true,
      data:`Are you sure do you want to remove this todo item with id ${id}`
    }).afterClosed().subscribe({
      next:res => {
        if(res === true){
          this.emitremoveId.emit(id)
        }
      },
      error: err => {
        console.log(err);
        
      }
    })
  }

  onEdit(todo:Itodo){
    this.emiteditobj.emit(todo)
  }
}
