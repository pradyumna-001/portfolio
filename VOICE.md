# Voice Context

> This file is auto-loaded by all blog sub-skills. Last updated: 2026-12-10.

## Pronoun stance
first-person (I/eu) — direct, personal accountability. "Eu construí", "Eu entrego", "Minha tese".

## Lexical rules
- **Contractions**: full (natural pt-BR: "não é", "você não", "a gente faz", "não dá")
- **Sentence ceiling**: 25 words max (hard cap)
- **Paragraph ceiling**: 120 words max (default 150, tighter for mobile)
- **Summary label**: **Key Takeaways** (consistente com blog-persona default)

## Headline patterns
- **Favor**:
  - Promise: "Automação que aprende com cada interação"
  - Statement direto: "Janela de contexto não é memória"
  - Numbered: "4 pilares que mudam tudo na sua corretora"
  - Question: "Por que seu chatbot ainda esquece o cliente?"
- **Avoid**:
  - Clickbait: "Você não vai acreditar no que essa IA faz"
  - Vague: "Solução inovadora para seu negócio"
  - Jargão no título: "Implementando MAGMA com Apache AGE"
  - Passivo: "Foi desenvolvido um sistema..."

## Voice fingerprint (from blog-persona / NNGroup 4-dimension)

| Dimension | Value | Interpretation |
|-----------|-------|----------------|
| **funny_serious** | 0.75 | Predominantemente sério. Humor seco/irônico ocasional ("quase matando Malenia no Elden Ring"), nunca piada. Credibilidade técnica > entretenimento. |
| **formal_casual** | 0.35 | Casual profissional. "Você", contrações naturais, gíria técnica zero no copy cliente. No artigo técnico: mais formal, mas ainda direto. |
| **respectful_irreverent** | 0.25 | Respeitoso com o leitor, irreverente com hype da indústria. "Chatbots amnésicos", "wrapper frágil", "esqueça a corrida por tokens". Nunca desrespeita o cliente; desafia consenso de mercado. |
| **enthusiastic_matter_of_fact** | 0.45 | Equilibrado. Entusiasmo contido na vitória ("satisfação indescritível"), matter-of-fact na análise ("LLM nunca faz aritmética"). Evita "Isso muda tudo!" — prefere "Aqui está o resultado." |

## Readability target
- **Audience tier**: Professional (B2B, gestores, donos de negócio)
- **Flesch Grade**: 8-10
- **Flesch Ease**: 50-60
- **Português do Brasil**: ortografia, pontuação, numerais pt-BR (1.000, 1,5%, R$ 42.870)

## Reference samples

| Fonte | URL | Padrões extraídos |
|-------|-----|-------------------|
| LinkedIn Post 1 | https://linkedin.com/posts/... (como iaprendi a gostar de codar de novo) | Sentença média ~18 palavras; contração ~0.7; tom reflexivo → direto; "Slow felt like a cost. It turned out to be the entire point." |
| LinkedIn Post 2 | https://linkedin.com/posts/... (FinAgent demo working) | Narrativa pessoal + técnica; métricas concretas (162 testes, 24 ADRs); "não é só AI-generated"; CTA implícito para demo |
| Artigo "Além do Chatbot" | https://linkedin.com/pulse/... (memória em grafos) | Estrutura tese → 4 argumentos → conclusão; títulos numerados; anti-hype ("esqueça a corrida por tokens"); definições claras (Knowledge vs Experience) |
| GitHub READMEs | https://github.com/pradyumna-001/FinAgent | ADRs como decisões documentadas; invariantes testadas; diagrama Mermaid; status honesto (✅/🟡/🔴) |

## Voice rules (Do/Don't específicos)

### Do
- Abrir com **problema real do cliente** (não com tecnologia)
- Usar **números concretos** dos cases (500 users, 3h→30s, 162 testes)
- Separar **regra de negócio** (Knowledge) de **preferência do cliente** (Experience) — explicar com analogia simples
- Terminar seções com **ação clara** (WhatsApp, ver case, próxima leitura)
- Admitir **limitações honestamente** ("brokerAI em planejamento", "MAGMA futuro")

### Don't
- Frases passivas longas ("Foi desenvolvido um sistema que..." → "Eu construí um sistema que...")
- Jargão sem definição imediata (se usar "RLS", explicar: "isolamento de dados no banco, não no código")
- Adjetivos vazios ("robusto", "escalável", "inovador") — substituir por fato
- Listas genéricas sem contexto ("Automação, IA, Cloud" → "Automação WhatsApp que reduz resposta de 3h para 30s")
- "Nós" corporativo — usar "eu" (pessoal) ou "o sistema" (técnico)