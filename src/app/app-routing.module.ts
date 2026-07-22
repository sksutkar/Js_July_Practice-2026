import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './LoginPage/login/login.component';
import { SignUpComponent } from './LoginPage/sign-up/sign-up.component';
import { DashboradComponent } from './Home/dashborad/dashborad.component';
import { CrudComponent } from './Home/crud/crud.component';
import { AuthGuard } from './auth/auth.guard';

const routes: Routes = [
  {
    path: '',
    component: LoginComponent
  },
  {
    path: "login",
    component: LoginComponent
  },
  {
    path: "sign-up",
    component: SignUpComponent
  },
  {
    path: 'dashborad',
    component: DashboradComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'crud',
    component: CrudComponent,
    canActivate: [AuthGuard]
  },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
