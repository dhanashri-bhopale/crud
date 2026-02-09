import { Component, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Istd } from 'src/app/shared/model/std';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';
import { StdService } from 'src/app/shared/service/std.service';

@Component({
  selector: 'app-std-list',
  templateUrl: './std-list.component.html',
  styleUrls: ['./std-list.component.scss']
})
export class StdListComponent implements OnInit {
  @Input() stdArr !: Array<Istd>

  constructor(
    private _matDialog : MatDialog,
    private _stdService : StdService
  ) { }

  ngOnInit(): void {
  }

  trackById(index: number, std: Istd){
    return std.id
  }

  onRemove(id : string){
    let matConfig = new MatDialogConfig()
    matConfig.disableClose = true
    matConfig.data = `Are You Sure You Want to Remove This Student <strong> ${id} </strong>`

    this._matDialog.open(GetConfirmComponent, matConfig)
    .afterClosed().subscribe(data => {
      if(data){
        this._stdService.removeStd(id)
        .subscribe({
          next : id => {
            this._stdService.setRemove(id)
          },
          error : err => {
            console.log(err)
          }
        })
          
      }
    })
    
  }

  onEdit(std: Istd){
    this._stdService.setEditStd(std)
  }

}

