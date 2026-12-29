# RoSoC IDE · Visor de trazas

Explora cuatro capturas de simulación sin instalar el entorno de FPGA. El visor funciona localmente y muestra cómo se relacionan el bus y los periféricos. Las señales se extraen de registros de pruebas anteriores.

## Primer recorrido

1. Descarga la carpeta completa y abre [index.html](index.html) en un navegador. Mantén los dos archivos JavaScript juntos.
2. Selecciona **SPI** y sigue el reloj SCK y el dato MOSI. La línea dorada marca el ciclo seleccionado.
3. En **PWM**, elige **Todo** para localizar los flancos y **32 ciclos** para examinarlos de cerca. En UART observa RX0 y en ensamblador identifica el primer retiro de instrucción.

Los [resultados de 19 prácticas](practicas.csv) resumen los ciclos de simulación, las instrucciones retiradas y los bytes de ROM de la ejecución registrada. El visor reproduce señales guardadas. No necesita conexión con una placa ni contiene el compilador o el RTL de desarrollo.

Rosnnel Moncada · [Licencia de estudio individual](LICENSE). La docencia institucional que requiera autorización tiene licencia de pago y los permisos comerciales se acuerdan aparte.
