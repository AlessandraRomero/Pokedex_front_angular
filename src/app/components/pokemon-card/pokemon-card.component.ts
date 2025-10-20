import { CommonModule, TitleCasePipe } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { PokemonsService } from '../../services/pokemon';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router } from '@angular/router';
import { traduzirTipo } from '../../utils/pokemon-utils';
import { NotificationService } from '../../services/notification.service';
import { MatSnackBarModule } from '@angular/material/snack-bar';



@Component({
  selector: 'app-pokemon-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    TitleCasePipe,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatSnackBarModule
  ],
  templateUrl: './pokemon-card.component.html',
  styleUrls: ['./pokemon-card.component.scss']
})
export class PokemonCardComponent {
  @Input() pokemon: any;
  @Output() favoritoRemovido = new EventEmitter<void>();
  @Output() removidoDaEquipe = new EventEmitter<void>();
  loading = false;

  constructor(private pokemonsService: PokemonsService, private router: Router,   private notify: NotificationService
) { }


  getTipoTraduzido(tipo: string): string {
    return traduzirTipo(tipo);
  }

  getTipoClasse(tipo: string): string {
    const tiposPermitidos = ['grass', 'fire', 'water', 'bug'];
    return tiposPermitidos.includes(tipo) ? tipo : '';
  }

 toggleFavorito(event?: MouseEvent) {
  event?.stopPropagation();
  this.loading = true;

  this.pokemonsService.favoritar(this.pokemon.id).subscribe({
    next: () => {
      this.pokemon.favorito = !this.pokemon.favorito;
      this.loading = false;

      if (this.pokemon.favorito) {
        this.notify.success(`${this.pokemon.nome} foi adicionado aos favoritos ❤️`);
      } else {
        this.notify.info(`${this.pokemon.nome} foi removido dos favoritos.`);
        this.favoritoRemovido.emit();
      }
    },
    error: (err) => {
      this.loading = false;
      this.notify.error(err.error?.detail || 'Erro ao favoritar Pokémon.');
    }
  });
}


  toggleEquipe(event?: MouseEvent) {
  event?.stopPropagation();
  this.loading = true;

  const action = this.pokemon.grupo_batalha
    ? this.pokemonsService.removerDaEquipe(this.pokemon.id)
    : this.pokemonsService.adicionarAEquipe(this.pokemon.id);

  action.subscribe({
    next: () => {
      this.pokemon.grupo_batalha = !this.pokemon.grupo_batalha;
      this.loading = false;

      if (this.pokemon.grupo_batalha) {
        this.notify.success(`${this.pokemon.nome} entrou na equipe! ⚔️`);
      } else {
        this.notify.info(`${this.pokemon.nome} foi removido da equipe.`);
        this.removidoDaEquipe.emit();
      }
    },
    error: (err) => {
      this.loading = false;
      const msg =
        err.error?.detail || 'Erro ao atualizar equipe. Tente novamente.';
      this.notify.error(msg);
    }
  });
}

  abrirDetalhes(pokemon: any) {
    this.router.navigate(['/pokemon', pokemon.id]);
  }
}
