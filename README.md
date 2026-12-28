<p align="center"><img src="assets/readme-banner.svg" alt="PORTALCLIMA — WEATHER DATA · WEB EXPERIENCE" width="100%"></p>

# 🌦️ PortalClima

> Portal web de previsão do tempo com foco em experiência visual, consulta rápida e evolução para um produto climático completo.

[![Status](https://img.shields.io/badge/status-em%20desenvolvimento-orange)](#status)
[![Versão](https://img.shields.io/badge/versão-V1-blue)](#roadmap)
[![Stack](https://img.shields.io/badge/stack-HTML%20%7C%20CSS%20%7C%20JavaScript-yellow)](#tecnologias)
[![Deploy](https://img.shields.io/badge/deploy-GitHub%20Pages-black)](#deploy)

---

## Navegação

- [Sobre o projeto](#sobre-o-projeto)
- [Funcionalidades atuais](#funcionalidades-atuais)
- [Tecnologias](#tecnologias)
- [Arquitetura atual](#arquitetura-atual)
- [Fluxo da aplicação](#fluxo-da-aplicacao)
- [Deploy](#deploy)
- [Roadmap](#roadmap)
- [Fonte dos dados](#fonte-dos-dados)
- [Privacidade](#privacidade)
- [Status](#status)
- [Licenciamento](#licenciamento)

- [Visão visual](#visao-visual)
---

## Visão visual

### Demonstração

A aplicação é preparada para publicação no GitHub Pages. O front-end consulta a Open-Meteo diretamente; não há backend próprio na V1.

### Arquitetura e fluxo

```mermaid
flowchart LR
  U["Usuário"] --> Q{"Entrada"}
  Q -->|Busca por cidade| GEO["Geocodificação"]
  Q -->|Permissão do navegador| LOC["Geolocalização"]
  GEO --> API["Open-Meteo"]
  LOC --> API
  API --> DATA["Dados atuais e previsões"]
  DATA --> UI["Dashboard responsivo"]
  DATA --> SCENE["Cenário visual climático"]
```

---


## Sobre o projeto

O **PortalClima** é uma aplicação web de previsão meteorológica desenvolvida para transformar dados climáticos em uma experiência de consulta simples, responsiva e visualmente orientada.

A V1 foi estruturada como uma aplicação front-end independente, com busca de cidades, geolocalização, condições atuais, previsão horária e previsão estendida.

O projeto também introduz uma camada visual dinâmica baseada nas condições meteorológicas, aproximando a interface de uma experiência de produto e não apenas de um painel estático.

## Funcionalidades atuais

- 🌡️ Condições meteorológicas atuais
- 🤒 Sensação térmica
- 💧 Umidade
- 💨 Velocidade do vento
- 🧭 Pressão atmosférica
- 🌅 Nascer e pôr do sol
- 🌧️ Indicadores de precipitação
- 💦 Ponto de orvalho
- 🕐 Previsão das próximas horas
- 📅 Previsão de 7 dias
- 🔎 Busca por cidade
- 📍 Geolocalização do navegador
- 🌡️ Alternância entre °C e °F
- 🌗 Tema claro e escuro
- 🌤️ Cenário visual adaptável às condições do tempo
- 📱 Layout responsivo

## Tecnologias

- HTML5
- CSS3
- JavaScript Vanilla
- Open-Meteo — dados meteorológicos e geocodificação
- GitHub Actions
- GitHub Pages

A V1 não utiliza backend próprio nem banco de dados.

## Arquitetura atual

```text
portalclima/
├── index.html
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

A arquitetura mantém a aplicação simples na V1, mas já separa apresentação, lógica meteorológica e comportamento da interface.

## Fluxo da aplicação

```text
Usuário
   │
   ├── Busca por cidade
   │       └── Geocodificação
   │
   └── Localização do navegador
           │
           ▼
      Open-Meteo
           │
           ▼
   Dados meteorológicos
           │
           ▼
      PortalClima
           │
     ┌─────┴─────┐
     ▼           ▼
 Dashboard    Cenário visual
```

## Deploy

O projeto foi preparado para publicação no **GitHub Pages**, com automação de deploy por GitHub Actions.

A aplicação pode ser utilizada diretamente pelo navegador, sem instalação de servidor próprio na V1.

## Roadmap

### V1 — Dashboard climático

- [x] Interface principal
- [x] Busca por cidade
- [x] Dados atuais
- [x] Previsão horária
- [x] Previsão de 7 dias
- [x] Geolocalização
- [x] Tema claro/escuro
- [x] Conversão °C/°F
- [x] Cenário visual baseado no clima
- [x] Layout responsivo

### V2 — Experiência de produto

- [ ] Alertas meteorológicos
- [ ] Cidades favoritas
- [ ] Histórico de consultas
- [ ] Radar/mapa meteorológico
- [ ] Gráficos avançados
- [ ] PWA instalável
- [ ] Cache e experiência offline

### V3 — Plataforma

- [ ] Página compartilhável por cidade
- [ ] URLs parametrizadas
- [ ] Componentes reutilizáveis
- [ ] Observabilidade
- [ ] Otimização de performance
- [ ] Experiência mobile avançada

### V4 — Evolução arquitetural

- [ ] API própria quando necessário
- [ ] Persistência de preferências
- [ ] Sistema de alertas personalizado
- [ ] Arquitetura modular ampliada
- [ ] Monitoramento e telemetria

## Fonte dos dados

Os dados meteorológicos da aplicação são fornecidos pela **Open-Meteo**. O projeto utiliza os dados como fonte externa e não representa uma estação meteorológica própria.

As informações devem ser interpretadas como dados de previsão e consulta, sujeitos às limitações e atualizações do provedor utilizado.

## Privacidade

Na V1, a aplicação não exige cadastro de usuário. Quando utilizada, a geolocalização depende da permissão concedida pelo navegador e é utilizada para obter a posição necessária à consulta meteorológica.

Novos recursos que envolvam armazenamento de preferências ou identificação de usuários deverão ser acompanhados de regras específicas de privacidade e segurança.

## Status

🚧 **V1 — Em desenvolvimento contínuo**

A base funcional do produto está implementada. O próximo ciclo de evolução está concentrado em experiência de produto, alertas, favoritos e recursos meteorológicos avançados.

## Licenciamento

As condições definitivas de uso, distribuição e reutilização do projeto devem ser observadas no repositório e em eventual arquivo `LICENSE`.

## Autor

Desenvolvido por **Bruno Silva**.

GitHub: `eubruno-coder`

---

**Projeto:** PortalClima  
**Versão atual:** V1  
**Categoria:** Aplicação web / Dados meteorológicos  
**Status:** Em desenvolvimento contínuo
