import { Component, OnInit } from '@angular/core';
import { ContactCardComponent } from '../contactCard/contactCard.component';
import { Entity_Contact } from '@core/models/entities/contact.entity';

@Component({
  selector: 'app-contactList',
  templateUrl: './contactList.component.html',
  styleUrls: ['./contactList.component.css'],
  imports: [ContactCardComponent]
})
export class ContactListComponent implements OnInit {

  contactList = Entity_Contact.state;

  constructor() { }

  ngOnInit() {
  }

  onDelete(id?: string) {
    if(!id) return;
    Entity_Contact.remove(id);
  }

}
