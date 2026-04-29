import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-features-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features-carousel.html',
  styleUrls: ['./features-carousel.scss']
})
export class FeaturesCarousel {
  
  protected features = [
    { text: 'Melhor preço garantido' },
    { text: 'Garantia de Satisfação' },
    { text: 'Suporte 24h' },
    { text: 'Experiência Autêntica' },
    { text: 'Reserva Segura' },
    { text: 'Roteiros Exclusivos' },
    { text: 'Atendimento VIP' },
    { text: 'Consultoria Personalizada' }
  ];
}