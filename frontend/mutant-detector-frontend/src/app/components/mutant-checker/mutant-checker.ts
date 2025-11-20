import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-mutant-checker',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './mutant-checker.html',
  styleUrls: ['./mutant-checker.css'],
})
export class MutantCheckerComponent {

  dnaInput: string = '';
  resultMessage: string = '';
  isLoading: boolean = false;

  constructor(private http: HttpClient) {}

  checkMutant() {
    debugger;
    const dnaArray = this.dnaInput
      .split(',')
      .map(x => x.trim());

    this.isLoading = true;

   this.http.post<any>('http://localhost:3000/api/mutant', { dna: dnaArray })
      .subscribe({
        next: (response) => {
          this.resultMessage = response.isMutant
            ? 'El ADN pertenece a un mutante'
            : 'El ADN NO es mutante';
          this.isLoading = false;
        },
        error: (err) => {
          this.resultMessage = 'Error llamando el backend';
          console.error(err);
          this.isLoading = false;
        }
      });
  }
}
