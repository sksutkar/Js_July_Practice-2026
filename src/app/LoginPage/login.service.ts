import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  readonly BaseUrls = ' http://localhost:3000/'
  constructor(private _Https: HttpClient) { }

savedata(url: string, data: any) {
  return this._Https.post(this.BaseUrls + url, data);
}
  getdata(Urls: string) {
    return this._Https.get(this.BaseUrls + Urls);
  }
}
