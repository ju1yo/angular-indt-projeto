import { Injectable, signal } from '@angular/core'

@Injectable({
  providedIn: 'root'
})

export class NotebookService {

  notebooks = signal([
    'Dell Gamer',
    'Acer Nitro',
    'MacBook Air'
  ])

  adicionarNotebook(nome: string) {
    this.notebooks.update(lista => [...lista, nome])
  }
}
