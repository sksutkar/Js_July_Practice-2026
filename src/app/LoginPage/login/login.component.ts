import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LoginService } from '../login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  LoginForms!: FormGroup

  constructor(private _FB: FormBuilder, private LoginHttps: LoginService, private Rotue: Router) { }


  ngOnInit(): void {
    this.LoginForms = this._FB.group({
      User_Emails: ['', [Validators.required, Validators.email]],
      Passwords: ['', [Validators.required]],
    })
  }

  login() {

    if (this.LoginForms.invalid) {

      this.LoginForms.markAllAsTouched();
      alert('Please enter Email and Password');
      return;

    }

    const email = this.LoginForms.value.User_Emails;
    const password = this.LoginForms.value.Passwords;

    this.LoginHttps.getdata(
      `login?User_Emails=${email}&Passwords=${password}`
    ).subscribe((res: any) => {

      if (res.length > 0) {

        localStorage.setItem('loginUser', 'true');
        localStorage.setItem('login', JSON.stringify(res[0]));

        alert('Login Successful');
        this.Rotue.navigate(['/crud']);

      } else {

        alert('Invalid Email or Password');

      }

    });

  }

}
