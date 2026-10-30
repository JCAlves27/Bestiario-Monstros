import { TestBed } from '@angular/core/testing';
import { Monstros } from './monstros';

describe('Monstros', () => {
  let service: Monstros;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Monstros);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
