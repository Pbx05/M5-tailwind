# Misión M5 · Pixel Perfect

Landing page BMW M (F80 / F82 / F87).

## Uso de IA

Usé Gemini como guía paso a paso para dividir la landing en 5 commits y resolver dudas sobre Tailwind CSS v4 (`@theme`, tokens y `@keyframes`).

Ejemplos de prompts reales:
- *"La quiero hacer en 5 pasos/commits más o menos, no añadas cosas que no estén en el PDF y ve dándome los pasos poco a poco con explicación para ir entendiendo qué hago."*
- *"Me gustaría hacer una landing de BMW M de la época de los F80/F82, pero no sé cómo organizarlo a nivel visual ni de colores exactos."*

## Autopsia

1. Configuré el modo oscuro de forma manual con `@custom-variant dark (&:where(.dark, .dark *));` alternando la clase `.dark` en `<html>`, en vez de dejar el comportamiento por defecto basado en `prefers-color-scheme`. Descarté el modo automático del sistema porque así el usuario puede cambiar de tema desde la propia navbar y probar ambos contrastes directamente.
2. Encapsulé los estilos repetidos en un componente React `<Boton>` con variantes por props (`primario` / `secundario`) en vez de crear clases con `@apply` en `src/index.css`. Descarté `@apply` para no volver a mantener una hoja de estilo paralela y respetar el enfoque *utility-first*.