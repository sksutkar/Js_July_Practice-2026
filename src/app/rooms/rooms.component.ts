import {

  Component,

  OnInit

} from '@angular/core';

import { Router } from '@angular/router';

import {

  FormBuilder,

  FormGroup,

  Validators

} from '@angular/forms';


import {

  RoomService

} from '../services/room.service';


@Component({

  selector: 'app-rooms',

  templateUrl:

    './rooms.component.html',

  styleUrls: [

    './rooms.component.css'

  ]

})


export class RoomsComponent

implements OnInit {


  // Room list

  rooms: any[] = [];


  // Form

  roomForm: FormGroup;


  // Form submitted

  submitted = false;


  // Edit mode

  isEditMode = false;


  // Selected room ID

  selectedRoomId:

  number | string | null = null;


  constructor(

    private formBuilder:

    FormBuilder,


    private roomService:

    RoomService,


      private router: Router

  ) {


   this.roomForm = this.formBuilder.group({

    roomNumber: [
      '',
      Validators.required
    ],

    roomType: [
      '',
      Validators.required
    ],

    price: [
      null,
      [
        Validators.required,
        Validators.min(1)
      ]
    ],

    status: [
      'Available',
      Validators.required
    ]

  });

  }


  ngOnInit(): void {


    this.loadRooms();

  }


  // Get form controls

  get formControls() {


    return this.roomForm.controls;

  }


  // Load all rooms

  loadRooms(): void {


    this.roomService

      .getRooms()

      .subscribe({


        next: (data) => {


          this.rooms = data;


          console.log(

            'Rooms:',

            data

          );

        },


        error: (error) => {


          console.error(

            'Get room error:',

            error

          );


          alert(

            'JSON Server सुरू करा.'

          );

        }


      });

  }


  // Add or update room

  saveRoom(): void {


    this.submitted = true;


    console.log(

      'Form:',

      this.roomForm.value

    );


    if (

      this.roomForm.invalid

    ) {


      alert(

        'Please fill all information.'

      );


      return;

    }


    const roomData = {


      roomNumber:

        this.roomForm.value

          .roomNumber,


      roomType:

        this.roomForm.value

          .roomType,


      price:

        Number(

          this.roomForm.value

            .price

        ),


      status:

        this.roomForm.value

          .status


    };


    // Update room


    if (

      this.isEditMode &&

      this.selectedRoomId

      !== null

    ) {


      this.roomService

        .updateRoom(

          this.selectedRoomId,

          roomData

        )

        .subscribe({


          next: (

            response

          ) => {


            console.log(

              'Updated:',

              response

            );


            alert(

              'Room updated successfully!'

            );


            this.loadRooms();


            this.resetForm();

          },


          error: (

            error

          ) => {


            console.error(

              'Update error:',

              error

            );


            alert(

              'Room update failed.'

            );

          }


        });


    } else {


      // Add new room


      this.roomService

        .addRoom(

          roomData

        )

        .subscribe({


          next: (response) => {

  console.log(
    'Room added:',
    response
  );

  alert(
    'Room added successfully! Now add customer details.'
  );

  // Customers page automatically open

  this.router.navigate([
    '/customers'
  ]);

},


          error: (

            error

          ) => {


            console.error(

              'Add error:',

              error

            );


            alert(

              'Room not added. Check JSON Server.'

            );

          }


        });

    }

  }


  // Edit room

  editRoom(

    room: any

  ): void {


    this.isEditMode = true;


    this.selectedRoomId =

      room.id;


    this.roomForm.patchValue({


      roomNumber:

        room.roomNumber,


      roomType:

        room.roomType,


      price:

        room.price,


      status:

        room.status


    });


    window.scrollTo({

      top: 0,

      behavior: 'smooth'

    });

  }


  // Delete room

  deleteRoom(

    id: number | string

  ): void {


    const result =

      confirm(

        'Do you want to delete this room?'

      );


    if (!result) {


      return;

    }


    this.roomService

      .deleteRoom(id)

      .subscribe({


        next: () => {


          alert(

            'Room deleted successfully!'

          );


          this.rooms =

            this.rooms.filter(

              room =>

                room.id !== id

            );

        },


        error: (

          error

        ) => {


          console.error(

            'Delete error:',

            error

          );


          alert(

            'Room delete failed.'

          );

        }


      });

  }


  // Clear form

  resetForm(): void {


    this.roomForm.reset({


      roomNumber: '',


      roomType: '',


      price: null,


      status:

        'Available'


    });


    this.submitted = false;


    this.isEditMode = false;


    this.selectedRoomId =

      null;

  }

}