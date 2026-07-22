import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DashService } from '../dash.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashborad',
  templateUrl: './dashborad.component.html',
  styleUrls: ['./dashborad.component.css']
})
export class DashboradComponent implements OnInit {

  UserForms!: FormGroup;
  editId: number = 0;

  constructor(private _https: DashService, private _fb: FormBuilder, private Router: Router) { }

  ngOnInit(): void {


    this.CreateForms();

    const data = history.state.user;

    if (data) {

      this.editId = data.id;

      this.UserForms.patchValue({
        userId: data.userId,
        userName: data.userName,
        gender: data.gender,
        phoneNo: data.phoneNo,
        email: data.email
      });

    }

  }

  CreateForms() {
    this.UserForms = this._fb.group({
      userId: ['', Validators.required],
      userName: ['', Validators.required],
      gender: ['', Validators.required],
      phoneNo: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.email]]
    })
  }


  SaveData() {
    if (this.editId > 0) {

      this._https.updateUser(this.editId, this.UserForms.value)
        .subscribe(() => {

          alert("Data Updated Successfully");
          this.Router.navigate(['/crud']);

        });

    } else {

      this._https.addsUser(this.UserForms.value)
        .subscribe(() => {

          alert("Data Added Successfully");
          this.Router.navigate(['/crud']);

        });

    }
  }

  Submit() {
    this.SaveData();
  }




  NavigateToList() {
    this.Router.navigate(['/crud'])
  }


}
