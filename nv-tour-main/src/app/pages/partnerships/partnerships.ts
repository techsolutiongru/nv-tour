import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../../core/components/header/header';
import { Footer } from '../../core/components/footer/footer';

@Component({
  selector: 'app-partnerships-page',
  standalone: true,
  imports: [CommonModule, Header, Footer],
  templateUrl: './partnerships.html',
  styleUrls: ['./partnerships.scss']
})
export class PartnershipsComponent {
  
  protected partnerDetails = [
    {
      title: 'Cidadania e Documentação',
      description: 'A N&V tem parceria exclusiva com uma das maiores intermediadoras em cidadania europeia e documentação, para garantir o sonho da dupla cidadania.',
      benefits: [
        'Processos de cidadania italiana',
        'Documentação europeia completa',
        'Consultoria para vistos específicos',
        'Suporte para passaporte europeu'
      ]
    },
    {
      title: 'Intercâmbio: Estudo',
      description: 'Programas educacionais internacionais para estudantes que buscam experiências transformadoras.',
      benefits: [
        'High School (Ensino Médio no exterior)',
        'Graduação em universidades top',
        'Cursos de idiomas e especialização',
        'Acomodação em host family ou residências'
      ]
    }
  ];

  contatoWhatsapp() {
    window.open('https://wa.me/5511983062501', '_blank');
  }
}