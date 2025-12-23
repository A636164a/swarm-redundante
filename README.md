# Swarm Redundante com Docker

Este projeto é uma API simples em Node.js executando em Docker Swarm, com várias réplicas para demonstrar redundância e balanceamento de carga.

Cada requisição retorna o hostname do container, mostrando que o Swarm distribui as requisições entre as réplicas.

---

## O que o projeto faz

- Executa uma API Node.js em containers Docker
- Usa Docker Swarm para criar múltiplas réplicas do serviço
- Mantém a aplicação disponível mesmo se um container parar
- Mostra qual container respondeu à requisição

---
