import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdministradorCuentas } from './administrador-cuentas';

describe('AdministradorCuentas', () => {
  let component: AdministradorCuentas;
  let fixture: ComponentFixture<AdministradorCuentas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdministradorCuentas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdministradorCuentas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
