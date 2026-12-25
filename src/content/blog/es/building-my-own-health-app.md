---
title: "Construí mi propia app de salud"
description: "Mis datos vivían en tres apps y siempre me faltaba un detalle. En cinco días construí Tonalli para verlos en un solo lugar, y lo más difícil no fue el código."
publishDate: "2026-12-25T12:00:00.000Z"
updated: null
tags: ["react", "nestjs", "postgresql", "product"]
series: { id: "tonalli", part: 1 }
author: "Ariel Molina"
readingTime: 6
image: "../../../assets/blog/building-my-own-health-app.webp"
draft: false
---

Mis datos de salud vivían en tres apps. Apple Health junta casi todo: los pasos, el sueño, la energía. En Hevy registro mis entrenos. Y la báscula tiene su propia app.

Cuando decidí mejorar mi salud y bajar de peso, quise llevar un seguimiento estricto. Me gusta ir paso a paso: ver qué está funcionando y qué no, hacer ajustes sobre la marcha y llegar con mi nutriólogo con preguntas concretas. Para eso necesito los datos a la mano.

Se podía hacer con las tres apps. Pero era ir saltando de una a otra, y siempre faltaba algo.

Así que construí la mía. Se llama Tonalli, una palabra náhuatl ligada a la fuerza vital y la salud. La primera versión completa tomó cinco días. Este es el primer post de una serie sobre cómo la hice.

## El detalle que faltaba

Apple Health ya centraliza mucha información, y lo hace bien. Lo que yo extrañaba eran los detalles:

- **De mis entrenos:** Health sabe que hice fuerza y cuánto duró. No me enseña los ejercicios, las series ni los kilos. Eso se queda en Hevy.
- **De la báscula:** a Health llegan el peso y la grasa corporal. La masa muscular y otras métricas se quedan en la app de la báscula.
- **De la vista general:** en Health tengo que bajar para encontrar los pasos, y lo que aparece primero va cambiando. Yo quería abrir el celular y ver lo mismo, en el mismo lugar, siempre.

## Lo que hace

::figure[tonalli-tour]

Tonalli tiene cinco pantallas principales, y cada una contesta una pregunta:

- **Inicio:** ¿cómo voy? Peso, grasa, energía, sueño, pasos y entrenos en una sola vista.
- **Cuerpo:** ¿cómo ha cambiado mi composición, semana por semana?
- **Actividad:** ¿cuánto me muevo y cuánto duermo?
- **Entrenos:** ¿qué hice en cada sesión y cómo avanzo en cada ejercicio?
- **Informe:** ¿qué cambió entre un periodo y otro?

Está instalada en mi teléfono y en mi Mac.

¿Cambió lo que hago todos los días? La verdad, no. Lo que cambió es que ahora veo lo que necesito en cuanto abro la app, sin buscarlo.

## Cómo está armada

::figure[tonalli-system-map]

Son dos piezas. La web está hecha en React y vive en Vercel. La API está hecha en NestJS, guarda todo en Postgres y vive en Railway.

La web solo dibuja. Los promedios, los cambios y las comparaciones se calculan en la API, para que cada regla exista en un solo lugar.

Lo interesante es que cada fuente llega de una forma distinta:

- **Apple Health manda.** Apple no tiene un servidor al que yo pueda pedirle estos datos, así que el teléfono los envía con una app que se llama Health Auto Export.
- **A Hevy le preguntamos.** Hevy sí tiene una API. Cada hora, la mía le pregunta qué cambió.
- **La báscula se sube a mano.** Exporto un archivo de su app y lo subo a Tonalli, más o menos una vez al mes.

## Quitarme el chip de desarrollador

Tonalli la construí con Claude. Él escribió casi todo el código. A mí me tocó definir qué tenía que hacer la app, qué reglas seguía y cuándo algo estaba listo.

El plan original era de cinco a siete meses, a una sesión por semana. Era un proyecto para aprender y tenía muy poco tiempo, así que decidí construir la app con Claude. La primera versión completa salió en cinco días, del 18 al 22 de diciembre de 2026.

Con el código avanzando a esa velocidad, lo que marcaba el ritmo eran las decisiones. Fue lo que más me costó, y también lo que más me enorgullece del proyecto.

Mi reflejo de desarrollador es empezar por el stack: qué librería, qué patrón, cómo debería funcionar por dentro. Aquí tuve que empezar por otro lado: qué necesita ver alguien que abre esta app en la mañana, y qué la hace útil de verdad.

De ahí salieron reglas que parecen obvias hasta que hay que escribirlas:

- **Un día sin datos no es un cero.** Si no me puse el reloj, ese día no baja el promedio de pasos.
- **Hoy no cuenta en los promedios.** El día no ha terminado, y a las 9 de la mañana siempre parecería un mal día.
- **Si una fuente deja de llegar, la app lo dice.** Un número viejo que parece nuevo es peor que no tener número.

Ninguna depende de React ni de NestJS. Son decisiones de producto, y si están mal, la app está mal aunque el código funcione.

## Lo que entiendo y lo que todavía no

Vengo del frontend, y Tonalli también fue una excusa para entender backend e infraestructura con algo que uso todos los días.

Hoy entiendo las bases: cómo funciona un cron, cómo se conecta una API con su base de datos, cómo se hace un respaldo. El backend se me hizo más natural, porque al final es JavaScript y ahí me muevo bien.

La infraestructura es otra historia. Hay muchas cosas que entiendo muy por encima y en las que me falta profundizar. No usé AWS, por ejemplo, porque la app no lo necesitaba.

## Lo que Tonalli no es

- **No es un producto.** Tiene un solo usuario, que soy yo, y no hay registro.
- **No funciona sin conexión.** Se instala como app, pero necesita internet.
- **No da consejos médicos.** Junta los datos y me avisa cuando algo se sale de lo que definí. Las decisiones las tomo con quien sabe.

## Lo que viene en la serie

Cada parte tuvo su propia historia, y voy a contarlas por separado. Del lado del backend: revisar los datos reales antes de crear la primera tabla, sincronizar con Hevy sin volver a pedirlo todo, y guardar la información para poder corregir una regla sin perder nada.

Del lado del frontend: una línea que nadie aprobó y llegó a producción, por qué los colores de mi marca no servían para mis gráficas, y una animación de 220 ms que se tragaba los toques.

El código es público: [`tonalli-api`](https://github.com/Itzli2000/tonalli-api) y [`tonalli-web`](https://github.com/Itzli2000/tonalli-web). Mis datos, por supuesto, no.

Empecé porque quería ver mis datos en un solo lugar, y ya los veo. Lo que no esperaba es que escribir el código fuera la parte fácil. Lo difícil fue definir qué tenía que hacer.
