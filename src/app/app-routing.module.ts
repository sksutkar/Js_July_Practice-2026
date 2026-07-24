import {
  NgModule
} from '@angular/core';

import {
  RouterModule,
  Routes
} from '@angular/router';

import {
  SignupComponent
} from './signup/signup.component';

import {
  LoginComponent
} from './login/login.component';

import {
  DashboardComponent
} from './dashboard/dashboard.component';

import {
  RoomsComponent
} from './rooms/rooms.component';

import {
  CustomersComponent
} from './customers/customers.component';

import {
  BookingsComponent
} from './bookings/bookings.component';

import {
  AuthGuard
} from './guards/auth.guard';


const routes: Routes = [

  // Default page

  {
    path: '',

    redirectTo: 'login',

    pathMatch: 'full'
  },


  // Signup page

  {
    path: 'signup',

    component:
      SignupComponent
  },


  // Login page

  {
    path: 'login',

    component:
      LoginComponent
  },


  // Protected Dashboard

  {
    path: 'dashboard',

    component:
      DashboardComponent,

    canActivate: [
      AuthGuard
    ]
  },


  // Protected Rooms

  {
    path: 'rooms',

    component:
      RoomsComponent,

    canActivate: [
      AuthGuard
    ]
  },


  // Protected Customers

  {
    path: 'customers',

    component:
      CustomersComponent,

    canActivate: [
      AuthGuard
    ]
  },


  // Protected Bookings

  {
    path: 'bookings',

    component:
      BookingsComponent,

    canActivate: [
      AuthGuard
    ]
  },


  // Invalid URL

  {
    path: '**',

    redirectTo: 'login'
  }

];


@NgModule({

  imports: [

    RouterModule.forRoot(
      routes
    )

  ],

  exports: [

    RouterModule

  ]

})

export class AppRoutingModule {}