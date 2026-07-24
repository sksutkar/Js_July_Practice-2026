import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {



  signupForm: FormGroup;

  submitted = false;

  constructor(
  private formBuilder: FormBuilder,
  private router: Router
) {

    this.signupForm = this.formBuilder.group(
    {
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],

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
      ],

      confirmPassword: [
        '',
        Validators.required
      ]
    },
    {
      validators: this.passwordMatchValidator
    }
  );
  }

  get formControls() {
    return this.signupForm.controls;
  }

  passwordMatchValidator(
    form: AbstractControl
  ): ValidationErrors | null {

    const password =
      form.get('password')?.value;

    const confirmPassword =
      form.get('confirmPassword')?.value;

    if (password !== confirmPassword) {

      return {
        passwordMismatch: true
      };
    }

    return null;
  }

  signup(): void {

  this.submitted = true;

  if (this.signupForm.invalid) {
    return;
  }

  console.log(
    'Sign-up data:',
    this.signupForm.value
  );

  alert('Account created successfully!');

  // Open the login page
  this.router.navigate(['/login']);

}


}
