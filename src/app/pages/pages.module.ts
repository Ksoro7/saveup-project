import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyTasksComponent } from './my-tasks/my-tasks.component';
import { TaskGroupComponent } from './task-group/task-group.component';
import { TaskOfferComponent } from './task-offer/task-offer.component';
import { SearchWorkcaseComponent } from './search-workcase/search-workcase.component';
import { SharedModule } from '../shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbActiveModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { RouterModule } from '@angular/router';
import { SupervisionComponent } from './supervision/supervision.component';
import { NgSelectModule } from '@ng-select/ng-select';

@NgModule({
  declarations: [MyTasksComponent, TaskGroupComponent, TaskOfferComponent, SearchWorkcaseComponent, SupervisionComponent],
  imports: [
    CommonModule,
    SharedModule,
    NgSelectModule,
    FormsModule, 
    NgbModule,
    ReactiveFormsModule,
    RouterModule
  ],
  exports: [MyTasksComponent, TaskGroupComponent, TaskOfferComponent, SearchWorkcaseComponent],
  providers: [ NgbActiveModal]
  
})
export class PagesModule { }
