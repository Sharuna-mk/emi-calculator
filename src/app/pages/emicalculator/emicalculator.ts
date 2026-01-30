import { Component } from '@angular/core';
import { Footer } from "../../footer/footer";
import { Emiheader } from "../emiheader/emiheader";
import { FormsModule } from "@angular/forms";
import {Chart,registerables} from "chart.js"

Chart.register(...registerables)

@Component({
  selector: 'app-emicalculator',
  imports: [ Footer, Emiheader, FormsModule],
  templateUrl: './emicalculator.html',
  styleUrl: './emicalculator.css',
})
export class Emicalculator {

  loanAmount:number = 2000;
  interestRate:number = 12
  tenure:number = 3

  emi: number = 0;
  totalInterest: number = 0;
  totalPayment: number = 0;

  
  chart!: Chart;
  

 calculate(){
   if(this.loanAmount && this.interestRate && this.tenure){
  


    const p=this.loanAmount
    const annualrate=this.interestRate
    const years=this.tenure
    
    
    const r = annualrate / (12 * 100); 
    const n = years * 12;    

     this.emi =(p * r * Math.pow(1 + r, n)) /(Math.pow(1 + r, n) - 1);

    this.emi=Math.round(this.emi)
  this.totalPayment = this.emi * n;
  this.totalInterest = this.totalPayment - p;

   if (!this.chart) {
      this.chart = new Chart('emiChart', {
        type: 'doughnut',
        data: {
          labels: ['Principal', 'Interest'],
          datasets: [{
            data: [this.loanAmount, this.totalInterest],
            backgroundColor: ['#198754', '#fd7e14'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          cutout: '70%',
          plugins: { legend: { position: 'bottom' } }
        }
      });
    } else {
      this.chart.data.datasets[0].data = [this.loanAmount, this.totalInterest];
      this.chart.update();
    }

  }
  else{
    alert("enter all fields")
  }
 }

}
