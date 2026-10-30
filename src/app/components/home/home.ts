import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { ConfiguracaoServices } from '../../services/configuracao-services';

@Component({
selector: 'app-home',
imports: [],
templateUrl: './home.html',
styleUrl: './home.css'
})
export class Home {
itemService = inject(ConfiguracaoServices);
}