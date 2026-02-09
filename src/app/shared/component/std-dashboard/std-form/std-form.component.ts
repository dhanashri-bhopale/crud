import {
  Component,
  EventEmitter,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { NgForm } from '@angular/forms';
import { Observable, Subject } from 'rxjs';
import { Istd } from 'src/app/shared/model/std';
import { StdService } from 'src/app/shared/service/std.service';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.scss'],
})
export class StdFormComponent implements OnInit {
  @ViewChild('stdForm') stdForm!: NgForm;
  isInEditMode: boolean = false;
  editId!: string;

  constructor(private _stdService: StdService) {}

  ngOnInit(): void {
    this.patchValue();
  }

  onAddStd() {
    if (this.stdForm.valid) {
      let stdObj: Istd = {
        ...this.stdForm.value,
      };
      this._stdService.createStd(stdObj).subscribe({
        next: (data) => {
          console.log(data);

          this.stdForm.reset();
          this._stdService.setNewStd({ ...stdObj, id: data.name });
        },
        error: (err) => {
          console.log(err);
        },
      });
    }
  }

  patchValue() {
    this._stdService.editStdObs$.subscribe(std => {
      if (std) {
        this.isInEditMode = true;
        this.editId = std.id;
        console.log(this.editId);
        this.stdForm.form.patchValue(std);
      }
    });
  }

  onUpdate() {
    if (this.stdForm.valid) {
      let UPDATED_OBJ: Istd = { ...this.stdForm.value, id: this.editId };
      console.log(UPDATED_OBJ);

      this._stdService.updatedStd(UPDATED_OBJ).subscribe({
        next: data => {
          console.log(data);
          this.stdForm.reset();
          this.isInEditMode = false;
          this._stdService.setUpdatedStd(data);
        },
        error: err => {
          console.log(err);
        },
      });
    }
  }
}
