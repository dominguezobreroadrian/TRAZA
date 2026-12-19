import { calcularCosteTrayecto } from "./calculadora-costes-trayecto";


describe('calcularCosteTrayecto', () => {
    const vehiculo = {
        consumoMedioPor100Km: 6.5,
        precioCompraEur: 18_000,
        valorResidualEur: 3_000,
        vidaUtilKmEstimados: 180_000,
        seguroAnualEur: 360,
        kilometrosAnualesEstimados: 12_000,
        mantenimientoAnualEur: 600,
    };

    it('calcula y devuelve el desglose de costes', () => {
        expect(
            calcularCosteTrayecto({
                distanciaKm: 100,
                precioUnidadEur: 1.6,
                vehiculo,
            }),
        ).toEqual({
            costeCombustibleEur: 10.4,
            costeDepreciacionEur: 8.33,
            costeDesgasteEur: 5,
            costeSeguroProrrateadoEur: 3,
            costeTotalEur: 26.73,
        });
    });

    it('rechaza una distancia igual a cero', () => {
        expect(() =>
            calcularCosteTrayecto({
                distanciaKm: 0,
                precioUnidadEur: 1.6,
                vehiculo,
            }),
        ).toThrow(RangeError);
    });

    it('rechaza kilómetros anuales iguales a cero', () => {
        expect(() =>
            calcularCosteTrayecto({
                distanciaKm: 100,
                precioUnidadEur: 1.6,
                vehiculo: { ...vehiculo, kilometrosAnualesEstimados: 0 },
            }),
        ).toThrow(RangeError);
    });

    it('rechaza un valor residual superior al precio de compra', () => {
        expect(() =>
            calcularCosteTrayecto({
                distanciaKm: 100,
                precioUnidadEur: 1.6,
                vehiculo: { ...vehiculo, valorResidualEur: 20_000 },
            }),
        ).toThrow(RangeError);
    });
})