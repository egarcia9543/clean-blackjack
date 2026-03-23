import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { LabxButton, LabxInput } from 'labx-components/angular';
import { SessionFacade } from '../../facades/create-session.facade';

@Component({
  selector: 'app-create-session',
  imports: [TranslatePipe, ReactiveFormsModule, LabxButton, LabxInput],
  templateUrl: './create-session.html',
  styleUrl: './create-session.scss',
})
export class CreateSession {
  private readonly formBuilder = inject(FormBuilder);
  private readonly facade = inject(SessionFacade);

  public createSessionForm = this.formBuilder.group({
    name: ['', [Validators.required]],
  })

  createSession() {
    console.log('sss')
    if (this.createSessionForm.valid) {
      this.facade.create();
    }
  }
}
