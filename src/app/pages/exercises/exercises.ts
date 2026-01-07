import { Component, OnInit } from '@angular/core';
import { Api } from '../../services/api';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { Router } from '@angular/router';

@Component({
  selector: 'app-exercises',
  standalone: true,
  imports: [FormsModule, CommonModule, NgxPaginationModule],
  templateUrl: './exercises.html',
  styleUrl: './exercises.css'
})
export class Exercises implements OnInit {
  allExercises: any[] = [];
  dummyAllExercises: any[] = [];
  categoryArray: any[] = [];
  levelArray: any[] = [];
  equipmentArray: any[] = [];
  primaryMusclesArray: any[] = [];

  // Pagination State
  p: number = 1;
  itemsPerPage: number = 9;

  searchKey: string = '';
  selectedCategory: string = 'All';
  selectedLevel: string = 'All';
  selectedEquipment: string = 'All';
  selectedMuscle: string = 'All';

  constructor(private api: Api, private router: Router) {}

  ngOnInit() {
    this.getAllExercises();
  }

  getAllExercises() {
    this.api.getAllExercisesAPI().subscribe((res: any) => {
      this.allExercises = res;
      this.dummyAllExercises = [...res];

      // Extract unique values for filters
      this.categoryArray = [...new Set(res.map((item: any) => item.category))];
      this.levelArray = [...new Set(res.map((item: any) => item.level))];
      this.equipmentArray = [...new Set(res.map((item: any) => item.equipment))];
      this.primaryMusclesArray = [...new Set(res.flatMap((item: any) => item.primaryMuscles))];
    });
  }

  filterAllExercises() {
    const query = this.searchKey.toLowerCase();
    this.allExercises = this.dummyAllExercises.filter((item: any) => {
      return (
        (this.selectedCategory === 'All' || item.category?.toLowerCase() === this.selectedCategory.toLowerCase()) &&
        (this.selectedLevel === 'All' || item.level?.toLowerCase() === this.selectedLevel.toLowerCase()) &&
        (this.selectedEquipment === 'All' || item.equipment?.toLowerCase() === this.selectedEquipment.toLowerCase()) &&
        (this.selectedMuscle === 'All' || item.primaryMuscles?.includes(this.selectedMuscle)) &&
        (query === '' || item.name.toLowerCase().includes(query))
      );
    });
    this.p = 1; // Reset to page 1 on filter
  }

  handlePageChange(event: number) {
    this.p = event;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  resetFilters() {
    this.selectedCategory = 'All';
    this.selectedLevel = 'All';
    this.selectedEquipment = 'All';
    this.selectedMuscle = 'All';
    this.searchKey = '';
    this.allExercises = [...this.dummyAllExercises];
    this.p = 1;
  }

  viewExercise(exerciseId: string) {
    if (sessionStorage.getItem('token')) {
      this.router.navigateByUrl(`/exercise/${exerciseId}/view`);
    } else {
      alert('Please login to view exercise details.');
    }
  }
}