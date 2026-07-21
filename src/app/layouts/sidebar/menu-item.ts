import { Route_m } from "src/app/core/models/sidebar";
// import { SessionPermissionType } from "src/app/core/services/sessions/sessions.types";
import { Entity_User } from 'src/app/core/models/entities/user.entity';

const user = Entity_User.state;

export const ROUTES_menu: Route_m[] = [

  {
    path: '/u/dashboard',
    title: 'Dashboard',
    permissions: false,
    slug: 'dashboard',
    icon: '',
    icon_home: '',
    iconType: 'image',
    submenu: [],
  },
  {
    path: '/u/daftar-kontak',
    title: 'Daftar Kontak',
    permissions: false,
    slug: 'daftar-kontak',
    icon: '',
    icon_home: '',
    iconType: 'image',
    submenu: [],
  }


  // {
  //   path: '',
  //   title: 'Modul Keuangan',
  //   permissions: false,
  //   slug: '',
  //   icon: '',
  //   iconType: '',
  //   submenu: [],
  // },

  // --------------------------------- END  ---------------------//
];

