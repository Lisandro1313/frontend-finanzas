import { test } from 'node:test'
import assert from 'node:assert/strict'
import { armarDias, formatearDia, formatearMonto, hoy, leerMonto, moverMes, nombreMes } from '../src/formato.js'

test('entiende las formas comunes de escribir un monto', () => {
  assert.equal(leerMonto('1500'), '1500')
  assert.equal(leerMonto('1500,5'), '1500.5')
  assert.equal(leerMonto('1500.50'), '1500.50')
  assert.equal(leerMonto('1.500'), '1500')
  assert.equal(leerMonto(' $ 1.234.567,89 '), '1234567.89')
})

test('rechaza montos que no se entienden', () => {
  for (const texto of ['', '0', '0,00', '-5', 'abc', '1,234', '1,5,0', '1.50,2', '123456789']) {
    assert.equal(leerMonto(texto), null, texto)
  }
})

test('muestra el monto exacto, sin redondear', () => {
  assert.match(formatearMonto('99999999.99'), /99\.999\.999,99$/)
  assert.match(formatearMonto('-0.30'), /^−.*0,30$/)
})

test('usa la fecha local y no la de UTC', () => {
  assert.equal(hoy(new Date(2026, 11, 31, 23, 30)), '2026-12-31')
})

test('pasa de un mes a otro, también entre años', () => {
  assert.equal(moverMes('2026-12', 1), '2027-01')
  assert.equal(moverMes('2026-01', -1), '2025-12')
})

test('nombra meses y días', () => {
  assert.deepEqual(nombreMes('2026-09'), { nombre: 'Septiembre', anio: '2026' })
  assert.equal(formatearDia('2026-12-05'), '05/12')
})

test('arma un elemento por día, con los gastos en negativo', () => {
  const dias = armarDias('2028-02', {
    ventas: [{ fecha: '2028-02-29', total: '10.50' }],
    gastos: [{ fecha: '2028-02-01', total: '3.00' }]
  })
  assert.equal(dias.length, 29)
  assert.equal(dias[28].ventas, 10.5)
  assert.equal(dias[0].gastos, -3)
})
