import { Component, inject } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.scss'],
})
export class FormularioComponent {
  private fb = inject(FormBuilder);

  movieForm = this.fb.group({
    name: ['', Validators.required],
    duration: [''],
    director: this.fb.group({
      firstName: [''],
      lastName: [''],
    }),
    actors: this.fb.array<FormGroup<any>>([]),
  });

  addActor() {
    const actorGroup = this.fb.group({
      fullName: [''],
      age: [''],
      role: [''],
    });

    this.actors.push(actorGroup);
  }

  get actors() {
    return this.movieForm.controls.actors as FormArray;
  }

  submit() {
    if(this.movieForm.valid){
      console.log(this.movieForm.value);
    }else{
      console.log("Formulario invalido")
    }
  }
}
