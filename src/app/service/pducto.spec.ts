import { TestBed } from '@angular/core/testing';

import { Pducto } from './pducto';

describe('Pducto', () => {
  let service: Pducto;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Pducto);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
