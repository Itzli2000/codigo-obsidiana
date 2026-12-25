---
title: "Strapi quitó su plan gratis y descubrí que no necesitaba un CMS"
description: "En marzo moví este blog a Strapi. En noviembre lo regresé al repositorio. El fin del plan gratuito de Strapi Cloud fue el detonante; la razón de fondo fue de alcance."
publishDate: "2026-12-13T12:00:00.000Z"
updated: null
tags: ["astro", "strapi", "cms", "markdown"]
author: "Ariel Molina"
readingTime: 5
image: "../../../assets/blog/strapi-back-to-markdown.webp"
draft: false
---

En marzo escribí [cómo moví este sitio de archivos MDX a Strapi](/es/blog/astro-strapi-migration). El argumento era razonable: si cada post es un commit, la fricción de abrir un editor de código termina matando el hábito de escribir. Ese post sigue publicado porque fue una decisión real, tomada con lo que sabía entonces.

Ocho meses después, el contenido volvió al repositorio. Este post cuenta por qué. El adelanto: el detonante fue externo, pero la razón no.

## El detonante

El 21 de julio de 2026, Strapi [anunció que quitaba el plan gratuito de Strapi Cloud](https://strapi.io/blog/we-re-removing-the-free-plan-from-strapi-cloud). Los proyectos gratuitos tenían hasta el 1 de septiembre para pasar a un plan de pago; después, se borraban.

El 30 de agosto, dos días antes de la fecha límite, exporté todo el contenido a Markdown y lo guardé en el repositorio: 14 posts y 4 proyectos, cada uno en español e inglés. Ese commit fue un respaldo, no una decisión. La decisión vino después.

## El contexto que decide

Hay que ser honesto con el tamaño del proyecto. Este sitio es personal y chico. Existe para sumar valor a mi portafolio y publico cuando tengo algo que contar, sin calendario. Mi foco es frontend y estoy en plena transición hacia full stack; operar un backend más solo para el blog no es donde quiero poner mi tiempo.

Con ese contexto, las opciones se ven distintas.

## Las tres salidas que descarté

**Pagar Strapi Cloud.** Para la frecuencia con la que publico, pagar mensualmente por un CMS no tenía sentido. El costo no era el problema por sí mismo; el problema era pagar por algo que uso unas cuantas veces al año.

**Hospedar Strapi yo mismo.** Significa operar un servidor, una base de datos, actualizaciones y respaldos. Todo eso para servir unos cuantos archivos de texto que cambian poco.

**Un CMS que guarda en git.** Lo probé. Existen varias opciones que ponen una interfaz de edición encima de archivos Markdown en el repositorio, y la idea es buena. Pero para este alcance no me aportó suficiente: seguía teniendo los archivos en el repo, ahora con una capa más encima.

## Lo que perdí

Menos de lo que esperaba.

Strapi me daba un editor visual y un rebuild automático cada vez que publicaba. Las dos cosas ayudaban, pero ninguna era el centro de mi flujo. Mi flujo real es decidir de qué quiero hablar, escribir el post y publicarlo. El cuello de botella siempre fue la primera parte, nunca la herramienta.

Tampoco llegó a existir lo que el post de marzo dejaba como «qué sigue»: migrar las imágenes al tipo `media` de Strapi y agregar galerías. Esa es otra señal de dónde estaba mi tiempo de verdad.

## Lo que gané

**Un schema que falla antes de publicar.** El contenido vive en content collections de Astro, con un schema de zod en `src/content.config.ts`:

```ts
const blog = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "./src/content/blog", generateId: idFromPath }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.string(),
    updated: z.string().nullable().default(null),
    tags: z.array(z.string()).default([]),
    author: z.string(),
    readingTime: z.number().nullable().default(null),
    image: z.string(),
    draft: z.boolean().default(false),
  }),
});
```

Si un post trae el frontmatter incompleto o con un tipo equivocado, el build falla con un mensaje que dice qué campo está mal. Con Strapi, el contenido llegaba de una API y el sitio confiaba en una interfaz de TypeScript que nadie verificaba en tiempo de build.

**Una revisión antes de cada commit.** Un hook de husky corre `yarn build` en `pre-commit`. Si algo no compila, no entra al repositorio.

**Un deploy que ya no depende de una API.** Vercel construye el sitio desde el repositorio, sin pedir nada a un servicio externo. En el post de marzo conté cómo tuve que agregar reintentos porque Strapi respondía 503 durante el build. Ese problema ya no existe, porque ya no hay nada a qué pedirle.

**El contenido vive con el código.** Un cambio a un post puede pasar por un pull request y queda versionado y respaldado con git, igual que el resto del sitio.

**Costo cero.** El repositorio está en el plan gratuito de GitHub y el sitio en el plan Hobby de Vercel.

::figure[strapi-before-after]

## Cómo quedó

El cambio a content collections usa el loader `glob` de Astro, que lee los archivos `.md` de `src/content/blog/{es,en}/`. El Markdown se convierte a HTML con `marked`, la misma librería que ya usaba con Strapi. Evalué el render nativo de Astro, pero activa Shiki en todos los bloques de código, y Shiki trae estilos en línea que pisaban los del sitio. Quedarme con `marked` mantuvo el HTML idéntico al que ya estaba publicado.

¿Por qué `.md` y no `.mdx`, que es donde empezó todo? Porque hoy ningún post necesita componentes. Si algún día uno los necesita, el camino está abierto.

## La vuelta completa

Visto desde lejos, el sitio pasó de MDX local a Strapi y de Strapi a Markdown local. Parece regresar al inicio, pero no es lo mismo: ahora hay un schema que valida cada post y un hook que valida cada commit, y antes no había ninguno de los dos.

Lo que me llevo:

- **La herramienta tiene que ir con el tamaño del proyecto.** Un CMS resuelve problemas de equipos editoriales y publicación frecuente. Yo no tenía ninguno de los dos.
- **Que el contenido se pudiera exportar hizo la decisión reversible.** Salir de Strapi tomó un commit de respaldo y una migración. Si el contenido hubiera estado atrapado, esta historia sería otra.
- **Una decisión que cambia no invalida la anterior.** El post de marzo sigue ahí, porque explica una decisión que tenía sentido entonces. Este es el capítulo siguiente.
