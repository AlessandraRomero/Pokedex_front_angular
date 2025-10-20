import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { PokemonCardComponent } from '../../components/pokemon-card/pokemon-card.component';
import { PokemonImportarComponent } from '../../components/pokemon-importar/pokemon-importar.component';
import { PokemonUsuario } from '../../models/pokemon-usuario.model';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { PokemonFiltrosComponent } from '../../components/pokemon-filtros/pokemon-filtros.component';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-pokemons',
  standalone: true,
  imports: [
    CommonModule,
    PokemonCardComponent,
    PokemonImportarComponent,
    PokemonFiltrosComponent,
    MatToolbarModule,
    MatProgressSpinnerModule,
    MatIconModule,
    HeaderComponent
  ],
  templateUrl: './pokemons.page.html',
  styleUrls: ['./pokemons.page.scss']
})
export class PokemonsComponent implements OnInit {
  pokemons: PokemonUsuario[] = [];
  pokemonsFiltrados: PokemonUsuario[] = [];
  loading = false;

  constructor(private http: HttpClient) {}

  carregarPokemons() {
    this.loading = true;

    // simula um leve delay visual (opcional)
    setTimeout(() => {
      this.http.get<PokemonUsuario[]>('/api/pokemons/').subscribe({
        next: (pokemons) => {
          console.log('Pokémons recebidos:', pokemons);

          this.pokemons = pokemons;
          this.pokemonsFiltrados = [...pokemons];

          // ✅ Libera a tela
          this.loading = false;
        },
        error: (err) => {
          console.error('Erro ao carregar Pokémons:', err);
          this.loading = false;
        }
      });
    }, 400);
  }

  filtrarPokemons(filtro: { nome: string; geracao: string }) {
    const nomeFiltro = filtro.nome.toLowerCase();
    const geracaoFiltro = filtro.geracao;

    this.pokemonsFiltrados = this.pokemons.filter(p => {
      const nomeOk = p.nome.toLowerCase().includes(nomeFiltro);
      const geracaoOk = geracaoFiltro ? p.geracao == +geracaoFiltro : true;
      return nomeOk && geracaoOk;
    });
  }

  ngOnInit() {
    this.carregarPokemons();
  }
}
