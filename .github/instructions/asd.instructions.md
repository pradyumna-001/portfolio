📚 Referências para M3-3
1. Referência Original — Landing BrokerAI
cat C:/Users/mayco/Downloads/landing/landing/script.js | sed -n '150,336p'
- initMiniGraph() — canvas com nodes/edges animados
- Nodes com tipos: client, policy, claim, pref, event, score, negoc, insurer, renewal
- Edges com quadraticCurveTo + offset senoidal
- Partículas fluindo nas edges
- Hover destaca nó + edges conectadas
- prefers-reduced-motion support
2. Integração Esperada
// Em ProjectCaseCard.tsx ou novo componente
<MiniGraphCanvas 
  projectId={project.id}
  categoria={project.categoria}
/>
- Renderizado dentro do ProjectCaseCard (seção "Detalhe técnico" ou nova seção)
- Props para personalizar nodes baseado no tipo de projeto
3. CSS — Já preparado
grep -n "mini-graph\|canvas" src/index.css
- Classes/utilitários já podem existir
🎯 M3-3: Mini Graph Canvas — Passos
Passo	Arquivo	Ação
1	src/components/MiniGraphCanvas.tsx	Criar componente canvas
2	src/components/ProjectCaseCard.tsx	Integrar <MiniGraphCanvas /> na seção "Detalhe técnico"
3	src/index.css	Estilos para canvas container (se necessário)
4	Testes	npm run typecheck && npm run lint && npm run build