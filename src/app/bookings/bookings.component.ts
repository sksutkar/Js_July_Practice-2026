import {
  Component,
  OnInit
} from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import {
  Router
} from '@angular/router';

import {
  BookingService
} from '../services/booking.service';


@Component({

  selector: 'app-bookings',

  templateUrl:
    './bookings.component.html',

  styleUrls: [
    './bookings.component.css'
  ]

})

export class BookingsComponent
implements OnInit {


  // Booking list

  bookings: any[] = [];


  // Booking form

  bookingForm: FormGroup;


  // Form validation

  submitted = false;


  // Edit mode

  isEditMode = false;


  // Selected booking ID

  selectedBookingId:
  number | string | null = null;


  constructor(

    private formBuilder:
    FormBuilder,

    private bookingService:
    BookingService,

    private router:
    Router

  ) {


    this.bookingForm =

      this.formBuilder.group({


        customerName: [

          '',

          Validators.required

        ],


        roomNumber: [

          '',

          Validators.required

        ],


        checkInDate: [

          '',

          Validators.required

        ],


        checkOutDate: [

          '',

          Validators.required

        ],


        numberOfGuests: [

          1,

          [

            Validators.required,

            Validators.min(1)

          ]

        ],


        totalAmount: [

          null,

          [

            Validators.required,

            Validators.min(1)

          ]

        ],


        bookingStatus: [

          'Confirmed',

          Validators.required

        ]


      });

  }


  ngOnInit(): void {

    this.loadBookings();

  }


  // Get form controls

  get formControls() {

    return this.bookingForm.controls;

  }


  // Load all bookings

  loadBookings(): void {


    this.bookingService

      .getBookings()

      .subscribe({


        next: (data) => {


          this.bookings = data;


          console.log(

            'Bookings:',

            data

          );

        },


        error: (error) => {


          console.error(

            'Booking API error:',

            error

          );


          alert(

            'JSON Server सुरू करा.'

          );

        }

      });

  }


  // Add or update booking

  saveBooking(): void {


    this.submitted = true;


    // Check form validation

    if (

      this.bookingForm.invalid

    ) {


      alert(

        'Please enter valid booking information.'

      );


      return;

    }


    // Create booking object

    const bookingData = {


      customerName:

        this.bookingForm.value

          .customerName,


      roomNumber:

        this.bookingForm.value

          .roomNumber,


      checkInDate:

        this.bookingForm.value

          .checkInDate,


      checkOutDate:

        this.bookingForm.value

          .checkOutDate,


      numberOfGuests:

        Number(

          this.bookingForm.value

            .numberOfGuests

        ),


      totalAmount:

        Number(

          this.bookingForm.value

            .totalAmount

        ),


      bookingStatus:

        this.bookingForm.value

          .bookingStatus


    };


    // Update existing booking

    if (

      this.isEditMode &&

      this.selectedBookingId

      !== null

    ) {


      this.bookingService

        .updateBooking(

          this.selectedBookingId,

          bookingData

        )

        .subscribe({


          next: () => {


            alert(

              'Booking updated successfully!'

            );


            this.loadBookings();


            this.resetForm();

          },


          error: (error) => {


            console.error(

              'Booking update error:',

              error

            );


            alert(

              'Booking update failed.'

            );

          }

        });


    } else {


      // Add new booking


      this.bookingService

        .addBooking(

          bookingData

        )

        .subscribe({


          next: (response) => {


            console.log(

              'Booking completed:',

              response

            );


            // Add new booking to list

            this.bookings.push(

              response

            );


            // Show success message

            alert(

              'Room Booking Successfully Completed!'

            );


            // Open Dashboard automatically

            this.router.navigate([

              '/dashboard'

            ]);

          },


          error: (error) => {


            console.error(

              'Booking add error:',

              error

            );


            alert(

              'Booking not added. Check JSON Server.'

            );

          }

        });

    }

  }


  // Edit booking

  editBooking(

    booking: any

  ): void {


    this.isEditMode = true;


    this.selectedBookingId =

      booking.id;


    // Add selected data to form

    this.bookingForm.patchValue({


      customerName:

        booking.customerName,


      roomNumber:

        booking.roomNumber,


      checkInDate:

        booking.checkInDate,


      checkOutDate:

        booking.checkOutDate,


      numberOfGuests:

        booking.numberOfGuests,


      totalAmount:

        booking.totalAmount,


      bookingStatus:

        booking.bookingStatus


    });


    // Scroll to form

    window.scrollTo({

      top: 0,

      behavior: 'smooth'

    });

  }


  // Delete booking

  deleteBooking(

    id: number | string

  ): void {


    const result =

      confirm(

        'Do you want to delete this booking?'

      );


    if (!result) {

      return;

    }


    this.bookingService

      .deleteBooking(id)

      .subscribe({


        next: () => {


          alert(

            'Booking deleted successfully!'

          );


          // Remove deleted booking

          this.bookings =

            this.bookings.filter(

              booking =>

                booking.id !== id

            );

        },


        error: (error) => {


          console.error(

            'Booking delete error:',

            error

          );


          alert(

            'Booking delete failed.'

          );

        }

      });

  }


  // Clear form

  resetForm(): void {


    this.bookingForm.reset({


      customerName: '',


      roomNumber: '',


      checkInDate: '',


      checkOutDate: '',


      numberOfGuests: 1,


      totalAmount: null,


      bookingStatus:

        'Confirmed'


    });


    this.submitted = false;


    this.isEditMode = false;


    this.selectedBookingId =

      null;

  }

}