# QA Performance Test - BlazeDemo Perfomance

Teste de Performance realizado utilizando **[k6](https://k6.io/)**, simulando carga 

--- 

## Cenário de Teste

**Objetivo:**  
Simular a compra de passagem aérea no site BlazeDemo, garantindo desempenho estável durante o aumento de carga.

**Fluxo testado:**
1. Acessar página inicial  
2. Selecionar origem e destino  
3. Escolher um voo  
4. Inserir dados pessoais e finalizar a compra  

---

## Critério de Aceitação

- **250 requisições por segundo**
- **90% < 2 seg**
- **Taxa de erro < 1%**

## Como executar o projeto

### Clonar o repositorio
``` bash
        git clone https://github.com/NicolasAndrade1605/blazedemo-performance-tests.git
        cd blazedemo-performance-tests
```

### Rodar o projeto
``` bash
        k6 run .\performance-test.js
```

---

## Configuração das Cargas

| Etapa             | Duração   | Usuários Virtuais (VUs)   |
| Ramp-up           | 15s       | 0 -> 250                  |
| Carga Constante   | 45s       | 250                       |
| Ramp-down         | 15s       | 250 -> 0                  |

---

## Nicolas Andrade

- QA Enginner | Performance Test | JavaScript & K6
- https://www.linkedin.com/in/nicolas-andrade-bb1a02192/