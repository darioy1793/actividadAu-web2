import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomePrueba } from './home-prueba';

describe('HomePrueba', () => {
  let component: HomePrueba;
  let fixture: ComponentFixture<HomePrueba>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePrueba]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomePrueba);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
