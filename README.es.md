# ARA 1373 — Explorador de Lenguas Originarias

[English](README.md) · [Português](README.pt-BR.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1373 logo">

> Sigue los hilos entre lenguas — con hilos ficticios, etiquetados con honestidad.

**Datos ficticios de demo — etiquetados, nunca presentados como pueblos, lenguas o vocabulario reales.** Respeto primero: las comunidades originarias deciden qué se comparte, cómo y por quién. Busca siempre permiso, acredita a narradores/hablantes como deseen y honra el acceso restringido.

## Qué hace

Explora conexiones en una red descrita por ti (nodos y enlaces), encontrando componentes, centros, nodos aislados y caminos más cortos. La red de la demo es ficticia y etiquetada; no afirma nada sobre familias lingüísticas reales.

## Funciones

- Análisis de grafo: componentes conexos, grado/centros, nodos aislados, enlace más fuerte
- Camino más corto (BFS) entre inicio y destino elegidos por ti
- Tarjetas de curiosidad derivadas solo del grafo aportado — ningún hecho lingüístico inventado
- Los nodos de la demo son etiquetas ficticias (Ejemplo A, B, C…), nunca pueblos ni vocabulario reales
- Trilingual interface EN (default) / PT / ES with visible selector and saved preference; READMEs in the three languages.
- Local/private by design: `127.0.0.1:13730` only, TypeScript standard library, zero dependencies.

## Demo (salida real, datos ficticios)

```console
$ ./bin/ara1373 demo
ARA 1373 — Indigenous Languages Explorer (fictional demo, 2026-12-17)
- Example Language C (fictional) — 4 links · central (fictional) · id c · hub
- Example Language B (fictional) — 3 links · north (fictional) · id b · hub
- Example Language E (fictional) — 3 links · south (fictional) · id e · hub
- Example Language F (fictional) — 2 links · south (fictional) · id f
- Example Language A (fictional) — 1 links · north (fictional) · id a
- Example Language D (fictional) — 1 links · east (fictional) · id d
- Example Language G (fictional) — 0 links · island (fictional) · id g · isolated
path: a -> b -> c -> f (3 steps)
curiosity: Hub node(s) in YOUR network: Example Language B (fictional), Example Language C (fictional), Example Language E (fictional)
curiosity: Isolated node(s): Example Language G (fictional) — missing links or a genuinely separate component?
curiosity: Strongest link you recorded: Example Language C (fictional) — Example Language D (fictional) (weight 5, contact (fictional)).
7 nodes · 7 links · 2 components · warnings: fictional_data, isolated_node, multiple_components
```

Interfaz (panel oscuro premium, paleta/diseño propios):

![print](assets/print.png)

Gráfico generado por el propio código (comando `grafico`, determinista byte a byte):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1373 demo                      # offline demo (fictional, labelled)
./bin/ara1373 explore exemplo/rede.json   # main command on the example JSON
./bin/ara1373 grafico assets/grafico.svg
./bin/ara1373 serve                     # http://127.0.0.1:13730
./bin/ara1373 --version                 # ara1373 1.0.0
make check                             # tests + chart diff + demo + example
```

Solo local — escucha en `127.0.0.1:13730`, sin red externa, sin CDN, sin telemetría, cero dependencias (solo biblioteca estándar de TypeScript).

## API local

- `GET /` — trilingual page (EN default, PT, ES; preference in localStorage)
- `GET /api/health` → `{"ok":true,"agente":"ara1373","porta":13730}`
- `GET /api/demo` — fictional demo result as JSON
- `POST /api/explore` — main command as JSON (same input as `exemplo/rede.json`)

## Pruebas

```bash
make check
```

Las pruebas cubren el núcleo, la API/página local y la regla trilingüe (diccionarios EN/PT/ES con claves idénticas, selector, preferencia guardada, READMEs enlazados).

## Privacidad

Todo se ejecuta en tu máquina. Nada se envía a ningún sitio; la única superficie de red es la página local en `127.0.0.1:13730`.

## Límites honestos

Límites honestos: organizador local para registros y planes que aportas. No contiene vocabulario, historias ni hechos lingüísticos originarios reales, no verifica el consentimiento por ti y no sustituye la guía de la comunidad, a los hablantes ni a lingüistas/archivistas calificados. Ante la duda, pregunta a la comunidad — y acepta el «no».

## Licencia

MIT — ver [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
