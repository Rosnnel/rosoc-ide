# RoSoC IDE · Visualización de señales de simulación

Al ejecutar un programa que utiliza un periférico, el tiempo empleado por el procesador para escribir un dato en el registro de control puede ser considerablemente menor que el requerido por el dispositivo para finalizar la operación. Este comportamiento se puede observar, por ejemplo, en una comunicación SPI, en la cual la escritura de una palabra da lugar a una secuencia de pulsos de reloj y al desplazamiento de cada uno de los bits que la conforman.

Para relacionar estos dos procesos se seleccionaron cuatro segmentos de las simulaciones realizadas con RoSoC. El visor permite recorrer las muestras y consultar el valor de las señales en un mismo ciclo de reloj. Las capturas se encuentran en [trazas.js](trazas.js) y el [visor](visor.js) las representa sin requerir una conexión con la tarjeta de desarrollo.

## Manejo del visor

Se debe descargar el repositorio completo y abrir [index.html](index.html) en el navegador, conservando los dos archivos JavaScript en la misma carpeta. Al seleccionar una práctica se presenta una línea vertical que permite identificar el ciclo correspondiente a los valores mostrados a la izquierda de la gráfica. El cursor se puede desplazar sobre la gráfica o mediante los botones de avance y retroceso.

En la captura de PWM, al seleccionar la opción **Todo**, se observa que la salida cambia a cero en el ciclo 2036 y retorna a uno en el ciclo 3316. Por lo tanto, permanece en bajo durante 1280 ciclos de reloj. Para determinar el periodo completo de la señal se requerirían dos flancos consecutivos de la misma polaridad. Esta captura únicamente permite medir el intervalo entre los dos flancos disponibles.

| Captura | Señal | Referencia para iniciar la observación |
|---|---|---|
| SPI | SCK | En los ciclos 117, 130 y 143 se observan flancos sucesivos. Se puede comparar el dato de MOSI a cada lado del flanco. |
| PWM | PWM0 | La ventana de 32 ciclos permite ampliar la transición que se seleccionó en la vista completa. |
| UART | RX0 | En el ciclo 2000 se presenta el primer flanco de bajada de la captura. |
| Ensamblador | retire | En el ciclo 12 se observa la activación de la señal de retiro. |

Los valores X y Z identifican respectivamente un estado desconocido y una condición de alta impedancia. La ventana seleccionada modifica el número de ciclos que se presentan en pantalla y conserva las muestras originales.

## Resultados de las prácticas

El [registro de las 19 prácticas](practicas.csv) presenta los ciclos de reloj, las instrucciones retiradas y el espacio ocupado en la memoria de programa. Para las configuraciones `serie` y `paralelo` se registraron 40.649 instrucciones en ambos casos. La primera ejecución requirió 189.768 ciclos y la segunda 161.992. Esto permite observar que el número de instrucciones por sí solo es insuficiente para determinar el tiempo de ejecución.

Esta edición del IDE reproduce las capturas almacenadas. Las pruebas del procesador y de los periféricos se pueden ejecutar desde los repositorios de [RoSCore](https://github.com/Rosnnel/RoSCore) y [RoSoC](https://github.com/Rosnnel/RoSoC).

Diseño y desarrollo de Rosnnel Moncada. La [licencia de estudio individual](LICENSE) permite estudiar y modificar el material en privado. La docencia institucional que requiera autorización se ofrece mediante licencia de pago. El uso comercial se acuerda por separado.
