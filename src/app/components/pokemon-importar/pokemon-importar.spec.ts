import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonImportarComponent } from './pokemon-importar.component';

describe('PokemonImportar', () => {
  let component: PokemonImportarComponent;
  let fixture: ComponentFixture<PokemonImportarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonImportarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PokemonImportarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
