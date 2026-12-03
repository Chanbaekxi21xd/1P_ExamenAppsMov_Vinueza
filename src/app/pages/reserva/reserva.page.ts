import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-reserva',          // (app-header en el header)
  templateUrl: './reserva.page.html',
  styleUrls: ['./reserva.page.scss'],
  standalone: false,
})
export class ReservaPage implements OnInit {

  reserva = {
    nombre: '',
    fechaIngreso: '',
    noches: null as number | null,
    habitacion: ''
  };

  constructor() { }

  ngOnInit() {
  }

  // Fecha actual en formato YYYY-MM-DD (hora local)
  get hoy(): string {
    const d = new Date();
    const mes = String(d.getMonth() + 1).padStart(2, '0');
    const dia = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mes}-${dia}`;
  }

  // La fecha de ingreso no puede ser menor a la fecha actual
  get fechaValida(): boolean {
    return !!this.reserva.fechaIngreso && this.reserva.fechaIngreso >= this.hoy;
  }

  // El número de noches debe ser mayor a 0
  get nochesValidas(): boolean {
    return Number(this.reserva.noches) > 0;
  }

  onSubmit(formulario: NgForm) {
    if (formulario.invalid || !this.fechaValida || !this.nochesValidas) {
      return;
    }

    console.log('Reserva registrada');
    console.log('Nombre del cliente:', this.reserva.nombre);
    console.log('Fecha de ingreso:', this.reserva.fechaIngreso);
    console.log('Numero de noches:', this.reserva.noches);
    console.log('Numero de habitacion:', this.reserva.habitacion);
    console.log(this.reserva);
  }

}
