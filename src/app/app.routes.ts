import { Routes } from '@angular/router'
import { HomeComponent } from './home.component'
import { SobreComponent } from './sobre.component'

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'sobre',
    component: SobreComponent
  }
]
