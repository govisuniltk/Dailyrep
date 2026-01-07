import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Api } from '../../services/api';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common'; // Important for [ngClass] or dynamic classes

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contact.html',
  // Removed styleUrl as we are using Tailwind
})
export class Contact {
  testimonyForm: FormGroup;

  constructor(private fb: FormBuilder, private api: Api, private router: Router) {
    this.testimonyForm = this.fb.group({
      name: ["", [Validators.required, Validators.pattern('[a-zA-Z ]*')]],
      email: ["", [Validators.required, Validators.email]],
      message: ["", [Validators.required]],
    });
  }

  addTestimony() {
    if (this.testimonyForm.valid) {
      this.api.addTestimonyAPI(this.testimonyForm.value).subscribe({
        next: (res: any) => {
          alert(`Success! Thank you ${res.name} for your feedback.`);
          this.testimonyForm.reset();
        },
        error: (err: any) => {
          alert("Something went wrong. Please try again later.");
        }
      });
    } else {
      // Mark all as touched to show validation errors
      this.testimonyForm.markAllAsTouched();
    }
  }
}