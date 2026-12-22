# Fuentes del CRAVIS 1600

El `index.html` de la carpeta principal se arma con estos archivos. Para cambiar el teléfono o los juegos, edita aquí y vuelve a armar; no edites `index.html` a mano.

## Qué hay

- `base.html`: Soccer League, el juego de fútbol original sobre el que se monta el teléfono.
- `os/`: el teléfono y todo lo demás.
  - `core.js`: la pantalla, las letras y los iconos.
  - `tele1.js` y `tele2.js`: menús, llamadas, mensajes y ajustes.
  - `games.js`: la estantería de juegos, Snake y Rapid Roll.
  - `bote.js`: Rebote.
  - `carrom.js`, `criquet.js`, `dados.js` y `trivia.js`: los cuatro juegos nuevos.
  - `apps.js`: las apps Cravis.
  - `keys.js`: las teclas y el bucle principal.
  - `build.py`: une todo en una sola página.
- `pruebas/`: pruebas automáticas, que juegan con el teléfono sin abrir el navegador.

## Armar

```
npm run armar
```

Es lo mismo que `python fuente/os/build.py index.html`. Hace falta Python 3.

## Probar

```
npm run probar
```

Corre todas las pruebas del teléfono contra `index.html`. Tarda unos minutos.

La prueba del servidor de CravisApp usa una base de datos en memoria:

```
npm install --no-save pg-mem
node fuente/pruebas/api-test.js servidor.js
```
