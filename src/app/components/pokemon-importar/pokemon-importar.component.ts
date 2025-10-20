// pokemon-importar.component.ts
import { Component, EventEmitter, Output } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-pokemon-importar',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,

  ],
  templateUrl: './pokemon-importar.component.html',
  styleUrls: ['./pokemon-importar.component.scss']
})
export class PokemonImportarComponent {
  nomePokemon: string = '';
  mensagem: string = '';
  tipoMensagem: 'success' | 'error' | 'info' = 'info';
  loading: boolean = false;
  private timeoutId: any;

  @Output() pokemonImportado = new EventEmitter<void>();

  constructor(private http: HttpClient) { }

  private exibirMensagem(
    texto: string,
    tipo: 'success' | 'error' | 'info' = 'info'
  ) {
    this.mensagem = texto;
    this.tipoMensagem = tipo;

    if (this.loading) return;

    clearTimeout(this.timeoutId);
    this.timeoutId = setTimeout(() => {
      this.mensagem = '';
    }, 3000);
  }

  importarPokemon() {
    const nome = this.nomePokemon.trim().toLowerCase();

    if (!nome) {
      this.exibirMensagem('Digite um nome válido.', 'error');
      return;
    }

    this.loading = true;
    this.exibirMensagem(`Capturando ${this.nomePokemon}...`, 'info');

    this.http.post(`/api/pokemons/importar/${nome}/`, {}).subscribe({
      next: () => {
        this.loading = false;
        this.exibirMensagem(`${this.nomePokemon} capturado!`, 'success');
        this.nomePokemon = '';
        this.pokemonImportado.emit();
      },
      error: (err) => {
        this.loading = false;
        const detalhe = err.error?.detail || 'Erro ao capturar Pokémon.';
        this.exibirMensagem(detalhe, 'error');
      }
    });
  }
}