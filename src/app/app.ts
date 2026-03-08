import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './Header/Header';
import { User } from './user/user';
import { ColorBox } from './color-box/color-box';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ColorBox],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  isColor=true
}
