import { Component, OnInit } from '@angular/core';
import { ContactListComponent } from "@shared/widgets/contact-list/contact-list.component";
import { ButtonComponent } from "@shared/ui/button/button.component";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { emailPatternValidator } from '@shared/utils/validator_pattern';
import { InputTextComponent } from "@shared/ui/input-text/input-text.component";

@Component({
  selector: 'app-daftar-kontak',
  templateUrl: './daftar-kontak.component.html',
  styleUrls: ['./daftar-kontak.component.css'],
  imports: [
    ReactiveFormsModule,
    ContactListComponent,
    ButtonComponent,
    InputTextComponent
],
})
export class DaftarKontakComponent implements OnInit {

  showForm = false;
  form!: FormGroup;

  constructor(
    private fb: FormBuilder
  ) { }

  ngOnInit() {
    this.setupForm();
  }

  setupForm() {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, emailPatternValidator()]],
      phone: ['', [Validators.required]],
    });
  }

  toggleForm() {
    this.showForm = !this.showForm;
  }

}
