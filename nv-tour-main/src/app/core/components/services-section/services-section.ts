import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services-section',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './services-section.html',
  styleUrls: ['./services-section.scss']
})
export class ServicesSection {
  
  protected services = [
    {
      title: 'Intercâmbio Inteligente',
      description: 'Curadoria especializada para High School e Universidades de prestígio global. Sua formação sem fronteiras.',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070',
      buttonText: 'Consultar Agora'
    },
    {
      title: 'Roteiros de Luxo',
      description: 'Viagens sob medida com foco em exclusividade, conforto e acesso a experiências inalcançáveis.',
      image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=2070',
      buttonText: 'Descobrir Roteiros'
    },
    {
      title: 'Global Mobility',
      description: 'Assessoria completa para cidadania europeia, vistos de residência e planejamento de expatriação.',
      image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1974',
      buttonText: 'Saber Mais'
    },
    {
      title: 'Private Events',
      description: 'Planejamento e execução de eventos corporativos e sociais em locações cinematográficas.',
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012',
      buttonText: 'Ver Locais'
    },
    {
      title: 'Entre Elas',
      description: 'Viagens em grupo desenhadas por mulheres para mulheres. Uma comunidade global de viajantes.',
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1932',
      buttonText: 'Juntar-se'
    },
    {
      title: 'Manifesto N&V',
      description: 'A bagagem que realmente importa: nossa filosofia sobre viver o extraordinário em cada detalhe.',
      image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070',
      buttonText: 'Ler Manifesto'
    }
  ];

  saibaMais(servico: string) {
    const mensagem = encodeURIComponent(`Olá! Gostaria de saber mais sobre o serviço: ${servico}`);
    window.open(`https://wa.me/5511983062501?text=${mensagem}`, '_blank');
  }
}