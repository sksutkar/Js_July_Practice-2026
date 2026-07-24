import {
  Component
} from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import {
  Router
} from '@angular/router';


@Component({

  selector: 'app-login',

  templateUrl:
    './login.component.html',

  styleUrls: [
    './login.component.css'
  ]

})

export class LoginComponent {


  // Login form

  loginForm: FormGroup;


  // Form submitted status

  submitted = false;


  constructor(

    private formBuilder:
    FormBuilder,

    private router:
    Router

  ) {


    // Create login form

    this.loginForm =

      this.formBuilder.group({


        email: [

          '',

          [

            Validators.required,

            Validators.email

          ]

        ],


        password: [

          '',

          [

            Validators.required,

            Validators.minLength(6)

          ]

        ]


      });

  }


  // Get form controls

  get formControls() {

    return this.loginForm.controls;

  }


  // Login method

  login(): void {


    this.submitted = true;


    // Stop if form is invalid

    if (

      this.loginForm.invalid

    ) {

      return;

    }


    console.log(

      'Login information:',

      this.loginForm.value

    );


    // Save login status for Auth Guard

    localStorage.setItem(

      'isLoggedIn',

      'true'

    );


    // Save logged-in user email

    localStorage.setItem(

      'userEmail',

      this.loginForm.value.email

    );


    // Show success message

    alert(

      'Login successful!'

    );


    // Open Dashboard

    this.router.navigate([

      '/dashboard'

    ]);

  }

}

