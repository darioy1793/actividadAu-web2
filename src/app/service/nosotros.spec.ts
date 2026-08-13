import { TestBed } from '@angular/core/testing';

import { Nosotros } from './nosotros';

describe('Nosotros', () => {
  let service: Nosotros;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Nosotros);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
