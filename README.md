## Grupo2 - Dieta Mobile

## O que é o [Nome a ser definido]?

O [Nome a ser definido] é uma plataforma integrada de gestão nutricional que conecta de forma exclusiva profissionais de nutrição e seus pacientes. O sistema foi desenhado para atuar em duas frentes: fornecer um ambiente de controle centralizado para o nutricionista e entregar um aplicativo móvel prático para o dia a dia do paciente.
Nesse ecossistema, cada paciente está obrigatoriamente associado a um único nutricionista, garantindo um acompanhamento profissional rigoroso e personalizado. O aplicativo oferece ferramentas inteligentes, como a sugestão de substituição de alimentos, garantindo autonomia alimentar sem quebrar o planejamento aprovado pelo especialista.

## Perfis e Funcionalidades

O software possui duas frentes de desenvolvimento distintas (Web e Mobile), garantindo que cada usuário acesse apenas os fluxos e permissões do seu respectivo perfil:

# Visão do Nutricionista (Foco Web)

Projetada para o uso em ambiente de consultório, esta interface atua como o sistema de gestão central do profissional.

- Onboarding do Paciente: O nutricionista é responsável por realizar o questionário pré-consulta (com dados antropométricos) e cadastrar o paciente com suas metas e restrições. O paciente recebe o acesso ao app via link gerado pelo profissional.
- Prescrição e Prontuário: Criação de dietas integradas com a tabela TACO, anotações privadas e upload de laudos ou exames.
- Gestão de Agenda: Painel com a lista de pacientes e tela dedicada em formato de calendário para o gerenciamento de consultas (limitadas ao horário comercial).
- Acompanhamento: Visualização detalhada da evolução do paciente e aprovação de substituições alimentares sugeridas pelo usuário.

# Visão do Paciente (Foco Mobile/PWA)

Projetada para uso constante, garantindo que o paciente registre sua rotina de forma ágil onde quer que esteja.

- Dashboard Interativo: Gráficos de preenchimento dinâmico que mostram o consumo diário de calorias, macronutrientes e líquidos.
- Substituições Inteligentes: O paciente pode pesquisar alimentos na tabela TACO e sugerir trocas equivalentes baseadas em suas restrições. Essas substituições entram para aprovação do nutricionista.
- Agenda e Comunicação: Visualização de consultas em formato de lista e ferramenta para agendar novos encontros baseados na disponibilidade do profissional. A comunicação contínua é feita através de um chat no próprio aplicativo.
- Controle: Menores de idade precisam ter a conta vinculada a um responsável.

## Arquitetura e Requisitos Técnicos
  
Para garantir estabilidade e usabilidade em diferentes cenários, o sistema adota a arquitetura PWA (Progressive Web App) focada no paciente.
Um dos grandes diferenciais técnicos do projeto é a capacidade offline: o aplicativo web funcionará mesmo sem conexão com a internet para certas funcionalidades, utilizando persistência robusta no banco de dados local para sobreviver até mesmo a limpezas de cache do navegador. Todos os formulários possuem sistemas rigorosos de verificação (garantindo entradas com o tipo e tamanho esperados) e regras estritas de segurança para senhas.

