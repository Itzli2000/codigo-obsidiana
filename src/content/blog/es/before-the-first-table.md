---
title: "Antes de la primera tabla"
description: "Antes de escribir código para mi app de salud, exporté una semana de datos reales y la revisé. Encontré entrenos repetidos, promedios engañosos y unidades que no esperaba."
publishDate: "2026-12-30T12:00:00.000Z"
updated: null
tags: ["data-modeling", "postgresql", "backend", "product"]
series: { id: "tonalli", part: 2 }
author: "Ariel Molina"
readingTime: 6
image: "../../../assets/blog/before-the-first-table.webp"
draft: false
---

La primera etapa de Tonalli, mi app personal de salud, terminó sin una sola línea de código. Lo que quedó fue un documento con respuestas.

Tonalli junta datos de tres lugares: Apple Health, Hevy, donde registro mis entrenos, y la app de mi báscula. Antes de decidir cómo guardarlos, había que ver cómo llegaban de verdad.

## Cómo lo hacía antes

Antes de tener la app, este seguimiento ya lo hacía a mano con Claude:

1. Abría la app Salud de mi teléfono y exportaba todo. No deja elegir: exporta el 100 % de los datos, y el archivo es muy pesado.
2. Le subía ese archivo a Claude.
3. Exportaba los pesajes de la app de la báscula y también los subía.
4. Le pedía que descargara mis entrenos de Hevy, que ya tenía conectado con mi clave de su API.

Funcionaba, pero era un tanto tedioso. Por eso construí la app.

Hacerlo a mano tuvo una ventaja: ya conocía mis datos. Lo que faltaba era convertir eso en reglas que un programa pudiera seguir.

## Una semana de datos reales

Exporté siete días de datos de Health y mi historial de Hevy. Claude analizó los archivos y, con los resultados, contestamos una lista de preguntas: en qué unidad llega cada cosa, en qué zona horaria, qué viene repetido y qué viene vacío.

Para sacar los datos del teléfono uso una app que se llama Health Auto Export. Entenderla fue lo más frustrante de esta etapa. Mientras preparaba los primeros archivos, que eran enormes, tenía que quedarse abierta. Si bajaba las notificaciones o me cambiaba de app, se perdía todo el proceso y había que empezar otra vez.

El tamaño tenía una explicación: sin agrupar, siete días eran 628,000 registros. Más o menos uno por segundo.

Para ver cuánto caminé en un día no necesito saber qué pasó en cada segundo. La primera decisión salió de ahí: pedir los datos ya agrupados por día.

## Lo que decían los datos

::figure[tonalli-sources]

### El mismo entreno llega dos veces

Cuando termino una sesión de fuerza, Hevy la guarda y también la escribe en Health. Si la app lee las dos fuentes y suma, entrené el doble.

Tampoco se puede tirar una de las dos copias, porque cada una sabe algo distinto. Hevy tiene los ejercicios, las series y los kilos. Health tiene las calorías y la frecuencia cardiaca.

La regla quedó así: si un entreno de fuerza de Health se cruza en horario con uno de Hevy, son el mismo. En Postgres, esa comparación es una sola expresión:

```sql
tstzrange(hevy.started_at, hevy.ended_at)
  && tstzrange(health.started_at, health.ended_at)
```

El operador `&&` pregunta si dos rangos se enciman.

### El peso «del día» era un promedio

Hay días con dos pesajes, uno en la mañana y otro en la noche. Al agrupar por día, Health Auto Export entrega el promedio de los dos.

Es un número razonable, pero no era el que yo quería. Para comparar un día con otro uso el de la mañana. Así que el peso es la excepción: llega sin agrupar, y la app toma el primer pesaje antes del mediodía.

Esto no habría dado ningún error. La gráfica se vería bien, con números creíbles y equivocados.

### La energía venía en kilojoules

Esta sí me sorprendió. En la app Salud siempre he visto kilocalorías, y el archivo llegó en kilojoules. Es lo que Health Auto Export manda si no le pides otra cosa.

2,092 kJ son 500 kcal. Si guardas el número sin mirar la unidad, parece que ese día quemaste cuatro veces más.

Hoy la app convierte los kilojoules, y si llega una unidad que no conoce, ignora el dato. Prefiero un hueco a un número inventado.

### Una hora con un espacio raro

Algunas fechas venían en formato de 12 horas, y el espacio antes de «am» o «pm» no siempre era un espacio normal. Era otro carácter, `U+202F`, que se ve casi igual en pantalla. Un programa que espera el espacio de siempre no puede leer esa fecha.

### Lo que no necesito, no sale del teléfono

Health guarda muchas más categorías de las que mi app usa, y la exportación las incluía. Configuramos el envío para que solo salga lo que Tonalli usa. Un dato que nunca llega al servidor no hay que protegerlo ahí.

## Lo que la muestra no enseñó

Revisar los datos antes ayudó mucho, pero no lo vio todo.

La muestra de Health la exporté a mano, y a mano puedes mezclar varios tipos de datos. Los envíos automáticos solo aceptan un tipo cada uno. El plan decía dos y terminaron siendo tres.

Con Hevy pasó algo parecido. Revisamos el archivo que se descarga de su web y dejamos la API para después. Cuando llegó el momento, una de sus respuestas traía una envoltura que las demás no tienen. Los tests pasaban, porque usaban una respuesta falsa hecha con nuestra suposición. Falló al guardar la clave real.

Una muestra solo contesta por el camino que recorrió. Si los datos van a llegar de otra forma, hay que probar esa forma.

## Cómo quedó

Hoy los entrenos y los datos de Health llegan solos. El archivo de la báscula todavía lo subo a mano, para las métricas que no pasan por Health. Más adelante buscaré cómo automatizarlo; por ahora es más que suficiente.

De ese proceso a mano me quité dos pasos. Y al ya no mover el archivo completo de Health, también me ahorro datos y tokens.

## Lo que me llevo

Este orden se me está quedando, también en el trabajo. Cuando me piden un desarrollo, ahora empiezo por analizarlo, definirlo y pensar en el producto antes de escribir código.

Si vas a construir algo con datos que ya existen, esto es lo que te diría:

- **Consigue la información real.** La documentación te dice qué debería llegar. Un archivo de verdad te enseña qué llega.
- **Crúzala.** Compara una fuente con otra y revisa si todo hace sentido. Si algo no cuadra, decide cómo se corrige antes de guardarlo.
- **Ten claro qué necesitas.** Tú, o quien va a usar la app. El promedio del peso estaba bien calculado; simplemente no contestaba mi pregunta.

No se trata de aventarse a hacer código nomás porque sí. Siempre van a salir cosas en el camino, y ahí te adaptas, decides e iteras. Pero con una base bien definida es mucho más fácil.

El código de estas reglas está en el repositorio: [`hae-units.ts`](https://github.com/Itzli2000/tonalli-api/blob/main/src/health-data/hae-units.ts) para las unidades, [`hae-date.ts`](https://github.com/Itzli2000/tonalli-api/blob/main/src/health-data/hae-date.ts) para las fechas y [`workouts.repository.ts`](https://github.com/Itzli2000/tonalli-api/blob/main/src/workouts/workouts.repository.ts) para los entrenos repetidos.
