import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-cadastro-monstros',
  styleUrl: './cadastro-monstros.css',
  templateUrl: './cadastro-monstros.html',
})
export class CadastroMonstros {
  formMonstro = new FormGroup({
    nome: new FormControl('', Validators.required),
    desafio: new FormControl('', Validators.required),
    level: new FormControl('', Validators.required),
  });
}
