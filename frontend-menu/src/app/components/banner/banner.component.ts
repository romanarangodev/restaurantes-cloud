import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { IonicSlides, IonCol, IonRow } from '@ionic/angular/standalone';
import Swiper from 'swiper';

@Component({
  selector: 'app-banner',
  templateUrl: './banner.component.html',
  styleUrls: ['./banner.component.scss'],
  imports: [IonCol, IonRow],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class BannerComponent implements OnInit {
  swiperModules = [IonicSlides];

  bannerImages?: any[] = [
    { id: '1', banner: 'assets/imgs/banners/slide1.jpg', active: true },
    { id: '2', banner: 'assets/imgs/banners/slide2.jpg', active: true },
    { id: '2', banner: 'assets/imgs/banners/slide3.jpg', active: true },
  ];

  constructor() {}

  ngOnInit() {}
}
