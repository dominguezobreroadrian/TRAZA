export type TipoCombustible =
    | 'gasolina'
    | 'diesel'
    | 'hibrido'
    | 'electrico'
    | 'otro';

export type UnidadConsumo = 'L' | 'kWh';

export interface Vehiculo {
    id: string;
    usuarioId: string;
    marca: string;
    modelo: string;
    matricula?: string;
    anio: number;
    kilometrosActuales: number;
    tipoCombustible: TipoCombustible;
    consumoMedioPor100Km: number;
    unidadConsumo: UnidadConsumo;
    precioCompraEur: number;
    valorResidualEur: number;
    vidaUtilKmEstimados: number;
    seguroAnualEur: number;
    kilometrosAnualesEstimados: number;
    mantenimientoAnualEur: number;
}