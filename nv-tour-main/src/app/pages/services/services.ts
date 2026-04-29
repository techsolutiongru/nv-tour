import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../../core/components/header/header';
import { Footer } from '../../core/components/footer/footer';

@Component({
  selector: 'app-services-page',
  standalone: true,
  imports: [CommonModule, Header, Footer],
  templateUrl: './services.html',
  styleUrls: ['./services.scss']
})
export class Services {
  
  protected allServices = [
    {
      title: 'Intercâmbio Inteligente',
      description: 'Consultoria especializada para High School e Universidades de prestígio global. Oferecemos suporte completo desde a escolha da instituição até a acomodação.',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070',
      features: [
        'Curadoria de Instituições de Prestígio',
        'Suporte com Vistos Estudantis',
        'Acompanhamento Pré-embarque',
        'Seguro Viagem e Acomodação'
      ]
    },
    {
      title: 'Roteiros de Luxo',
      description: 'Viagens sob medida com foco em exclusividade e conforto. Acesso a experiências que o dinheiro nem sempre compra, com concierge dedicado.',
      image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=2070',
      features: [
        'Hotéis Boutique e 5 Estrelas',
        'Acesso VIP a Eventos Exclusivos',
        'Concierge Dedicado 24h',
        'Gastronomia Michelin Integrada'
      ]
    },
    {
      title: 'Global Mobility',
      description: 'Assessoria completa para cidadania europeia e vistos de residência. Facilitamos seu processo de expatriação com segurança jurídica e eficiência.',
      image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1974',
      features: [
        'Processos de Cidadania Europeia',
        'Vistos de Residência e Investimento',
        'Planejamento de Mudança Internacional',
        'Traduções Juramentadas e Apostilamento'
      ]
    },
    {
      title: 'Private Events',
      description: 'Planejamento e execução de eventos corporativos e sociais em locais inusitados. Celebrações que marcam época com sofisticação total.',
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012',
      features: [
        'Locações Cinematográficas',
        'Gestão de Eventos Sociais e Corporativos',
        'Curadoria de Fornecedores Premium',
        'Experiências de Branding Imersivo'
      ]
    },
    {
      title: 'Entre Elas',
      description: 'Viagens em grupo desenhadas por mulheres para mulheres. Uma comunidade que explora o mundo com segurança, estilo e conexão profunda.',
      image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1932',
      features: [
        'Grupos Exclusivos Femininos',
        'Destinos Seguros e Inspiradores',
        'Foco em Bem-estar e Autoconhecimento',
        'Networking e Amizades Globais'
      ]
    },
    {
      title: 'Manifesto N&V',
      description: 'A bagagem que realmente importa: nossa filosofia sobre viver o extraordinário e o compromisso com a excelência em cada detalhe.',
      image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070',
      features: [
        'Valores da Marca N&V Tour',
        'Compromisso com a Excelência',
        'Visão de Turismo Consciente',
        'Propósito Transformador'
      ]
    }
  ];

  contatoWhatsapp() {
    window.open('https://wa.me/5511983062501', '_blank');
  }
}