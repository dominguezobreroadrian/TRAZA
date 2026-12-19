import { Vehiculo } from "../../vehiculos/dominio/vehiculo.entity";

type DatosCosteVehiculo = Pick<
    Vehiculo,
    | 'consumoMedioPor100Km'
    | 'precioCompraEur'
    | 'valorResidualEur'
    | 'vidaUtilKmEstimados'
    | 'seguroAnualEur'
    | 'kilometrosAnualesEstimados'
    | 'mantenimientoAnualEur'
>;

export interface CalcularCosteTrayectoInput {
    distanciaKm: number;
    precioUnidadEur: number;
    vehiculo: DatosCosteVehiculo;
}

export interface DesgloseCosteTrayecto {
    costeCombustibleEur: number;
    costeDepreciacionEur: number;
    costeDesgasteEur: number;
    costeSeguroProrrateadoEur: number;
    costeTotalEur: number;
}

function redondearEuros(importe: number): number {
    return Math.round((importe + Number.EPSILON) * 100) / 100;
}

function validarNoNegativo(nombre: string, valor: number): void {
    if (!Number.isFinite(valor) || valor < 0) {
        throw new RangeError(`${nombre} debe ser un número no negativo.`);
    }
}

function validarMayorQueCero(nombre: string, valor: number): void {
    if (!Number.isFinite(valor) || valor <= 0) {
        throw new RangeError(`${nombre} debe ser mayor que cero.`);
    }
}

export function calcularCosteTrayecto(
    input: CalcularCosteTrayectoInput,
): DesgloseCosteTrayecto {
    const { distanciaKm, precioUnidadEur, vehiculo } = input;

    validarMayorQueCero('La distancia', distanciaKm);
    validarNoNegativo('El precio por unidad', precioUnidadEur);
    validarMayorQueCero(
        'El consumo medio',
        vehiculo.consumoMedioPor100Km,
    );
    validarNoNegativo('El precio de compra', vehiculo.precioCompraEur);
    validarNoNegativo('El valor residual', vehiculo.valorResidualEur);
    validarNoNegativo('El seguro anual', vehiculo.seguroAnualEur);
    validarNoNegativo(
        'El mantenimiento anual',
        vehiculo.mantenimientoAnualEur,
    );
    validarMayorQueCero('La vida útil estimada', vehiculo.vidaUtilKmEstimados);
    validarMayorQueCero(
        'Los kilómetros anuales estimados',
        vehiculo.kilometrosAnualesEstimados,
    );

    if (vehiculo.valorResidualEur > vehiculo.precioCompraEur) {
        throw new RangeError(
        'El valor residual no puede superar el precio de compra.',
        );
    }

    const costeCombustibleEur = redondearEuros(
        (distanciaKm * vehiculo.consumoMedioPor100Km * precioUnidadEur) / 100,
    );

    const costeDepreciacionEur = redondearEuros(
        ((vehiculo.precioCompraEur - vehiculo.valorResidualEur) /
        vehiculo.vidaUtilKmEstimados) *
        distanciaKm,
    );

    const costeDesgasteEur = redondearEuros(
        (vehiculo.mantenimientoAnualEur /
        vehiculo.kilometrosAnualesEstimados) *
        distanciaKm,
    );

    const costeSeguroProrrateadoEur = redondearEuros(
        (vehiculo.seguroAnualEur /
        vehiculo.kilometrosAnualesEstimados) *
        distanciaKm,
    );

    const costeTotalEur = redondearEuros(
        costeCombustibleEur +
        costeDepreciacionEur +
        costeDesgasteEur +
        costeSeguroProrrateadoEur,
    );

    return {
        costeCombustibleEur,
        costeDepreciacionEur,
        costeDesgasteEur,
        costeSeguroProrrateadoEur,
        costeTotalEur,
    };
}