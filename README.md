## Status do Projeto

Este documento registra o estado atual do sistema **NutriVida**, detalhando as funcionalidades concluídas, pendências conhecidas e pontos que precisam ser removidos ou refatorados para a continuidade do desenvolvimento.

---

### 1. Funcionalidades Implementadas e Funcionando

#### Autenticação, Sessão e Segurança
* **Cadastro, Login e Primeiro Acesso:** fluxos completos de cadastro e autenticação para nutricionistas e pacientes (`AuthService` / `AuthController`), incluindo a troca obrigatória de senha provisória no primeiro acesso do paciente (`PATCH /auth/primeiro-acesso`).
* **Sessão Stateless com JWT:** emissão e validação de *Access Token* (10 minutos) e *Refresh Token* (7 dias) com renovação automática transparente em caso de expiração (`fetchAutenticado`).
* **Controle de Acesso e Isolamento de Dados:** rotas privadas por padrão no back-end (`AuthGuard`), validação de permissões por perfil (`RolesGuard`), verificação de vínculo entre nutricionista e paciente, remoção de dados sensíveis (`senha_hash`) nas respostas e geração de contexto individual por usuário (`AuthContext` no front-end e `req.user` no back-end).
* **Proteção de Rotas e UX:** guarda de navegação no front-end (`_layout.tsx`) que bloqueia a renderização de telas privadas sem sessão ativa, além de ajustes de usabilidade na tela de login.

#### Banco de Dados, CRUDs e Testes
* **Estrutura e Persistência:** modelagem relacional do banco de dados, scripts de criação, queries e populamento inicial.
* **CRUDs Implementados:** gerenciamento de usuários (nutricionistas e pacientes) com construção do objeto de sessão, CRUD de consultas e rotas para manipulação de alimentos e dietas.
* **Testes Automatizados:** testes iniciais cobrindo o fluxo de primeiro acesso (cenários de sucesso e falha na segunda etapa) e rotas de consultas.

#### Agenda Semanal e Agendamentos
* **Grade Semanal e Modal de Consulta:** visualização da agenda semanal com persistência das consultas salvas, modal para criação de novos agendamentos e suporte completo para edição e remoção de consultas marcadas.

#### Planos Alimentares, Gasto Energético e Documentos (Web)
* **Prescrição e Adaptação de Dietas:** criação de planos alimentares individualizados (seleção de alimentos, quantidades, horários, substituições e dias da semana) e funcionalidade para adaptar a última dieta prescrita.
* **Cálculos Nutricionais:** cálculo automático de calorias e macronutrientes por refeição e total diário, organização semanal, reutilização de combinações de refeições, validação dos dados e persistência no banco.
* **Gasto Energético e Documentos:** cálculo e armazenamento do gasto energético do paciente integrado entre front-end e back-end; upload e armazenamento de documentos em PDF vinculados ao paciente via Supabase Storage.
* **Exportação e Interface:** geração e download do plano alimentar em PDF, além de feedback visual para confirmações, tratamento de erros e estados de carregamento.

#### Aplicativo Mobile
* **Telas Integradas:** integração funcional das telas **Home** e **Diário** com a API.

---

### 2. Funcionalidades Pendentes, Melhorias e Bugs Conhecidos

#### Pendências Funcionais e Melhorias
* **Perfis e Recuperação de Conta:**
  * Criação do perfil de **Responsável** (usuário com permissão para acompanhar dados de outros pacientes).
  * Envio de notificação por e-mail no cadastro e implementação do fluxo de recuperação de senha (*"Esqueceu a senha?"*).
* **Histórico e Gestão de Planos Alimentares:**
  * Visualização e recuperação do histórico completo de planos alimentares anteriores (atualmente é possível reutilizar apenas o último plano prescrito).
  * Exclusão e gerenciamento de prescrições antigas ou incorretas.
  * Personalização do PDF exportado com a identidade visual do nutricionista.
  * Compartilhamento de documentos por meio de links externos (ex.: formulários do Google Forms).
* **Agenda, Interface, Desempenho e Testes:**
  * Inclusão de novos campos de preenchimento no modal de criação de nova consulta.
  * Finalização da tela de configurações de usuário (layout e plataforma) e implementação das ações dos botões atualmente provisórios (*Configurações*, *Ver detalhes*, *Sobre* e *Privacidade*).
  * Desenvolvimento da tela de mensagens no mobile e de uma tela/modal para edição de perfil do usuário (nome, foto etc.).
  * Otimização no carregamento da lista de alimentos do banco de dados e ajustes de responsividade para diferentes resoluções de tela.
  * Revisão e ampliação da cobertura dos testes automatizados (especialmente no módulo de consultas).

#### Bugs Conhecidos
* **Atraso no redirecionamento em guia anônima:** ao colar a URL de uma rota privada diretamente em uma guia anônima, o bloqueio impede a exibição da tela restrita, mas o redirecionamento para o login leva alguns segundos para ocorrer em vez de ser instantâneo.
* **Cache residual no `localStorage` ao criar dieta:** ao iniciar a montagem de um plano alimentar, desistir no meio e iniciar outro do zero, dados residuais da tentativa anterior podem permanecer carregados.
* **Quebra de agrupamento em *Adaptar Dieta*:** ao entrar na tela de adaptação de dieta, sair sem salvar e retornar, as combinações de dias da semana são desfeitas/refatoradas (ex.: `(Seg–Sex)` e `(Sáb–Dom)` passam a ser exibidos como `(Seg, Ter)` e os demais dias isolados).

---

### 3. O que Deve Ser Removido ou Refatorado

* **Coluna *Plano Alimentar* com ícone de garfo e faca (Prioridade Alta):** foi modificada indevidamente, está inoperante e representa risco à integridade do banco de dados — deve ser removida imediatamente.
* **Botões redundantes na interface:** remover o atalho redundante para o plano alimentar no dashboard e o botão duplicado de criação de PDF.
* **Seletor de horário nas refeições:** remover o seletor atual (pouco funcional/eficiente) e substituí-lo por um campo de digitação direta para o nutricionista.
