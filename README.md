# RoSoC IDE · Visor de señales digitales

RoSoC IDE es un visor de señales digitales que permite seguir, ciclo a ciclo, la ejecución de instrucciones y el funcionamiento de los periféricos de [RoSoC](https://github.com/Rosnnel/RoSoC). En esta edición se incluyen cuatro capturas de simulación correspondientes a la ejecución de un programa en ensamblador, la generación de una señal PWM y las comunicaciones SPI y UART.

El [visor](visor.js) presenta sobre un mismo eje de tiempo las señales de cada práctica. Al ubicar el cursor sobre un ciclo de reloj se puede consultar el valor que tenía cada señal en ese instante. Esto permite determinar, por ejemplo, qué dato se encontraba en la línea de transmisión de la interfaz SPI cuando se presentó un flanco del reloj serial.

## Consulta de las señales

Para utilizar el visor se descarga el repositorio y se abre [index.html](index.html) en el navegador. Los archivos `visor.js` y [trazas.js](trazas.js) deben permanecer en la misma carpeta. Las muestras se leen del segundo archivo, por lo que se pueden examinar las capturas sin conectar la tarjeta de desarrollo.

Al seleccionar una práctica se presenta una línea vertical que indica el ciclo de reloj al cual corresponden los valores mostrados a la izquierda. El cursor se desplaza sobre la gráfica o mediante los botones de avance y retroceso. Los siguientes ciclos permiten localizar los primeros eventos de interés en cada captura.

| Captura | Señal | Referencia para iniciar la observación |
|---|---|---|
| SPI | SCK | En los ciclos 117, 130 y 143 se observan flancos sucesivos. Se puede comparar el dato de MOSI a cada lado del flanco. |
| PWM | PWM0 | La ventana de 32 ciclos permite ampliar la transición que se seleccionó en la vista completa. |
| UART | RX0 | En el ciclo 2000 se presenta el primer flanco de bajada de la captura. |
| Ensamblador | retire | En el ciclo 12 se observa la activación de la señal de retiro. |

En la práctica de modulación por ancho de pulso, al seleccionar **Todo** se observa que la salida pasa a cero en el ciclo 2036 y retorna a uno en el ciclo 3316. La diferencia entre ambos instantes indica que la señal permaneció en bajo durante 1280 ciclos de reloj. Para medir el periodo se requeriría observar además el siguiente flanco de bajada o el flanco de subida anterior.

Al reducir la ventana se amplía la representación de un intervalo conservando las muestras originales. Los valores X y Z indican un valor desconocido y una condición de alta impedancia, respectivamente.

## Ejecución de programas en RoSoC

El [registro de las 19 prácticas](practicas.csv) reúne la cantidad de ciclos de reloj, el número de instrucciones retiradas y el espacio ocupado por cada programa en memoria. En las configuraciones `serie` y `paralelo` se retiraron 40.649 instrucciones. La primera ejecución requirió 189.768 ciclos y la segunda 161.992.

Se tienen entonces dos programas con la misma cantidad de instrucciones retiradas y una diferencia de 27.776 ciclos de ejecución. Si ambas configuraciones utilizan la misma frecuencia de reloj, se puede obtener la diferencia de tiempo multiplicando esta cantidad por el periodo del reloj.

Para realizar nuevas simulaciones se pueden consultar los bancos de prueba de [RoSCore](https://github.com/Rosnnel/RoSCore) y [RoSoC](https://github.com/Rosnnel/RoSoC).

Diseño y desarrollo de Rosnnel Moncada. La [licencia de estudio individual](LICENSE) permite estudiar y modificar el material en privado. La docencia institucional que requiera autorización se ofrece mediante licencia de pago. El uso comercial se acuerda por separado.
