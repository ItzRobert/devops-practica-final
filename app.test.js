const request = require('supertest');
const { app, obtenerMensaje } = require('./app');

describe('Pruebas de la aplicacion DevOps', () => {

    test('La funcion devuelve el mensaje correcto', () => {
        expect(obtenerMensaje()).toBe(
            'Hola Mundo - Practica Final DevOps'
        );
    });

    test('La ruta principal devuelve codigo 200', async () => {
        const respuesta = await request(app).get('/');
        expect(respuesta.statusCode).toBe(200);
    });

    test('La ruta principal muestra Hola Mundo', async () => {
        const respuesta = await request(app).get('/');
        expect(respuesta.text).toBe(
            'Hola Mundo - Practica Final DevOps'
        );
    });

    test('El servicio se encuentra disponible', async () => {
        const respuesta = await request(app).get('/health');
        expect(respuesta.statusCode).toBe(200);
        expect(respuesta.body).toEqual({ status: 'ok' });
    });

});