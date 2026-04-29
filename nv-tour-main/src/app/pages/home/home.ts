import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from '../../core/components/header/header';
import { Banner } from '../../core/components/banner/banner';
import { FeaturesCarousel } from '../../core/components/features-carousel/features-carousel';
import { ServicesSection } from '../../core/components/services-section/services-section';
import { PartnershipsSection } from '../../core/components/partnerships-section/partnerships-section';
import { Footer } from '../../core/components/footer/footer';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    Header,
    Banner,
    FeaturesCarousel,
    ServicesSection,
    PartnershipsSection,
    Footer
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent { }