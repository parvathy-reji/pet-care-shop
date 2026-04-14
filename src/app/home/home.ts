import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Carousel } from '../carousel/carousel';
import { Services } from '../services/services';
import { Accordin } from '../accordin/accordin';
import { Dhome } from '../dhome/dhome';
import { Fcard } from '../fcard/fcard';
import { Shome } from "../shome/shome";
import { Toast } from "../toast/toast";

@Component({
  selector: 'app-home',
  imports: [RouterLink, Carousel, Accordin, Dhome, Fcard, RouterOutlet, Shome, Toast],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
