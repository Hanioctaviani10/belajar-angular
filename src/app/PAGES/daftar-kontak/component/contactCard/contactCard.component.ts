import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Contact_m, Entity_Contact } from '@core/models/entities/contact.entity';
import { ButtonComponent } from '@shared/ui/button/button.component';

@Component({
  selector: 'app-contactCard',
  templateUrl: './contactCard.component.html',
  styleUrls: ['./contactCard.component.css'],
  imports: [ButtonComponent]
})
export class ContactCardComponent implements OnInit {

  @Input() contact: Contact_m = {
    id: '',
    name: '',
    email: '',
    phone: 0,
    isFavorite: false,
    createdAt: ''
  };
  @Output() onDelete = new EventEmitter<string>();

  constructor() { }

  ngOnInit() {
  }

  toggleFavorite() {
    if (!this.contact) return;
    console.log('this.contact.id', this.contact.id)
    Entity_Contact.update(this.contact.id, { isFavorite: !this.contact.isFavorite })
  }

  deleteData(id?: string) {
    if (!id) return;
    this.onDelete.emit(id);
  }

}
