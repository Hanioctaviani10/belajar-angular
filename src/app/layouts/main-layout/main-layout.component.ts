import { Component, OnInit } from '@angular/core';
import { main_config } from './main.config';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css'],
  imports: [main_config, RouterOutlet]
})
export class MainLayoutComponent implements OnInit {

  constructor() {
  }

  ngOnInit() {
  }

}
