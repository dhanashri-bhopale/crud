import { Component, OnInit } from '@angular/core';
import { StdService } from '../../service/std.service';
import { Istd } from '../../model/std';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-std-dashboard',
  templateUrl: './std-dashboard.component.html',
  styleUrls: ['./std-dashboard.component.scss']
})
export class StdDashboardComponent implements OnInit {
  stdArr : Istd[] = []

  constructor(
    private _stdService : StdService,
    private _snackBar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.getStd()

    this.createNewStd()

    this.removeStd()

    this.updateStd()

  }

  getStd(){
    this._stdService.fetchStd() 
    .subscribe({
      next : data => {
        console.log(data)
        //convert object of object into array of object
        this.stdArr = data
      },
      error : err => {
        console.log(err)
      }
    })
  }

  createNewStd(){
    this._stdService.newStdObs$
    .subscribe({
      next : data => {
        this.stdArr.unshift(data)
        this._snackBar.openSnackBar(`The new Student Named ${data.fname} ${data.lname} Added Successfully!!!`)
      }
    })
  }

  removeStd(){
    this._stdService.removeStdObs$.subscribe(id => {
      let getIndex = this.stdArr.findIndex(s => s.id === id)
      this.stdArr.splice(getIndex, 1)
      this._snackBar.openSnackBar(`The Student with id ${id} Removed Successfully!!!`)
    })
  }

  updateStd(){
    this._stdService.updatedStdObs$.subscribe(updatedstd => {
      let getIndex = this.stdArr.findIndex(std => std.id === updatedstd.id)
      this.stdArr[getIndex] = updatedstd

      this._snackBar.openSnackBar(`The Student Named ${updatedstd.fname} ${updatedstd.lname} Updated Successfully!!!`)
    })
  }


}
