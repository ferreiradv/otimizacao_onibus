# Bus Schedule Tracker

Aplicação web desenvolvida para facilitar a consulta e comparação dos próximos horários de ônibus disponíveis. O sistema considera automaticamente o dia da semana e a hora atual para identificar as próximas partidas de cada linha cadastrada, apresentando os resultados em ordem cronológica.

## Funcionalidades

- [ ] Identificação automática da data e hora atual.
- [ ] Identificação do tipo de dia (dia útil, sábado ou domingo).
- [ ] Consulta dos horários cadastrados por linha.
- [ ] Identificação do próximo horário disponível de cada ônibus.
- [ ] Ordenação das linhas pelo horário de partida.
- [ ] Atualização automática dos resultados.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- JSON

## Como executar
Atualmente o projeto está hospedado no vercel e pode ser acessado pelo link <https://otimizacaoonibus.vercel.app/>

## Estrutura do projeto

```text
projeto-onibus/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   └── horarios.js
└── data/
    └── horarios.json
```

## Melhorias futuras

- Implementação de uma interface responsiva para dispositivos móveis.
- Cadastro e gerenciamento de linhas e horários.
- Identificação de feriados.
- Possibilidade de destacar linhas favoritas.
- Integração com dados de localização em tempo real, caso haja uma fonte disponível.

## Status do projeto

Em desenvolvimento.
