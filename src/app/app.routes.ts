import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { Services } from './services/services';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { CardComponent } from './card/card';
import { Scard } from './scard/scard';
import { Booking } from './booking/booking';
import { Payment } from './payment/payment';
import { Adoption } from './adoption/adoption';
import { Toast } from './toast/toast';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'products', component: Products },
  { path: 'services', component: Services },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'products/:id', component: CardComponent },
  { path: 'scard/:id', component: Scard },
{path: 'booking',component:Booking},
{path: 'payment',component:Payment},
{path: 'adoption',component:Adoption},
{path: 'toast',component:Toast},
  { path: 'home', component: Home }
];
