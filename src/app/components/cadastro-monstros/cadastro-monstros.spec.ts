import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CadastroMonstros } from './cadastro-monstros';

describe('CadastroMonstros', () => {
  let component: CadastroMonstros;
  let fixture: ComponentFixture<CadastroMonstros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CadastroMonstros],
    }).compileComponents();

    fixture = TestBed.createComponent(CadastroMonstros);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
