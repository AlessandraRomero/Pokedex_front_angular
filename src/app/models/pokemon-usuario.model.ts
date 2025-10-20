export interface PokemonUsuario {
  id: number;
  codigo: string; 
  nome: string;
  imagem: string;
  tipo: string;
  tipo_secundario?: string; 
  favorito: boolean;
  grupo_batalha: boolean;
  geracao?: number;
  altura?: number; 
  peso?: number; 
  base_experiencia?: number;
  especie?: string; 
  descricao?: string; 
  habilidades?: string[]; 
  stats?: { [key: string]: number };
  habitat?: string;
  statsAnimadas?: { key: string; value: number; normalized: number }[];

}
