import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Persona } from '../model/persona.model';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  //define las variables para el formulario
  formData = {
    name: '',
    email: ''
  };

  //función para manejar el envío del formulario
  //valida el formulario, crea un objeto persona y lo muestra en consola
  //si el formulario es inválido, marca todos los campos como tocados para mostrar los errores de validación
  //después de enviar, resetea el formulario a su estado inicial
  //la función generateUniqueId utiliza la API crypto para generar un UUID único para cada persona creada
  //obtiene el valor de los campos del formulario a través de form.value y los asigna a un nuevo objeto persona
  onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    const persona: Persona = {
      id: this.generateUniqueId(),
      name: form.value.name,
      email: form.value.email
    };

    console.log('Persona enviada', persona);
    form.resetForm({ name: '', email: '' });
  }

  generateUniqueId(): string {
    return crypto.randomUUID();
  }
}
