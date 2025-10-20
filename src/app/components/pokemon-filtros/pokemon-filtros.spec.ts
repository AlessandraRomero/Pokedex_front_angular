import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonFiltrosComponent } from './pokemon-filtros.component';

describe('PokemonFiltros', () => {
  let component: PokemonFiltrosComponent;
  let fixture: ComponentFixture<PokemonFiltrosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonFiltrosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PokemonFiltrosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
