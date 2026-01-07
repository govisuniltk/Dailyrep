import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Api } from '../../services/api';
import { jsPDF } from 'jspdf';

@Component({
  selector: 'app-view-exercise',
  imports: [],
  templateUrl: './view-exercise.html',
  styleUrl: './view-exercise.css'
})
export class ViewExercise {

  exerciseId: string = ""
  exercise: any = {}

  constructor(private route: ActivatedRoute, private api: Api) { }

  ngOnInit() {
    this.route.params.subscribe((res: any) => {
      this.exerciseId = res.id
      console.log(this.exerciseId);
      this.getExerciseDetails(this.exerciseId);
    })
  }

  getExerciseDetails(exerciseId: string) {
    this.api.viewExerciseAPI(exerciseId).subscribe((res: any) => {
      this.exercise = res
      console.log(this.exercise);

    })
  }

  downloadExercise() {
    this.api.downloadExerciseAPI(this.exerciseId, this.exercise).subscribe((res: any) => {
      this.generatePDF()
    })
  }

  // generatePDF()
  generatePDF() {
    const pdf = new jsPDF();

    let y = 20; // starting y-position

    pdf.setFontSize(16);
    pdf.setTextColor("Orange");
    pdf.text(this.exercise.name, 10, y);

    // Add small gap
    y += 10;

    pdf.setFontSize(12);
    pdf.setTextColor("Black");

    pdf.text(`Level: ${this.exercise.level}`, 10, y);
    y += 7;

    pdf.text(`Category: ${this.exercise.category}`, 10, y);
    y += 7;

    pdf.text(`Primary Muscles: ${this.exercise.primaryMuscles}`, 10, y);
    y += 7;

    pdf.text(`Secondary Muscles: ${this.exercise.secondaryMuscles}`, 10, y);
    y += 7;

    pdf.text(`Equipment: ${this.exercise.equipment}`, 10, y);
    y += 12; // small gap before instructions

    // Handle instructions
    const instructions = Array.isArray(this.exercise.instructions)
      ? this.exercise.instructions.join("\n")
      : this.exercise.instructions;

    const wrappedText = pdf.splitTextToSize(`Instructions:\n${instructions}`, 180);

    pdf.text(wrappedText, 10, y);


    pdf.output("dataurlnewwindow");
    // Save PDF
    pdf.save("download-exercise.pdf");
  }

  // saveExercise()
  saveExercise() {
    this.api.saveExerciseAPI(this.exerciseId, this.exercise).subscribe({
      next: (res: any) => {
        alert("Exercise saved successfully!")
      },
      error: (reason: any) => {
        alert(reason.error.message)
      }
    })

  }

}
