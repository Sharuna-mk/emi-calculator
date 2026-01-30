import { Component } from '@angular/core';
import { Footer } from "../../footer/footer";
import { Header } from "../../header/header";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-landing-page',
  imports: [Footer, Header, RouterLink],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage {

}
