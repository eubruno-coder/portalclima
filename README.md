<p align="center"><img src="assets/readme-banner.svg" alt="PORTALCLIMA — WEATHER DATA · WEB EXPERIENCE" width="100%"></p>

<h1 align="center">🌦️ PortalClima</h1>

<p align="center">
  <strong>O tempo, em perspectiva.</strong><br>
  Uma experiência web para consultar as condições atuais e acompanhar a previsão do tempo com clareza.
</p>

<p align="center">
  <a href="https://eubruno-coder.github.io/portalclima/"><img src="https://img.shields.io/badge/ACESSAR-PORTALCLIMA-087EAE?style=for-the-badge&logo=githubpages&logoColor=white" alt="Acessar PortalClima"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/vers%C3%A3o-2.0-147FBD?style=flat-square" alt="Versão 2.0">
  <img src="https://img.shields.io/badge/status-em%20evolu%C3%A7%C3%A3o-20A477?style=flat-square" alt="Em evolução">
  <img src="https://img.shields.io/badge/HTML5-CSS3-JavaScript-F0B44D?style=flat-square" alt="HTML CSS JavaScript">
  <img src="https://img.shields.io/badge/dados-Open--Meteo-147FBD?style=flat-square" alt="Open-Meteo">
</p>

---

## Visão geral

O **PortalClima** é uma aplicação web de consulta meteorológica que reúne condições atuais, indicadores do tempo e previsões em uma interface responsiva.

Na versão 2.0, o projeto recebeu uma reformulação visual e de experiência: identidade atmosférica, superfícies translúcidas, hierarquia tipográfica mais clara e uma apresentação adaptada a diferentes tamanhos de tela. A proposta é transformar uma consulta rápida em uma experiência agradável e fácil de interpretar.

## Experiência

- **Dashboard meteorológico:** temperatura atual, condição do tempo e principais indicadores em destaque.
- **Busca por cidade:** consulta de localidades por meio da geocodificação.
- **Localização atual:** consulta baseada na localização autorizada pelo navegador.
- **Previsão horária:** acompanhamento das próximas horas.
- **Previsão de 7 dias:** visão resumida para planejamento da semana.
- **Resumo diário:** nascer e pôr do sol, precipitação e ponto de orvalho.
- **Indicadores:** sensação térmica, umidade, vento e pressão atmosférica.
- **Unidades:** alternância entre Celsius e Fahrenheit.
- **Tema:** opção entre aparência clara e escura.
- **Cenário climático:** atmosfera visual que acompanha as condições meteorológicas.
- **Interface responsiva:** organização adaptada para desktop, tablet e celular.

## Identidade visual 2.0

A atualização prioriza uma linguagem visual contemporânea, com referências a produtos digitais de meteorologia:

- Paleta atmosférica com azuis profundos e tons associados ao céu.
- Tipografia **Manrope** e **DM Sans**.
- Cartões com transparência, profundidade e bordas sutis.
- Área de busca integrada ao destaque principal.
- Previsões organizadas em componentes de leitura rápida.
- Ajustes de layout para telas estreitas e interação por toque.
- Respeito à preferência do sistema por movimento reduzido.

## Tecnologias

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estrutura semântica da interface |
| CSS3 | Sistema visual, responsividade e animações |
| JavaScript Vanilla | Interações e atualização dos dados |
| Open-Meteo | Dados meteorológicos e geocodificação |
| GitHub Pages | Hospedagem da aplicação |
| GitHub Actions | Automação de publicação |

O PortalClima funciona como uma aplicação front-end estática. As consultas são realizadas diretamente aos serviços da Open-Meteo, sem backend próprio nesta etapa.

## Arquitetura

```text
portalclima/
├── index.html
├── assets/
│   └── readme-banner.svg
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── weather.js
│   └── charts.js
├── .github/
│   └── workflows/
│       └── deploy.yml
└── README.md
```

A organização separa a estrutura da página, a camada visual e os scripts responsáveis pelo comportamento da aplicação. A atualização 2.0 preservou os módulos JavaScript existentes e concentrou a reformulação da interface em `index.html` e `css/style.css`.

## Fluxo de consulta

```mermaid
flowchart TD
    A[Usuário] --> B{Como consultar?}
    B -->|Nome da cidade| C[Geocodificação]
    B -->|Localização autorizada| D[Geolocalização do navegador]
    C --> E[Open-Meteo]
    D --> E
    E --> F[Dados meteorológicos]
    F --> G[Dashboard PortalClima]
    G --> H[Condições atuais]
    G --> I[Previsão horária]
    G --> J[Previsão de 7 dias]
    G --> K[Cenário visual climático]
```

## Acessar

**Aplicação:** https://eubruno-coder.github.io/portalclima/

**Repositório:** https://github.com/eubruno-coder/portalclima

O deploy é realizado pelo GitHub Pages, com automação configurada no repositório.

## Roadmap

### Versão 2.0 — Experiência renovada

- [x] Reformulação visual do dashboard
- [x] Nova hierarquia tipográfica e identidade atmosférica
- [x] Layout responsivo com atenção especial ao mobile
- [x] Busca e painel reorganizados
- [x] Cartões de condições atuais e indicadores
- [x] Previsão horária e semanal com nova apresentação
- [x] Preservação das funcionalidades existentes
- [ ] Gráfico interativo de temperatura e precipitação
- [ ] Índice UV
- [ ] Qualidade do ar

### Próximas evoluções

- [ ] Cidades favoritas
- [ ] Alertas meteorológicos
- [ ] Histórico de consultas
- [ ] Radar ou mapa meteorológico
- [ ] PWA instalável e experiência offline
- [ ] URLs compartilháveis por cidade
- [ ] Melhorias de cache e desempenho

## Fonte dos dados

Os dados meteorológicos e de geocodificação são fornecidos pela **Open-Meteo**. O PortalClima é uma interface de consulta e visualização; não opera uma estação meteorológica própria.

As previsões estão sujeitas à cobertura, aos modelos, à atualização e às condições de disponibilidade do provedor. Consulte também os termos e a atribuição aplicáveis à fonte: https://open-meteo.com/

## Privacidade

- A aplicação não exige cadastro para as consultas disponíveis.
- A geolocalização só é utilizada quando o usuário autoriza o acesso pelo navegador.
- A posição é utilizada para solicitar os dados meteorológicos correspondentes.
- Não há backend próprio ou banco de dados de usuários nesta versão.

## Status

**Versão 2.0 — interface atualizada e em evolução contínua.**

A base de consulta e previsão foi preservada durante a reformulação. Os próximos ciclos estão direcionados à ampliação dos indicadores meteorológicos e a recursos de personalização.

## Autor

**Bruno Silva**  
GitHub: [@eubruno-coder](https://github.com/eubruno-coder)

---

<p align="center">
  <strong>PortalClima 2.0</strong><br>
  Dados meteorológicos em uma experiência mais clara, útil e envolvente.
</p>
