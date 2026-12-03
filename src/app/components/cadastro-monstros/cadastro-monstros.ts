import { Component, inject, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MonstroService } from '../../services/monstros';
import { Monstro } from '../../models/monstros.model';
import { TipoMonstro } from '../../models/tipo-monstro';
import { Raridade } from '../../models/raridade';
import { HotToastService } from '@ngxpert/hot-toast';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-cadastro-monstros',
  styleUrl: './cadastro-monstros.css',
  templateUrl: './cadastro-monstros.html',
})
export class CadastroMonstros implements OnInit {
  private monstroService = inject(MonstroService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private toast = inject(HotToastService);


  protected readonly tipos = Object.values(TipoMonstro);
  protected readonly raridades = Object.values(Raridade);

  modoEdicao = false;
  monstroId: number | null = null;

  formMonstro = new FormGroup({
    nome: new FormControl('', Validators.required),
    desafio: new FormControl(null as number | null, Validators.required),
    tipo: new FormControl(null as TipoMonstro | null, Validators.required),
    raridade: new FormControl(null as Raridade | null, Validators.required),
  });

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.modoEdicao = true;
      this.monstroId = Number(idParam);

      this.monstroService.buscarPorId(this.monstroId).then((monstro) => {
        if (monstro) {
          this.formMonstro.patchValue({
            nome: monstro.nome,
            desafio: monstro.desafio,
            tipo: monstro.tipo,
            raridade: monstro.raridade,
          });
        } else {
          this.router.navigate(['/']);
        }
      });
    }
  }

  salvar() {
    if (this.formMonstro.invalid) {
      this.formMonstro.markAllAsTouched();
      this.toast.error('Preencha todos os campos corretamente.');
      return;
    }

    const dadosForm = this.formMonstro.getRawValue();

    const raridadeCalculada = this.calcularRaridade(dadosForm.desafio!);

    const monstroParaSalvar: Monstro = {
      nome: dadosForm.nome!,
      desafio: dadosForm.desafio!,
      tipo: dadosForm.tipo!,
      raridade: raridadeCalculada
    };

    if (this.modoEdicao && this.monstroId !== null) {
      this.monstroService.atualizarMonstro(this.monstroId, monstroParaSalvar).then(() => {
        this.toast.success('Monstro atualizado com sucesso!');
        this.router.navigate(['/']);
      });
    } else {
      this.monstroService.adicionarMonstro(monstroParaSalvar).then(() => {
        this.toast.success('Monstro cadastrado com sucesso!');
        this.router.navigate(['/']);
      });
    }
  }

  private calcularRaridade(nd: number): Raridade {
    if (nd >= 1 && nd <= 4) return Raridade.COMUM;
    if (nd >= 5 && nd <= 10) return Raridade.INCOMUM;
    if (nd >= 11 && nd <= 14) return Raridade.RARO;
    if (nd >= 15 && nd <= 20) return Raridade.HEROICO;
    return Raridade.LENDARIO;
  }

  cancelar() {
    this.router.navigate(['/']);
  }
}