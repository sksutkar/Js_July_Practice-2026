import { Injectable } from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import {
  Observable
} from 'rxjs';


@Injectable({
  providedIn: 'root'
})

export class BookingService {

  private apiUrl =
    'http://localhost:3000/bookings';


  constructor(
    private http: HttpClient
  ) {}


  // Get all bookings

  getBookings(): Observable<any[]> {

    return this.http.get<any[]>(
      this.apiUrl
    );

  }


  // Add new booking

  addBooking(
    booking: any
  ): Observable<any> {

    return this.http.post<any>(

      this.apiUrl,

      booking

    );

  }


  // Update booking

  updateBooking(

    id: number | string,

    booking: any

  ): Observable<any> {

    return this.http.put<any>(

      `${this.apiUrl}/${id}`,

      booking

    );

  }


  // Delete booking

  deleteBooking(

    id: number | string

  ): Observable<any> {

    return this.http.delete<any>(

      `${this.apiUrl}/${id}`

    );

  }

}