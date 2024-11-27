import { NgModule } from '@angular/core';
import { AuthComponent } from "./auth/auth.component";
import { MainLayoutComponent } from "./layout/main-layout/main-layout.component";
import { Routes, RouterModule } from "@angular/router";
import { MyTasksComponent } from './pages/my-tasks/my-tasks.component';
import { TaskOfferComponent } from './pages/task-offer/task-offer.component';
import { SearchWorkcaseComponent } from './pages/search-workcase/search-workcase.component';
import { TaskGroupComponent } from './pages/task-group/task-group.component';
import { AuthGuardService as AuthGuard } from './auth/auth-guard.service.ts.service';
import { PlusComponent} from './pages/Plus/plus.component';
import { ReassignTaskComponent } from './shared/modals/reassign-task/reassign-task.component';
import { ReassignTaskBlComponent } from './shared/modals/reassign-task-bl/reassign-task-bl.component';

const appRoutes: Routes = [
  {
    path: "",
    redirectTo: "/auth",
    pathMatch: "full",
  },
  {
    path: "auth",
    component: AuthComponent,
  },
  {
    path: "",
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: "",
        redirectTo: "mytasks",
        pathMatch: "full",
      },
      {
        path: "mytasks",
        component : MyTasksComponent,
        loadChildren: () => import("./corbeille/corbeille.module").then((m) => m.CorbeilleModule),
        canActivate: [AuthGuard]
      },
      {
        path: "tasks-offers",
        component : TaskOfferComponent,
        canActivate: [AuthGuard]
      },
      {
        path: "search",
        component : SearchWorkcaseComponent,
        canActivate: [AuthGuard]
      },
      {
        path: "group-tasks",
        component : TaskGroupComponent,
        canActivate: [AuthGuard]
      },
      {
        path: "plus",
        component : PlusComponent,
        canActivate: [AuthGuard]
      },
      {
        path: "reassign-task",
        component : ReassignTaskComponent,
        canActivate: [AuthGuard]
      },
      {
        path: "reassign-task-bl",
        component : ReassignTaskBlComponent,
        canActivate: [AuthGuard]
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(appRoutes, {onSameUrlNavigation: 'reload', useHash: true})],
  exports: [RouterModule]
})
export class AppRoutingModule { }

