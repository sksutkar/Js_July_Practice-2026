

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
  CustomerService
} from '../services/customer.service';


@Component({

  selector: 'app-customers',

  templateUrl:
    './customers.component.html',

  styleUrls: [
    './customers.component.css'
  ]

})

export class CustomersComponent
implements OnInit {


  // Customer list

  customers: any[] = [];


  // Customer form

  customerForm: FormGroup;


  // Validation

  submitted = false;


  // Edit information

  isEditMode = false;


  selectedCustomerId:
  number | string | null = null;


  constructor(
  private formBuilder: FormBuilder,
  private customerService: CustomerService,
  private router: Router
) {

  this.customerForm =
    this.formBuilder.group({

      customerName: [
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

      phone: [
        '',
        [
          Validators.required,
          Validators.pattern(
            '^[0-9]{10}$'
          )
        ]
      ],

      address: [
        '',
        Validators.required
      ],

      idProof: [
        '',
        Validators.required
      ]

    });

}


  ngOnInit(): void {

    this.loadCustomers();

  }


  // Get form controls

  get formControls() {

    return this.customerForm.controls;

  }


  // Get customer data

  loadCustomers(): void {

    this.customerService

      .getCustomers()

      .subscribe({

        next: (data) => {

          this.customers = data;

          console.log(
            'Customers:',
            data
          );

        },

        error: (error) => {

          console.error(
            'Customer API error:',
            error
          );

          alert(
            'JSON Server सुरू करा.'
          );

        }

      });

  }


  // Add or update customer

  saveCustomer(): void {

    this.submitted = true;


    if (
      this.customerForm.invalid
    ) {

      alert(
        'Please enter valid customer information.'
      );

      return;

    }


    const customerData = {

      customerName:
        this.customerForm.value
          .customerName,

      email:
        this.customerForm.value
          .email,

      phone:
        this.customerForm.value
          .phone,

      address:
        this.customerForm.value
          .address,

      idProof:
        this.customerForm.value
          .idProof

    };


    // Update customer

    if (

      this.isEditMode &&

      this.selectedCustomerId
      !== null

    ) {

      this.customerService

        .updateCustomer(

          this.selectedCustomerId,

          customerData

        )

        .subscribe({

          next: () => {

            alert(
              'Customer updated successfully!'
            );

            this.loadCustomers();

            this.resetForm();

          },

          error: (error) => {

            console.error(
              'Update customer error:',
              error
            );

            alert(
              'Customer update failed.'
            );

          }

        });

    } else {


      // Add new customer

      this.customerService

        .addCustomer(
          customerData
        )

        .subscribe({

          next: (response) => {

  console.log(
    'Customer added:',
    response
  );

  alert(
    'Customer added successfully! Now complete the room booking.'
  );

  // Booking page automatically open

  this.router.navigate([
    '/bookings'
  ]);

},
          error: (error) => {

            console.error(
              'Add customer error:',
              error
            );

            alert(
              'Customer not added. Check JSON Server.'
            );

          }

        });

    }

  }


  // Edit customer

  editCustomer(
    customer: any
  ): void {

    this.isEditMode = true;


    this.selectedCustomerId =
      customer.id;


    this.customerForm.patchValue({

      customerName:
        customer.customerName,

      email:
        customer.email,

      phone:
        customer.phone,

      address:
        customer.address,

      idProof:
        customer.idProof

    });


    window.scrollTo({

      top: 0,

      behavior: 'smooth'

    });

  }


  // Delete customer

  deleteCustomer(
    id: number | string
  ): void {

    const result = confirm(

      'Do you want to delete this customer?'

    );


    if (!result) {

      return;

    }


    this.customerService

      .deleteCustomer(id)

      .subscribe({

        next: () => {

          alert(
            'Customer deleted successfully!'
          );


          this.customers =

            this.customers.filter(

              customer =>

                customer.id !== id

            );

        },

        error: (error) => {

          console.error(
            'Delete customer error:',
            error
          );

          alert(
            'Customer delete failed.'
          );

        }

      });

  }


  // Clear customer form

  resetForm(): void {

    this.customerForm.reset({

      customerName: '',

      email: '',

      phone: '',

      address: '',

      idProof: ''

    });


    this.submitted = false;


    this.isEditMode = false;


    this.selectedCustomerId =
      null;

  }

}