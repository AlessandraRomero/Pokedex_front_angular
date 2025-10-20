import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PokemonCardComponent } from '../../components/pokemon-card/pokemon-card.component';
import { PokemonUsuario } from '../../models/pokemon-usuario.model';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [CommonModule, MatToolbarModule, MatProgressSpinnerModule, PokemonCardComponent, HeaderComponent],
  templateUrl: './favoritos.page.html',
  styleUrls: ['./favoritos.page.scss']
})
export class FavoritosComponent implements OnInit {
  favoritos: PokemonUsuario[] = [];
  loading = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.carregarFavoritos();
  }

  removerDaLista(pokemon: PokemonUsuario) {
  this.favoritos = this.favoritos.filter(f => f.id !== pokemon.id);
}


  carregarFavoritos() {
    this.loading = true;
    this.http.get<PokemonUsuario[]>('/api/favoritos/').subscribe({
      next: (data) => {
        this.favoritos = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro ao carregar favoritos:', err);
        this.loading = false;
      }
    });
  }
}
