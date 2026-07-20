import { Component, OnInit } from '@angular/core';
import { ButtonComponent } from '@shared/ui/button/button.component';

@Component({
  selector: 'app-contact-card',
  templateUrl: './contact-card.component.html',
  styleUrls: ['./contact-card.component.css'],
  imports: [ButtonComponent]
})
export class ContactCardComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
