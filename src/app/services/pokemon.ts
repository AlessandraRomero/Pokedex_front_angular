import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PokemonsService {
  private apiUrl = environment.apiUrl + '/pokemons/';

  constructor(private http: HttpClient) {}

  listarPokemons() {
    return this.http.get<any[]>(`${this.apiUrl}/`);
  }

  favoritar(id: number): Observable<any> {
    return this.http.post(`${this.apiUrl}${id}/favoritar/`, {});
  }

  adicionarAEquipe(id: number): Observable<any> {
    return this.http.post(`${this.apiUrl}${id}/adicionar_a_equipe/`, {});
  }

  removerDaEquipe(id: number): Observable<any> {
    return this.http.post(`${this.apiUrl}${id}/remover_da_equipe/`, {});
  }
}