import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Api } from '../../services/api';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core'; 
import * as Highcharts from 'highcharts';
import { HighchartsChartComponent } from 'highcharts-angular';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    CommonModule, 
    MatDatepickerModule, 
    MatNativeDateModule, 
    HighchartsChartComponent,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  Highcharts: typeof Highcharts = Highcharts;
  updateFlag: boolean = false;
  
  selectedDate: Date = new Date();
  currentTab: string = 'users';
  users: any[] = [];
  
  userCount: number = 0;
  exerciseCount: number = 0;
  downloadCount: number = 0;
  alertCount: number = 0;

  // These must match the strings stored in your MongoDB 'category' field exactly (case-insensitive)
  readonly targetCategories = [
    'strength', 'stretching', 'plyometrics', 
    'strongman', 'powerlifting', 'cardio', 'olympic weightlifting'
  ];

  chartOptions: Highcharts.Options = {
    chart: { 
      type: 'bar', 
      backgroundColor: 'transparent',
      style: { fontFamily: 'Inter, sans-serif' }
    },
    title: { 
      text: 'Download Analysis by Category', 
      align: 'left',
      style: { color: '#94a3b8', fontSize: '14px', fontWeight: 'bold' } 
    },
    xAxis: { 
      categories: this.targetCategories.map(c => c.charAt(0).toUpperCase() + c.slice(1)),
      labels: { style: { color: '#71717a' } },
      lineColor: '#27272a'
    },
    yAxis: { 
      title: { text: 'Total Downloads', style: { color: '#71717a' } },
      labels: { style: { color: '#71717a' } },
      gridLineColor: '#18181b'
    },
    legend: { enabled: false },
    credits: { enabled: false },
    plotOptions: {
      bar: {
        borderRadius: 8,
        colorByPoint: true,
        colors: ['#f97316', '#3b82f6', '#10b981', '#8b5cf6', '#f43f5e', '#06b6d4', '#eab308']
      }
    },
    series: [{
      name: 'Downloads',
      type: 'bar',
      data: []
    }]
  };

  constructor(private router: Router, private api: Api) {}

  ngOnInit() {
    this.loadAllData();
  }

  loadAllData() {
    this.getUserCount();
    this.getExerciseCount();
    this.getDownloadCount();
    this.getAlertCount();
    this.getExerciseAnalysisData();
  }

  getExerciseAnalysisData() {
    forkJoin({
      exercises: this.api.getAllExercisesAPI(),
      downloads: this.api.allDownloadListAPI()
    }).subscribe(({ exercises, downloads }: any) => {
      
      // Initialize counts
      const categoryCounts: { [key: string]: number } = {};
      this.targetCategories.forEach(cat => categoryCounts[cat.toLowerCase().trim()] = 0);

      downloads.forEach((dl: any) => {
        // MATCHING LOGIC: Use 'name' instead of 'title' as per your Mongoose schema
        const matchedExercise = exercises.find((ex: any) => 
          (ex.name?.toLowerCase().trim() === dl.name?.toLowerCase().trim()) ||
          (ex._id === dl.exerciseId) || (ex.id === dl.exerciseId)
        );

        if (matchedExercise) {
          const cat = matchedExercise.category?.toLowerCase().trim() || 'strength';
          if (categoryCounts.hasOwnProperty(cat)) {
            categoryCounts[cat] += (dl.count || 0);
          }
        }
      });

      // Update the chart series data
      this.chartOptions.series = [{
        name: 'Downloads',
        type: 'bar',
        data: this.targetCategories.map(cat => ({
          name: cat.charAt(0).toUpperCase() + cat.slice(1),
          y: categoryCounts[cat]
        }))
      }];
      
      this.updateFlag = true;
    });
  }

  getUserCount() {
    this.api.getAllUsersAPI().subscribe((res: any) => {
      this.users = res;
      this.userCount = res.length;
    });
  }

  getExerciseCount() {
    this.api.getAllExercisesAPI().subscribe((res: any) => this.exerciseCount = res.length);
  }

  getDownloadCount() {
    this.api.allDownloadListAPI().subscribe((res: any) => {
      // Safely calculate total download sum
      this.downloadCount = res.reduce((acc: number, item: any) => acc + (item.count || 0), 0);
    });
  }

  getAlertCount() {
    this.api.getAllTestimonyAPI().subscribe((res: any) => {
      this.alertCount = res.filter((item: any) => item.status === 'Pending').length;
    });
  }

  setTab(tab: string) { this.currentTab = tab; }
  onDateChange(event: any) { this.selectedDate = event; }

  // deleteUser(id: string) {
  //   if (confirm('Are you sure you want to remove this user?')) {
  //     this.api.deleteUserAPI(id).subscribe(() => this.getUserCount());
  //   }
  // }
}