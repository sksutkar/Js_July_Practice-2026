import {
  Component
} from '@angular/core';

import {
  Router
} from '@angular/router';


@Component({

  selector: 'app-dashboard',

  templateUrl:
    './dashboard.component.html',

  styleUrls: [
    './dashboard.component.css'
  ]

})

export class DashboardComponent {


  constructor(

    private router:
    Router

  ) {}


  // Logout user

  logout(): void {


    // Remove login status

    localStorage.removeItem(

      'isLoggedIn'

    );


    // Remove logged-in user email

    localStorage.removeItem(

      'userEmail'

    );


    // Show logout message

    alert(

      'Logout successful!'

    );


    // Open Login page

    this.router.navigate([

      '/login'

    ]);

  }

}