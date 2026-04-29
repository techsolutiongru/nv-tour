import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../../core/components/header/header';
import { Footer } from '../../core/components/footer/footer';

@Component({
  selector: 'app-blog-page',
  standalone: true,
  imports: [CommonModule, Header, Footer],
  templateUrl: './blog.html',
  styleUrls: ['./blog.scss']
})
export class Blog {
  
  protected mainPost = {
    title: 'Paris me ensinou que viajar nunca foi sobre o destino',
    date: '23 de janeiro de 2026',
    readTime: '5 min de leitura',
    content: [
      'Quando criança, eu olhava uma foto da minha mãe grávida em Paris. Um grupo enorme, famílias reunidas, risos, aquela sensação de "todo mundo junto". Anos depois, descobri que quase nada daquilo existe mais: uns morreram, outros se afastaram, meus pais não estão juntos. Aquela cena virou memória, não realidade.',
      'Em 2016, quando finalmente conheci Paris, eu deveria ter chorado de emoção. Mas chorei de saudade. Eu não podia voltar para o Brasil porque a passagem estava cara demais. Eu só queria o meu quarto, meus pais, minha rotina. Nada mais.',
      'E ali eu entendi: uma cidade linda não te abraça quando você precisa. O problema nunca foi Paris. Foi a solidão.',
      'Por isso, hoje, eu repito uma verdade simples: Se você não tem dinheiro para Paris, vá para a Praia Grande. Porque no fim, ninguém lembra do presente caro. As pessoas lembram das viagens simples, das risadas, da companhia.'
    ]
  };

  contatoWhatsapp() {
    window.open('https://wa.me/5511983062501', '_blank');
  }
}