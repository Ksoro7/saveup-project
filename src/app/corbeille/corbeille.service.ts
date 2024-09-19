import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CorbeilleService {
  public task = new BehaviorSubject([]);

  currentTask = this.task.asObservable();

  public setCurrentTask(selectedTask: any) {
    this.task.next(selectedTask);
  }
}
