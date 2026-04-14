import { Component } from '@angular/core';
import { Services } from "../services/services";
import { Contact } from '../contact/contact';

@Component({
  selector: 'app-about',
  imports: [Services,Contact],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {}
