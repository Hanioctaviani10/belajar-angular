import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Contact_m } from '@core/models/entities/contact.entity';

export type ForceLogoutReason =
  | 'SESSION_TAKEN'
  | 'TOKEN_EXPIRED'
  | 'BANNED';

@Injectable({
  providedIn: 'root'
})
export class ListenerService {

  private dataList: Contact_m[] = [
    {
      id: '1',
      name: 'Hani Octaviani',
      email: 'hani@gmail.com',
      phone: 6281234567890,
      isFavorite: true,
      createdAt: '20/07/2026'
    }
  ];

  private dataSubject = new BehaviorSubject<Contact_m[]>(this.dataList);
  data$ = this.dataSubject.asObservable();

  constructor() { }

}
