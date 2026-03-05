import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
        title: 'Saninro Hotel | Luxury Transit Hotel in Ragama'
    },
    {
        path: 'stay',
        loadComponent: () => import('./pages/stay/stay.component').then(m => m.StayComponent),
        title: 'Rooms & Suites | Saninro Hotel Ragama'
    },
    {
        path: 'taste',
        loadComponent: () => import('./pages/taste/taste.component').then(m => m.TasteComponent),
        title: 'Cloud 7 Rooftop Restaurant | Saninro Hotel'
    },
    {
        path: 'celebrate',
        loadComponent: () => import('./pages/celebrate/celebrate.component').then(m => m.CelebrateComponent),
        title: 'Weddings & Events | Saninro Hotel Ragama'
    },
    {
        path: 'oasis',
        loadComponent: () => import('./pages/oasis/oasis.component').then(m => m.OasisComponent),
        title: 'Pool & Wellness | Saninro Hotel Ragama'
    },
    {
        path: 'junction',
        loadComponent: () => import('./pages/junction/junction.component').then(m => m.JunctionComponent),
        title: 'Transit Hub | Saninro Hotel Ragama'
    },
    {
        path: 'offers',
        loadComponent: () => import('./pages/offers/offers.component').then(m => m.OffersComponent),
        title: 'Special Offers | Saninro Hotel Ragama'
    },
    {
        path: 'contact',
        loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent),
        title: 'Contact & Directions | Saninro Hotel Ragama'
    },
    {
        path: '404',
        loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent),
        title: 'Page Not Found | Saninro Hotel Ragama'
    },
    {
        path: '**',
        redirectTo: '404',
        pathMatch: 'full'
    }
];