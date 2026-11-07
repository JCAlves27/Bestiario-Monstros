import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MonstroService } from '../../services/monstros';
import { Monstro } from '../../models/monstros.model';
import { TipoMonstro } from '../../models/tipo-monstro';
import { Raridade } from '../../models/raridade';


@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-cadastro-monstros',
  styleUrl: './cadastro-monstros.css',
  templateUrl: './cadastro-monstros.html',
})
export class CadastroMonstros {
  private monstroService = inject(MonstroService);
  private router = inject(Router);

  protected readonly tipos = Object.values(TipoMonstro);
  protected readonly raridades = Object.values(Raridade);

  formMonstro = new FormGroup({
    nome: new FormControl('', Validators.required),
    desafio: new FormControl(null as number | null, Validators.required),
    tipo: new FormControl(null as TipoMonstro | null, Validators.required),
    raridade: new FormControl(null as Raridade | null, Validators.required),
  });

  salvar() {
    if (this.formMonstro.invalid) {
      this.formMonstro.markAllAsTouched();
      return;
    }

    const novoMonstro = this.formMonstro.getRawValue() as Monstro;

    this.monstroService.adicionarMonstro(novoMonstro).then(() => {
      this.router.navigate(['/']);
    });
  }
}