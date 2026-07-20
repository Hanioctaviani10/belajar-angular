export interface Route_m {
  title: string;
  slug: string;
  permissions?: any;
  submenu: RouteInfo_m[];
  icon: string;
  icon_home?: string;
  iconType: string;
  path?: string;
  only?: any;
  except?: any;
  notif?: boolean;
  show?: () => boolean;
}


export interface RouteInfo_m {
  path: string;
  title: string;
  icon: string;
  icon_home?: string;
  id?: string;
  permissions?: any;
  slug: string;
  iconType: string;
  submenu: RouteInfo_m[];
  only?: any;
  except?: any;
  notif?: boolean;
  show?: () => boolean;
}

