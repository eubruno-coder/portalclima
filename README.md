# 🌦️ PortalClima

Portal de previsão do tempo com interface responsiva, busca de cidades, localização do usuário, previsão horária e previsão para 7 dias.

## V1

- Dashboard climático responsivo
- Condições atuais
- Sensação térmica, umidade, vento e pressão
- Nascer e pôr do sol
- Previsão para as próximas horas
- Previsão estendida de 7 dias
- Busca de cidades
- Geolocalização do navegador
- Alternância °C / °F
- Tema claro / escuro
- Deploy automático no GitHub Pages

## Tecnologia

- HTML5
- CSS3
- JavaScript Vanilla
- Open-Meteo para dados meteorológicos e geocodificação
- GitHub Actions
- GitHub Pages

## Estrutura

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

## Roadmap

### V1 — Dashboard
- [x] Interface principal
- [x] Busca por cidade
- [x] Dados atuais
- [x] Previsão horária
- [x] Previsão de 7 dias
- [x] Tema escuro
- [x] Geolocalização

### V2 — Produto
- [ ] Alertas meteorológicos
- [ ] Favoritos
- [ ] Histórico de cidades
- [ ] Radar/mapa meteorológico
- [ ] Gráficos avançados
- [ ] PWA instalável
- [ ] Cache offline

### V3 — Plataforma
- [ ] Página de clima por cidade compartilhável
- [ ] Componentes reutilizáveis
- [ ] Observabilidade
- [ ] Otimização de performance
- [ ] Experiência mobile avançada

## Fonte dos dados

Os dados meteorológicos são obtidos através da API pública do Open-Meteo.

## Licença

Projeto pessoal de Bruno Silva. Consulte o repositório para as condições de uso e distribuição.
