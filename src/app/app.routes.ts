import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { CadastroMonstros } from './components/cadastro-monstros/cadastro-monstros';
import { ListaCartas } from './components/lista-cartas/lista-cartas';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'monstros/novo', component: CadastroMonstros },
  { path: 'monstros/:id/editar', component: CadastroMonstros },
  { path: 'cartas', component: ListaCartas },
];