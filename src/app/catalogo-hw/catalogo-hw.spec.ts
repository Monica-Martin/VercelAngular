import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CatalogoHW } from './catalogo-hw';

describe('CatalogoHW', () => {
  let component: CatalogoHW;
  let fixture: ComponentFixture<CatalogoHW>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CatalogoHW]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CatalogoHW);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
