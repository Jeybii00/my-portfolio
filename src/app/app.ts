import { Component, signal } from '@angular/core';
import { Skills } from './skills/skills';
import { CommonModule } from '@angular/common';
import { About } from './about/about';
import { Projects } from './projects/projects';

@Component({
  selector: 'app-root',
  imports: [CommonModule, Skills, About, Projects],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('my-portfolio');
}
