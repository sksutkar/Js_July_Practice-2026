import { Component, OnInit } from '@angular/core';
import { DashService } from '../dash.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-crud',
  templateUrl: './crud.component.html',
  styleUrls: ['./crud.component.css']
})
export class CrudComponent implements OnInit {


  UserList: any[] = [];

  constructor(private _https: DashService, private Router: Router) {

  }

  ngOnInit(): void {
    this.GetUser();
  }

  GetUser() {
    this._https.getUser().subscribe((res: any) => {
      this.UserList = res;
    })
  }

  DeleteUserList(id: number) {
    this._https.deteleUser(id).subscribe(() => {
      alert("Data Deleted Successfully");
      this.GetUser();
    })
  }


  UpdateUserList(item: any) {

    this.Router.navigate(['/dashborad'], {
      state: { user: item }
    });

  }


 logout() {

  localStorage.removeItem('loginUser');
  localStorage.removeItem('login');

  this.Router.navigate(['/login']);

}


}
