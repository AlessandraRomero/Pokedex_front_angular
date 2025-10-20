import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { PokemonUsuario } from '../../models/pokemon-usuario.model';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PokemonCardComponent } from '../../components/pokemon-card/pokemon-card.component';
import { HeaderComponent } from '../../components/header/header.component';
import { MatIconModule } from '@angular/material/icon';
import { PokemonsService } from '../../services/pokemon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { traduzirTipo } from '../../utils/pokemon-utils';


@Component({
  selector: 'app-equipe',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatProgressSpinnerModule,
    PokemonCardComponent,
    HeaderComponent,
    MatIconModule,
    MatTooltipModule,
  ],
  templateUrl: './equipe.page.html',
  styleUrls: ['./equipe.page.scss'],
})
export class EquipeComponent implements OnInit {
  pokemons: PokemonUsuario[] = [];
  loading = false;

  constructor(private http: HttpClient, private pokemonsService: PokemonsService) {}

  ngOnInit() {
    this.carregarEquipe();
  }
  
    getTipoTraduzido(tipo: string): string {
      return traduzirTipo(tipo);
    }
  
  
  removerDaEquipe(pokemon: PokemonUsuario) {
    this.pokemonsService.removerDaEquipe(pokemon.id).subscribe({
      next: () => {
        this.pokemons = this.pokemons.filter((p) => p.id !== pokemon.id);
      },
      error: (err) => {
        console.error('Erro ao remover Pokémon da equipe:', err);
      },
    });
  }

  carregarEquipe() {
    this.loading = true;
    this.http.get<PokemonUsuario[]>('/api/pokemons/?grupo_batalha=true').subscribe({
      next: (data) => {
        this.pokemons = data;
        this.loading = false;

        setTimeout(() => {
          this.pokemons.forEach((p, i) => {
            setTimeout(() => this.animateStats(p), i * 200); 
          });
        }, 300);
      },
      error: () => (this.loading = false),
    });
  }

  getStatsList(pokemon: PokemonUsuario): { key: string; value: number; normalized: number }[] {
    if (!pokemon?.stats) return [];
    const stats = Object.entries(pokemon.stats).map(([key, value]) => ({
      key,
      value: Number(value) || 0,
      normalized: 0,
    }));
    return stats;
  }

  animateStats(pokemon: PokemonUsuario) {
    const stats = this.getStatsList(pokemon);
    let progress = 0;

    const interval = setInterval(() => {
      progress += 5;
      stats.forEach((s) => {
        const target = (s.value / 255) * 100;
        s.normalized = Math.min(progress, target);
      });
      pokemon.statsAnimadas = stats;

      if (progress >= 100) clearInterval(interval);
    }, 30);
  }

    getTipoStyle(tipo: string): any {
    const cores: any = {
      fire: { background: '#ff7043', color: '#fff' },
      water: { background: '#42a5f5', color: '#fff' },
      grass: { background: '#66bb6a', color: '#fff' },
      electric: { background: '#ffee58', color: '#333' },
      psychic: { background: '#ba68c8', color: '#fff' },
      ice: { background: '#4fc3f7', color: '#fff' },
      ground: { background: '#d2b48c', color: '#333' },
      rock: { background: '#a1887f', color: '#fff' },
      dark: { background: '#424242', color: '#fff' },
      ghost: { background: '#7e57c2', color: '#fff' },
      steel: { background: '#b0bec5', color: '#333' },
      fairy: { background: '#f48fb1', color: '#fff' },
      poison: { background: '#ab47bc', color: '#fff' },
      bug: { background: '#8bc34a', color: '#333' },
      fighting: { background: '#e57373', color: '#fff' },
      dragon: { background: '#7b68ee', color: '#fff' },
      normal: { background: '#bdbdbd', color: '#333' },
    };
    return cores[tipo] || { background: '#777', color: '#fff' };
  }
} 

