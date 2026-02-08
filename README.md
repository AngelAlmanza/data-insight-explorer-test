# Uso de IA para este proyecto (Cursor con el modelo Opus 4.6)
La mayoria de las peticiones a la IA fueron dirigidas al funcionamiento del proyecto, ya que el objetivo era evaluar la interfaz la cual cree en base a los requerimientos enviados en el email y buscando en paginas como dribble para obtener ideas, ademas de observar ejemplos en la documentacion de shadcn para obtener ideas usando sus componentes. El resto fue autocompletado de codigo.

## Generación de datos de prueba
Para generar datos de prueba utilice la función `generateMockData` en el archivo `utils/generateMockData.ts`.
Esta función genera datos de prueba de 90 días atrás, esta función se la pedí a la IA para que me generara los datos de prueba. Aqui no fue necesario modificar el codigo que genero la IA.

## Persistencia de datos
Para persistir los datos le pedi a la IA que me generara una función para persistir los datos en indexedDB.
La función se encuentra en el archivo `utils/indexDbUtils.ts`. En esta parte solo tuve que modificar algunas partes del tipado.

## Calculo de KPIs
Para calcular los KPIs le pedi a la IA que me generara diferenes funciones para calcular los KPIs basandome en los requerimientos enviados en el email. Aqui no fue necesario modificar el codigo que genero la IA.