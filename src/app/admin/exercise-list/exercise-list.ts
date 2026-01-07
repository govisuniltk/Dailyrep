import { Component, OnInit } from '@angular/core';
import { Api } from '../../services/api';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination'; // 1. Add this

@Component({
  selector: 'app-exercise-list',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule, NgxPaginationModule], // 2. Add here
  templateUrl: './exercise-list.html',
  styleUrl: './exercise-list.css'
})
export class ExerciseList implements OnInit {
  allExercises: any[] = [];
  dummyAllExercises: any[] = [];
  searchKey: string = '';

  // Pagination Properties
  p: number = 1; // 3. Use 'p' for consistency
  itemsPerPage: number = 5;

  constructor(private api: Api) {}

  ngOnInit() {
    this.getAllExercise();
  }

  getAllExercise() {
    this.api.getAllExercisesAPI().subscribe((res: any) => {
      this.allExercises = res;
      this.dummyAllExercises = res;
    });
  }

  filterAllExercises() {
    this.p = 1; 
    const query = this.searchKey.toLowerCase();
    this.allExercises = this.dummyAllExercises.filter((item: any) =>
      item.name.toLowerCase().includes(query) || 
      item.category.toLowerCase().includes(query)
    );
  }

  // 4. Add the scroll-to-top handler
  handlePageChange(event: number) {
    this.p = event;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deleteExercise(id: any) {
    if (confirm("Are you sure you want to delete this exercise?")) {
      this.api.deleteExerciseAPI(id).subscribe({
        next: (res: any) => {
          this.getAllExercise();
        },
        error: (err: any) => alert("Failed to delete exercise.")
      });
    }
  }
}