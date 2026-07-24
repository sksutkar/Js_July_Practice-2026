import {
  Injectable
} from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import {
  Observable
} from 'rxjs';


@Injectable({

  providedIn: 'root'

})

export class RoomService {


  private apiUrl =

    'http://localhost:3000/rooms';


  constructor(

    private http: HttpClient

  ) {}


  // Get all rooms

  getRooms():

  Observable<any[]> {


    return this.http.get<any[]>(

      this.apiUrl

    );

  }


  // Add room

  addRoom(

    room: any

  ): Observable<any> {


    return this.http.post<any>(

      this.apiUrl,

      room

    );

  }


  // Update room

  updateRoom(

    id: number | string,

    room: any

  ): Observable<any> {


    return this.http.put<any>(

      `${this.apiUrl}/${id}`,

      room

    );

  }


  // Delete room

  deleteRoom(

    id: number | string

  ): Observable<any> {


    return this.http.delete<any>(

      `${this.apiUrl}/${id}`

    );

  }

}