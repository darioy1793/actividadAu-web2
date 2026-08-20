import { TestBed } from '@angular/core/testing';
import { CanMatchFn } from '@angular/router';

import { mach2Guard } from './mach2-guard';

describe('mach2Guard', () => {
  const executeGuard: CanMatchFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => mach2Guard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
