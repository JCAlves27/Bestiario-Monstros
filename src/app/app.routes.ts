import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Monstros } from './services/monstros';
export const routes: Routes = [
    { path: '', component: Home },
    { path: 'components/cadastro-monstros.html', component: Monstros }
];