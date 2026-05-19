import { Component, inject, signal } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { RouterLink } from '@angular/router'

import { NotebookService } from './notebook.service'

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],

  template: `
    <div class="container">

      <h1>{{ titulo }}</h1>

      <input [(ngModel)]="novoNotebook" placeholder="Digite um notebook">

      <button (click)="adicionar()">
        Adicionar Notebook
      </button>

      <h3>Lista</h3>

      <ul>
        <li *ngFor="let notebook of service.notebooks()">
          {{ notebook }}
        </li>
      </ul>

      <p>Total adicionados: {{ contador() }}</p>

      <a routerLink="/sobre">
        Ir para Sobre
      </a>

    </div>
  `
})

export class HomeComponent {

  titulo = 'Projeto Angular INDT'

  novoNotebook = ''

  contador = signal(0)

  service = inject(NotebookService)

  adicionar() {

    if(this.novoNotebook !== '') {

      this.service.adicionarNotebook(this.novoNotebook)

      this.contador.update(valor => valor + 1)

      this.novoNotebook = ''
    }
  }
}
