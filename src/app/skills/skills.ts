import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface skill {
  name: string;
  color: string;
  textColor?: string;
}

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  skills: skill[] = [
    { name: 'PHP', color: '#673ab7' },
    { name: 'Cisco Packet Tracer', color: '#e52b35' },
    { name: 'HTML5', color: '#f04425' },
    { name: 'CSS3', color: '#0877bb' },

    { name: 'JAVASCRIPT', color: '#151515' },
    { name: 'TYPESCRIPT', color: '#087bb9' },
    { name: 'ANGULAR', color: '#dd0031' },

    { name: 'Active Directory', color: '#f04435' },
    { name: 'NODE', color: '#278c38' },
    { name: 'Computer Hardware', color: '#111111' },

    { name: 'Networking', color: '#0086b8' },
    { name: 'Windows OS', color: '#32658e' },
    { name: 'Ubuntu Linux', color: '#45a746' },
    { name: 'GIT', color: '#ed4b35' },

    { name: 'SCSS', color: '#df00a4' },
    { name: 'Figma', color: '#f36a3d' },
    { name: 'Photoshop', color: '#673ab7' },

    { name: 'BOOTSTRAP', color: '#dc0035' },
    { name: 'MySQL', color: '#80df29', textColor: '#18300a' },
  ];
}
