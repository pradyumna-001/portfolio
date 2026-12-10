# CLAUDE.md

Guia para o Claude trabalhar neste repositório.

## Sobre o projeto

Site de portfólio de uma página (single-page) para apresentar a consultoria de software e IA a pequenos empresários (escritórios de advocacia, crédito e seguros, comércio local). O site serve como prova de credibilidade depois de uma conversa presencial ou por WhatsApp, não como canal principal de venda.

**Público:** donos de pequenos negócios, sem perfil técnico.
**Objetivo:** fazer o visitante entender em poucos segundos qual problema é resolvido e levá-lo a chamar no WhatsApp.

## Stack

- React + TypeScript
- Vite
- CSS simples com variáveis (custom properties). Sem biblioteca de UI pesada.
- Deploy estático (GitHub Pages ou similar)

## Comandos

```bash
npm install      # instalar dependências
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção
npm run lint     # lint
npx tsc --noEmit # checagem de tipos
```

## Estrutura sugerida

```
src/
  components/   # componentes reutilizáveis (Hero, ProblemCard, Demo, Contact...)
  data/         # conteúdo em arrays tipados (problemas, demos, depoimentos)
  styles/       # variáveis globais e estilos base
  App.tsx
  main.tsx
```

Mantenha o conteúdo (textos, listas) separado dos componentes, em `src/data/`, para editar sem mexer na estrutura.

## Conteúdo da página

1. **Hero:** uma frase sobre o problema que resolvo, na linguagem do cliente, e botão de WhatsApp.
2. **Problemas que resolvo:** 3 a 4 cards, cada um com antes e depois.
3. **Demos:** protótipos com dados fictícios.
4. **Sobre:** poucas linhas, experiência real, sem inflar.
5. **Contato:** botão de WhatsApp bem visível.

## Regras de conteúdo

- Idioma: português do Brasil (pt-BR).
- Fale de problema e resultado, não de tecnologia. Evite jargão (LangGraph, FastAPI, etc.) no texto voltado ao cliente.
- Nunca inventar clientes, depoimentos, números ou resultados. Use dados fictícios e deixe claro que são demonstrações.
- Dados de clientes reais nunca entram no repositório.
- Tom: direto, simples e honesto.

## Convenções de código

- TypeScript estrito. Evite `any`.
- Componentes funcionais com hooks, um componente por arquivo, nomes em PascalCase.
- Props tipadas com `interface` ou `type`.
- Sem dependências novas sem necessidade clara. Prefira soluções simples.
- Acessibilidade: HTML semântico, `alt` em imagens, contraste adequado, foco visível em botões e links.
- Responsivo, mobile-first. A maioria dos visitantes vai abrir pelo celular.

## Desempenho

- Página leve e rápida: imagens otimizadas, sem animações pesadas.
- Sem blog, sem múltiplas páginas, sem complexidade desnecessária. Se algo não ajuda o visitante a entender e entrar em contato, não entra.

## Como trabalhar

- Faça mudanças pequenas e incrementais.
- Antes de criar algo novo, verifique se já existe um componente ou estilo reutilizável.
- Rode a checagem de tipos e o lint antes de dar uma tarefa como concluída.
- Em caso de dúvida sobre texto ou posicionamento, pergunte em vez de inventar.