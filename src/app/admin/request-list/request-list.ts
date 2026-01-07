import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Api } from '../../services/api';

@Component({
  selector: 'app-requests',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './request-list.html'
})
export class Requests implements OnInit {
  allTestimonies: any[] = [];

  constructor(private api: Api) {}

  ngOnInit(): void {
    this.getTestimonies();
  }

  getTestimonies() {
    this.api.getAllTestimonyAPI().subscribe({
      next: (res: any) => {
        this.allTestimonies = res;
      },
      error: (err) => console.log(err)
    });
  }

  // Update status function
  updateStatus(id: string, status: string) {
  this.api.updateTestimonyStatusAPI(id, status).subscribe({
    next: (res: any) => {
      // res is the updated document from your { new: true } backend logic
      const index = this.allTestimonies.findIndex(item => item._id === id);
      if (index !== -1) {
        this.allTestimonies[index].status = res.status; // Directly use the response from server
      }
    },
    error: (err) => {
      console.error(err);
      alert("Action failed. Check console for details.");
    }
  });
}
}