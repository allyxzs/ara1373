# ARA 1373 — Explorador de Línguas Originárias

[English](README.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1373 logo">

> Siga os fios entre línguas — com fios fictícios, rotulados com honestidade.

**Dados fictícios de demo — rotulados, nunca apresentados como povos, línguas ou vocabulário reais.** Respeito primeiro: as comunidades originárias decidem o que é compartilhado, como e por quem. Busque sempre permissão, credite narradores/falantes como eles desejarem e honre o acesso restrito.

## O que faz

Explora conexões numa rede descrita por você (nós e ligações), encontrando componentes, centros, nós isolados e caminhos mais curtos. A rede da demo é fictícia e rotulada; não afirma nada sobre famílias linguísticas reais.

## Recursos

- Análise de grafo: componentes conexos, grau/centros, nós isolados, ligação mais forte
- Caminho mais curto (BFS) entre início e destino escolhidos por você
- Cartões de curiosidade derivados só do grafo fornecido — nenhum fato linguístico inventado
- Nós da demo são rótulos fictícios (Exemplo A, B, C…), nunca povos ou vocabulário reais
- Trilingual interface EN (default) / PT / ES with visible selector and saved preference; READMEs in the three languages.
- Local/private by design: `127.0.0.1:13730` only, TypeScript standard library, zero dependencies.

## Demo (saída real, dados fictícios)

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

Interface (dashboard escuro premium, paleta/layout próprios):

![print](assets/print.png)

Gráfico gerado pelo próprio código (comando `grafico`, determinístico byte a byte):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1373 demo                      # offline demo (fictional, labelled)
./bin/ara1373 explore exemplo/rede.json   # main command on the example JSON
./bin/ara1373 grafico assets/grafico.svg
./bin/ara1373 serve                     # http://127.0.0.1:13730
./bin/ara1373 --version                 # ara1373 1.0.0
make check                             # tests + chart diff + demo + example
```

Só local — escuta em `127.0.0.1:13730`, sem rede externa, sem CDN, sem telemetria, zero dependências (só biblioteca padrão de TypeScript).

## API local

- `GET /` — trilingual page (EN default, PT, ES; preference in localStorage)
- `GET /api/health` → `{"ok":true,"agente":"ara1373","porta":13730}`
- `GET /api/demo` — fictional demo result as JSON
- `POST /api/explore` — main command as JSON (same input as `exemplo/rede.json`)

## Testes

```bash
make check
```

Os testes cobrem o núcleo, a API/página local e a regra trilíngue (dicionários EN/PT/ES com chaves idênticas, seletor, preferência salva, READMEs linkados).

## Privacidade

Tudo roda na sua máquina. Nada é enviado para lugar nenhum; a única superfície de rede é a página local em `127.0.0.1:13730`.

## Limites honestos

Limites honestos: organizador local para registros e planos fornecidos por você. Não contém vocabulário, histórias ou fatos linguísticos originários reais, não verifica consentimento por você e não substitui a orientação da comunidade, falantes ou linguistas/arquivistas qualificados. Na dúvida, pergunte à comunidade — e aceite o “não”.

## Licença

MIT — veja [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
