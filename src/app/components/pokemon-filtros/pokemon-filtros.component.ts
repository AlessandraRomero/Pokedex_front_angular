import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-pokemon-filtros',
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatButtonModule
  ],
  templateUrl: './pokemon-filtros.component.html',
  styleUrls: ['./pokemon-filtros.component.scss']
})
export class PokemonFiltrosComponent {
  @Output() filtroMudou = new EventEmitter<{ nome: string; geracao: string }>();

  filtroNome = '';
  filtroGeracao = '';
  geracoes = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  atualizarFiltro() {
    this.filtroMudou.emit({
      nome: this.filtroNome,
      geracao: this.filtroGeracao
    });
  }

  limparFiltros() {
    this.filtroNome = '';
    this.filtroGeracao = '';
    this.atualizarFiltro();
  }
}
