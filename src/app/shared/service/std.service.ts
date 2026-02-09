import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Istd } from '../model/std';

@Injectable({
  providedIn: 'root'
})
export class StdService {

  private newStdSub$ : Subject<Istd> = new Subject<Istd>()
  newStdObs$ : Observable<Istd> = this.newStdSub$.asObservable()

  private removeStdSub : Subject<string> = new Subject<string>()
  removeStdObs$ : Observable<string> = this.removeStdSub.asObservable()

  private editStdSub : Subject<Istd> = new Subject<Istd>()
  editStdObs$ : Observable<Istd> = this.editStdSub.asObservable()

  private updatedStdSub : Subject<Istd> = new Subject<Istd>()
  updatedStdObs$ : Observable<Istd> = this.updatedStdSub.asObservable()

  constructor(
    private _httpClient : HttpClient
  ) { }

  BASE_URL : string = environment.BASE_URL;
  STD_URL : string = `${this.BASE_URL}/students.json`


  fetchStd() : Observable<Istd[]>{
    return this._httpClient.get<Istd[]>(this.STD_URL).pipe(
      map((obj : Istd[]) => {
        let stdArr = []
        for (const key in obj){
          stdArr.unshift({...obj[key], id : key})
        }
        return stdArr
      })
    )
  }

  createStd(std : Istd) : Observable<any>{
    return this._httpClient.post(this.STD_URL, std)
  }

  setNewStd(newStd : Istd){
    this.newStdSub$.next(newStd)
  }

  removeStd(id: string) : Observable<string>{
    let REMOVE_URL : string = `${this.BASE_URL}/students/${id}.json`
    return this._httpClient.delete<string>(REMOVE_URL)
  }

  setRemove(id : string){
    this.removeStdSub.next(id)
  }

  setEditStd(std : Istd){
    this.editStdSub.next(std)
  }

  updatedStd(updatedStd : Istd) : Observable<Istd>{
    let UPDATED_URL : string = `${this.BASE_URL}/students/${updatedStd.id}.json`

    return this._httpClient.patch<Istd>(UPDATED_URL, updatedStd)
  }

  setUpdatedStd(std : Istd){
    this.updatedStdSub.next(std)
  }
}
