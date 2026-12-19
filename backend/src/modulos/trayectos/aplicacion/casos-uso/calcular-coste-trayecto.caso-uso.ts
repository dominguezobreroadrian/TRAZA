import type { Vehiculo } from '../../../vehiculos/dominio/vehiculo.entity';
import type { Trayecto } from '../../dominio/trayecto.entity';
import {
    calcularCosteTrayecto,
    type DesgloseCosteTrayecto,
} from '../../dominio/calculadora-costes-trayecto';

export interface CalcularCosteTrayectoInput {
    trayecto: Trayecto;
    vehiculo: Vehiculo;
    precioUnidadEur: number;
}

export class CalcularCosteTrayectoCasoUso {
    ejecutar(input: CalcularCosteTrayectoInput): DesgloseCosteTrayecto {
        if (input.trayecto.vehiculoId !== input.vehiculo.id) {
            throw new Error('El trayecto no pertenece al vehículo indicado.');
        }

        return calcularCosteTrayecto({
            distanciaKm: input.trayecto.distanciaKm,
            precioUnidadEur: input.precioUnidadEur,
            vehiculo: input.vehiculo,
        });
    }
}