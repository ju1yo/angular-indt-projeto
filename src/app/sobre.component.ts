import { Component } from '@angular/core'
import { RouterLink } from '@angular/router'

@Component({
  selector: 'app-sobre',
  standalone: true,
  imports: [RouterLink],

  template: `
    <div class="container">

      <h2>Sobre o Projeto</h2>

      <p>
        Projeto criado utilizando Angular standalone.
      </p>

      <a routerLink="/">
        Voltar
      </a>

    </div>
  `
})

export class SobreComponent {

}
