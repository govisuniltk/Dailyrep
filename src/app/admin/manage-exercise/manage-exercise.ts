import { Component, Input, input, inputBinding, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-manage-exercise',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './manage-exercise.html',
  styleUrl: './manage-exercise.css'
})
export class ManageExercise implements OnInit {
  @Input() id!: string;
  exerciseForm: FormGroup;
  isSubmitting: boolean = false;
  exerciseId: string | null = null;


  constructor(
    private fb: FormBuilder,
    private api: Api,
    private router: Router,
    private route: ActivatedRoute
  ) {
    // Initialize the form with validation
    this.exerciseForm = this.fb.group({
      name: ['', [Validators.required]],
      level: ['', [Validators.required]],
      force: ['', [Validators.required]],
      mechanic: ['', [Validators.required]],
      equipment: ['body only', [Validators.required]],
      category: ['strength', [Validators.required]],
      primaryMuscles: ['', [Validators.required]], // Will be converted to array
      secondaryMuscles: [''], // Will be converted to array
      instructions: ['', [Validators.required]], // Will be converted to array
      image1: [''],
      image2: ['']
    });
  }

  ngOnInit(): void {
    // Check if we are in "Edit" mode by looking for an ID in the URL
    this.exerciseId = this.route.snapshot.paramMap.get('id');
    if (this.exerciseId) {
      this.getExerciseDetails(this.exerciseId);
    }
  }

  // Fetch details if editing (for the Edit Route)
  getExerciseDetails(id: string) {
    this.api.viewExerciseAPI(id).subscribe({
      next: (res: any) => {
        this.exerciseForm.patchValue({
          name: res.name,
          level: res.level,
          force: res.force,
          mechanic: res.mechanic,
          equipment: res.equipment,
          category: res.category,
          primaryMuscles: res.primaryMuscles.join(', '),
          secondaryMuscles: res.secondaryMuscles.join(', '),
          instructions: res.instructions.join('\n'),
          image1: res.images[0] || '',
          image2: res.images[1] || ''
        });
      },
      error: (err) => {
        console.error("Error fetching exercise:", err);
        alert("Failed to load exercise details");
      }
    });
  }

  addExercise() {
  if (this.exerciseForm.valid) {
    this.isSubmitting = true;
    const { name } = this.exerciseForm.value;

    // Create a slug ID, and add a timestamp to ensure it is ALWAYS unique
    const uniqueSlug = name.trim().replace(/\s+/g, '_') + '_' + Date.now();

    const requestBody = {
      ...this.exerciseForm.value,
      id: uniqueSlug, // Ensuring this is a string, not null
      primaryMuscles: this.exerciseForm.value.primaryMuscles.split(',').map((m: any) => m.trim()),
      secondaryMuscles: this.exerciseForm.value.secondaryMuscles ? this.exerciseForm.value.secondaryMuscles.split(',').map((m: any) => m.trim()) : [],
      instructions: this.exerciseForm.value.instructions.split('\n').filter((i: any) => i.trim() !== ''),
      images: [this.exerciseForm.value.image1, this.exerciseForm.value.image2].filter(img => img)
    };

    this.api.addExerciseAPI(requestBody).subscribe({
      next: (res) => {
        alert("Added Successfully!");
        this.router.navigateByUrl('/admin/exercise-list');
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error("Full Error Object:", err);
        alert("Failed. Check if Backend is ignoring the ID field.");
      }
    });
  }
}

editExercise() {
  if (this.exerciseForm.valid && this.exerciseId) {
    this.isSubmitting = true;

    // Prepare the body - we keep the same internal logic for arrays
    const requestBody = {
      ...this.exerciseForm.value,
      // Note: We don't generate a new uniqueSlug here because we are updating an existing record
      primaryMuscles: this.exerciseForm.value.primaryMuscles.split(',').map((m: any) => m.trim()),
      secondaryMuscles: this.exerciseForm.value.secondaryMuscles ? 
                        this.exerciseForm.value.secondaryMuscles.split(',').map((m: any) => m.trim()) : [],
      instructions: this.exerciseForm.value.instructions.split('\n').filter((i: any) => i.trim() !== ''),
      images: [this.exerciseForm.value.image1, this.exerciseForm.value.image2].filter(img => img)
    };

    // Use your API service to update the exercise
    // Assuming your API service has an editExerciseAPI(id, body) method
    this.api.editExerciseAPI(this.exerciseId, requestBody).subscribe({
      next: (res) => {
        alert("Updated Successfully!");
        this.router.navigateByUrl('/admin/exercise-list');
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error("Update Error:", err);
        alert("Failed to update exercise.");
      }
    });
  }
}
}