import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { PokemonUsuario } from '../../models/pokemon-usuario.model';
import { HeaderComponent } from '../../components/header/header.component';
import { traduzirTipo } from '../../utils/pokemon-utils';


@Component({
  selector: 'app-pokemon-detalhes',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    HeaderComponent
  ],
  templateUrl: './pokemon-detalhes.page.html',
  styleUrls: ['./pokemon-detalhes.page.scss']
})
export class PokemonDetalhesComponent implements OnInit {
  pokemon!: PokemonUsuario;
  loading = false;

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) this.carregarDetalhes(+id);
  }

  getTipoTraduzido(tipo: string): string {
  return traduzirTipo(tipo);
}

  carregarDetalhes(id: number) {
    this.loading = true;
    this.http.get<PokemonUsuario>(`/api/pokemons/${id}/`).subscribe({
      next: (res) => {
        this.pokemon = res;
        console.log('[DETALHE]', this.pokemon); 
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }

  getStatsList() {
  if (!this.pokemon?.stats) return [];
  return Object.entries(this.pokemon.stats).map(([key, value]) => ({
    key,
    value
  }));
}


}
