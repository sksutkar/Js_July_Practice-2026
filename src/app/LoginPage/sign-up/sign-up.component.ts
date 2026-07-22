import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoginService } from '../login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent implements OnInit {

  SignUpFrom!: FormGroup;

  constructor(
    private FB: FormBuilder,
    private _login: LoginService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.createForms();
  }

  createForms() {

    this.SignUpFrom = this.FB.group({

      user: ['', Validators.required],

      User_Emails: ['', [Validators.required, Validators.email]],

      mobile: ['', [
        Validators.required,
        Validators.pattern('^[0-9]{10}$')
      ]],

      Passwords: ['', [
        Validators.required,
        Validators.minLength(6)
      ]]

    });

  }

  SignUp() {

    if (this.SignUpFrom.invalid) {

      this.SignUpFrom.markAllAsTouched();
      alert('Please fill all fields');
      return;

    }

    this._login.savedata('login', this.SignUpFrom.value)
      .subscribe({

        next: () => {

          alert('Sign Up Successful');
          this.router.navigate(['/login']);

        },

        error: (err) => {

          console.log(err);
          alert('Something went wrong');

        }

      });

  }

}