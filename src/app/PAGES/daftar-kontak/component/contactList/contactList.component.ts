import { Component, OnInit } from '@angular/core';
import { ContactCardComponent } from '../contactCard/contactCard.component';
import { Entity_Contact } from '@core/models/entities/contact.entity';
import { HelperService, Popup_m } from '@core/services/helper.service';

@Component({
  selector: 'app-contactList',
  templateUrl: './contactList.component.html',
  styleUrls: ['./contactList.component.css'],
  imports: [ContactCardComponent]
})
export class ContactListComponent implements OnInit {

  contactList = Entity_Contact.state;

  constructor(
    private helper: HelperService
  ) { }

  ngOnInit() {
  }

  onDelete(id?: string) {
    const data: Popup_m = {
      type: 'delete',
      title: 'Hapus Kontak?',
      message: 'Apakah Anda yakin ingin menghapus kontak ini secara permanen?',
      button: 'Ya, Hapus',
    };

    this.helper.confirmationAlert(data).then((res) => {
      if (res) {
        if(!id) return;
        Entity_Contact.remove(id);
      }
    });
  }

}
