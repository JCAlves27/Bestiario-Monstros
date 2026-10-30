import { TestBed } from '@angular/core/testing';
import { ConfiguracaoServices } from './configuracao-services';

describe('ConfiguracaoServices', () => {
  let service: ConfiguracaoServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConfiguracaoServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
