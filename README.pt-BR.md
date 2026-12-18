<p align="center"><img src="assets/demo.gif" alt="ARA 2005 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 2005 logo" width="120"></p>

# ARA 2005 — Planejador de Trator Autônomo

**Passadas, cabeceiras e zonas de segurança para tratores sem motorista — planejado faixa a faixa.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara2005/actions/workflows/ci.yml/badge.svg)

## O que faz

A partir de área, largura do implemento, velocidade, cabeceira, sobreposição, consumo e obstáculos, estima passadas, horas de trabalho, combustível, eficiência, área de cabeceira e CO₂.

- Interface única: faixas de passadas no campo (dark premium dashboard, accent `#34d399`)
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interface

![ARA 2005](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript on Node 22+ (native type stripping))

```bash
./bin/ara2005 demo
./bin/ara2005 plan exemplo/entrada.json
./bin/ara2005 grafico assets/grafico.svg
./bin/ara2005 serve   # http://127.0.0.1:20050
make check
```

## Demo determinística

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

## Entrada de exemplo

See [`exemplo/entrada.json`](exemplo/entrada.json) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara2005","porta":20050}` |
| GET | `/api/demo` | resultado da demo determinística |
| POST | `/api/plan` | executa a análise com seu JSON |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com preferência salva em `localStorage`.

## Limites honestos

Um modelo de planejamento, não certificação agronômica ou de segurança. Operação sem motorista exige regulação local, geocerca, supervisão e procedimentos do fabricante.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
