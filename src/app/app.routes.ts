import { Routes } from '@angular/router';
import { PokemonsComponent } from './pages/pokemons/pokemons.page';
import { LoginComponent  } from './pages/login/login.page';
import { FavoritosComponent } from './pages/favoritos/favoritos.page';
import { EquipeComponent } from './pages/equipe/equipe.page';
import { PokemonDetalhesComponent } from './pages/pokemon-detalhes/pokemon-detalhes.page';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'pokemons', component: PokemonsComponent },
  { path: 'favoritos', component: FavoritosComponent},
  { path: 'equipe-batalha', component: EquipeComponent},
  { path: 'pokemon/:id', component: PokemonDetalhesComponent },

  { path: '**', redirectTo: 'login' }
];

