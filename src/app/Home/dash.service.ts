import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DashService {

  constructor(private _Https: HttpClient) { }

  addsUser(data: any) {
    return this._Https.post(`http://localhost:3000/Sus`, data);
  }

  getUser() {
    return this._Https.get(`http://localhost:3000/Sus`);
  }

  deteleUser(id: number) {
    return this._Https.delete(`http://localhost:3000/Sus/${id}`);
  }


  updateUser(id: number,data: any) {
    return this._Https.put(`http://localhost:3000/Sus/${id}`, data);
  }

}



//  private readonly baseUrl = 'http://localhost:3000/Sus';

//   constructor(private http: HttpClient) { }

//   // Add User
//   addUser(data: any) {
//     return this.http.post(this.baseUrl, data);
//   }

//   // Get All Users
//   getUsers() {
//     return this.http.get(this.baseUrl);
//   }

//   // Delete User
//   deleteUser(id: number) {
//     return this.http.delete(`${this.baseUrl}/${id}`);
//   }

//   // Update User
//   updateUser(id: number, data: any) {
//     return this.http.put(`${this.baseUrl}/${id}`, data);
//   }