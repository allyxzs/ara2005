<p align="center"><img src="assets/demo.gif" alt="ARA 2005 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 2005 logo" width="120"></p>

# ARA 2005 — Planificador de Tractor Autónomo

**Pasadas, cabeceras y zonas de seguridad para tractores sin conductor, planificado franja a franja.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara2005/actions/workflows/ci.yml/badge.svg)

## Qué hace

Desde área, ancho del implemento, velocidad, cabecera, solapamiento, consumo y obstáculos estima pasadas, horas de trabajo, combustible, eficiencia, área de cabecera y CO₂.

- Interfaz única: franjas de pasadas en el campo (dark premium dashboard, accent `#34d399`)
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interfaz

![ARA 2005](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript on Node 22+ (native type stripping))

```bash
./bin/ara2005 demo
./bin/ara2005 plan exemplo/entrada.json
./bin/ara2005 grafico assets/grafico.svg
./bin/ara2005 serve   # http://127.0.0.1:20050
make check
```

## Demo determinista

```text
ARA 2005 — Autonomous Tractor Planner (demo, 2026-12-18)
verdict: efficient
- passes: 113.00
- hours: 12.17 h
- fuel_l: 219.04 L
- efficiency_pct: 91.39 %
- headland_ha: 1.56 ha
- co2_kg: 587.03 kg
warnings: obstacles, long_day
```

## Entrada de ejemplo

See [`exemplo/entrada.json`](exemplo/entrada.json) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara2005","porta":20050}` |
| GET | `/api/demo` | resultado de la demo determinista |
| POST | `/api/plan` | ejecuta el análisis con tu JSON |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Se ejecuta solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con preferencia guardada en `localStorage`.

## Límites honestos

Un modelo de planificación, no una certificación agronómica ni de seguridad. La operación sin conductor exige regulación local, geovalla, supervisión y procedimientos del fabricante.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
