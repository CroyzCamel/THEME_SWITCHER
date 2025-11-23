# 🌗 Theme Switcher com Context API

Este projeto é uma aplicação React focada no estudo de **Gerenciamento de Estado Global**. O objetivo foi criar um alternador de temas (Claro/Escuro) que compartilha o estado entre componentes sem a necessidade de passar props manualmente (evitando *Prop Drilling*).

## 🎯 O Problema Resolvido

Em aplicações React comuns, passar dados de um componente pai para um bisneto exige passar a prop por todos os componentes intermediários. Utilizando a **Context API**, criamos um "teletransporte" de dados, permitindo que qualquer componente acesse o tema atual diretamente.

## ✨ Funcionalidades

* **Toggle de Tema:** Alternância instantânea entre Light Mode e Dark Mode.
* **Persistência Visual:** Uso de classes CSS dinâmicas (`.light` e `.dark`) controladas pelo estado global.
* **Arquitetura Limpa:** Separação da lógica do contexto em um arquivo `ThemeContext.jsx`.

## 🚀 Tecnologias e Conceitos

* **React.js (Vite)**
* **Context API:**
    * `createContext`: Criação do canal de comunicação.
    * `useContext`: Consumo dos dados nos componentes.
    * `Provider`: Envelopamento da aplicação para prover o estado.
* **CSS:** Uso de variáveis e classes condicionais para estilização.
