import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Quiénes somos: origen de Patitas Suaves Xalapa, su fundadora, misión y visión. */
@Component({
  imports: [NgOptimizedImage, RouterLink],
  selector: 'app-nosotros-page',
  styleUrl: './nosotros-page.scss',
  templateUrl: './nosotros-page.html',
})
export class NosotrosPage {}
