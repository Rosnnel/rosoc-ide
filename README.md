# RoSoC IDE · Visualización de señales de simulación

Cuando se transmite un dato de un circuito a otro se puede comprobar si el valor recibido corresponde al que se envió. Sin embargo, si los valores son diferentes, para establecer en qué momento se presentó la diferencia es necesario observar cómo varió cada una de las señales durante la transmisión.

En la simulación de un circuito digital es posible registrar estos cambios y representarlos en función del tiempo. Al presentar las formas de onda sobre un mismo eje se puede determinar, por ejemplo, si el dato ya se encontraba disponible en el instante en que el receptor lo leyó.

En [RoSoC](https://github.com/Rosnnel/RoSoC) el procesador ejecuta las instrucciones del programa y se comunica con los dispositivos externos mediante circuitos denominados periféricos. Para transmitir una palabra por una interfaz serial síncrona (SPI), el procesador escribe el dato en el periférico. A partir de esta escritura se generan los pulsos de reloj que permiten transferir uno a uno los bits de la palabra. La escritura y la transmisión ocupan entonces intervalos de tiempo diferentes.

Para observar este tipo de relaciones en RoSoC IDE se seleccionaron cuatro segmentos de las simulaciones. El [visor](visor.js) representa las muestras almacenadas en [trazas.js](trazas.js), por lo cual se pueden consultar las señales sin conectar la tarjeta de desarrollo.

## Manejo del visor

Se debe descargar el repositorio completo y abrir [index.html](index.html) en el navegador, conservando los dos archivos JavaScript en la misma carpeta. Al seleccionar una práctica se presenta una línea vertical que permite identificar el ciclo correspondiente a los valores mostrados a la izquierda de la gráfica. El cursor se puede desplazar sobre la gráfica o mediante los botones de avance y retroceso.

En una señal modulada por ancho de pulso (PWM) se modifica el tiempo durante el cual la salida permanece en alto dentro de cada periodo. Para medir uno de los intervalos de la señal se pueden ubicar dos transiciones consecutivas. Al seleccionar la opción **Todo** en la captura de PWM se observa que la salida cambia a cero en el ciclo 2036 y retorna a uno en el ciclo 3316. Por lo tanto, permanece en bajo durante 1280 ciclos de reloj. Para determinar el periodo completo de la señal se requerirían dos flancos consecutivos de la misma polaridad. Esta captura únicamente permite medir el intervalo entre los dos flancos disponibles.

En la tabla se indican los ciclos en los que se puede iniciar la observación de cada captura. En SPI se compara el dato transmitido (MOSI) con el reloj (SCK). En la comunicación serial asíncrona (UART) se observa directamente la entrada del receptor. En la ejecución del programa se identifica el instante en que el procesador da por terminada una instrucción, evento conocido como retiro.

| Captura | Señal | Referencia para iniciar la observación |
|---|---|---|
| SPI | SCK | En los ciclos 117, 130 y 143 se observan flancos sucesivos. Se puede comparar el dato de MOSI a cada lado del flanco. |
| PWM | PWM0 | La ventana de 32 ciclos permite ampliar la transición que se seleccionó en la vista completa. |
| UART | RX0 | En el ciclo 2000 se presenta el primer flanco de bajada de la captura. |
| Ensamblador | retire | En el ciclo 12 se observa la activación de la señal de retiro. |

Los valores X y Z identifican respectivamente un estado desconocido y una condición de alta impedancia. La ventana seleccionada modifica el número de ciclos que se presentan en pantalla y conserva las muestras originales.

## Resultados de las prácticas

El [registro de las 19 prácticas](practicas.csv) presenta los ciclos de reloj, las instrucciones retiradas y el espacio ocupado en la memoria de programa. Para las configuraciones `serie` y `paralelo` se registraron 40.649 instrucciones en ambos casos. La primera ejecución requirió 189.768 ciclos y la segunda 161.992. Aunque se retiró la misma cantidad de instrucciones, la segunda ejecución requirió 27.776 ciclos menos. Para expresar esta diferencia en unidades de tiempo, si se utiliza el mismo reloj en las dos configuraciones, se multiplica el número de ciclos de diferencia por el periodo del reloj.

Esta edición del IDE reproduce las capturas almacenadas. Las pruebas del procesador y de los periféricos se pueden ejecutar desde los repositorios de [RoSCore](https://github.com/Rosnnel/RoSCore) y [RoSoC](https://github.com/Rosnnel/RoSoC).

Diseño y desarrollo de Rosnnel Moncada. La [licencia de estudio individual](LICENSE) permite estudiar y modificar el material en privado. La docencia institucional que requiera autorización se ofrece mediante licencia de pago. El uso comercial se acuerda por separado.
