import { Component, OnInit } from '@angular/core';
import { ContactCardComponent } from "./contact-card/contact-card.component";

@Component({
  selector: 'app-contact-list',
  templateUrl: './contact-list.component.html',
  styleUrls: ['./contact-list.component.css'],
  imports: [ContactCardComponent]
})
export class ContactListComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
