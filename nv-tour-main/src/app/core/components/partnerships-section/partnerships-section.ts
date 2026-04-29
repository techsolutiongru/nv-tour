import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-partnerships-section',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './partnerships-section.html',
  styleUrls: ['./partnerships-section.scss']
})
export class PartnershipsSection {
  
  protected partnerships = [
    {
      title: 'Cidadania e Documentação',
      description: 'A N&V tem parceria exclusiva com uma das maiores intermediadoras em cidadania europeia e documentação, para garantir o sonho da dupla cidadania.'
    },
    {
      title: 'Intercâmbio: Estudo',
      description: 'Programas educacionais internacionais para estudantes que buscam experiências transformadoras. High School, Graduação e Pós com as melhores instituições do mundo.'
    }
  ];

  verDetalhes() {
    console.log('Navegando para detalhes das parcerias...');
  }
}