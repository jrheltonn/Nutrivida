# **Product Backlog \- App de Dietas**

## **1\. Requisitos Funcionais**

### **1.1 Paciente**

> * Fazer sistema de login baseado em email e senha, com sistema de recuperação via email;  
> * Ter acesso a uma lista de alimentos com informações detalhadas, como calorias e macronutrientes;  
> * Conseguir efetuar cálculos básicos de nutrientes e porções;  
> * Conseguir criar dietas e rotinas próprias;  
> * Gerar relatórios com gráficos e evolução ao decorrer do tempo;  
> * Cadastrar, quando quiser, refeições consumidas e seus dados;  
> * Ter acesso a dados criados pelo seu nutricionista;  
> * Conseguir conversar com o nutricionista via chat no próprio aplicativo;  
> * Cálculo de calorias/macronutrientes de acordo com as restrições e objetivos descritos pelos pacientes;  
> * Preenchimento dinâmico de gráficos de acordo com o consumo de alimentos e líquidos.

### **1.2 Nutricionista**

> * Fazer cadastro com email, senha e CRN;  
> * Fazer um questionário pré-consulta com dados antropométricos (altura, peso, medidas corporais);  
> * Cadastrar paciente com nome, idade, altura, peso, meta, restrições,...;  
> * Mandar para o paciente um link com o acesso ao app e opção para criar email e senha;  
> * Conseguir subir documentos das consultas (atestados, laudos, resultados de exame);  
> * Integração com a tabela TACO para montar dietas;  
> * Ter acesso a um painel com lista de pacientes;  
> * Ter visualização detalhada do que o paciente comeu no dia e sua evolução (integração com os dados do paciente);  
> * Anotações privadas para o paciente;  
> * Agendamento de consultas e retornos (Possível integração com aplicativos de agenda, como Google Agenda).

### **1.3 Consultas**

* Criação de consultas com paciente, nutricionista, horário, data, local e possíveis responsáveis;  
* Para o nutricionista, tela em formato de calendário com todas as consultas marcadas;  
* Para o paciente, tela em formato de lista com todas as consultas marcadas;  
* Permitir agendamento por parte do paciente, com verificação de horário e data a depender da disponibilidade do nutricionista.

### **1.4 Alimentos e Refeições**

> * Permitir pesquisa de alimentos da tabela TACO por diversos filtros (tags pré-definidas, calorias, macronutrientes...);  
> * Sugestões de substituições baseadas na tabela TACO e nas restrições do paciente (caso o paciente seja acompanhado, elas devem ser aprovadas pelo nutricionista);  
> * Atualização dinâmica no dashboard;  
> * Dados de calorias, macronutrientes e consumo de água no dia.

> 

## **2\. Requisitos Não Funcionais**

> * Ter interface amigável para interação, botões claros, avisos de procedimentos destrutivos;  
> * Utilizar persistência em banco de dados;  
> * Ser acessível em qualquer dispositivo conectado à internet;  
> * WebApp deverá ter acesso offline a certas features e banco de dados persistentes a limpezas de cache do navegador;  
> * Ter sistema de verificação de dados em todos os inputs (entrada do tipo esperado, tamanho esperado, etc).

## **3\. Regras de Negócio**

### **3.1 Paciente**

> * Deve ter acesso apenas às suas telas (ex. calorias, refeições, ...), nunca a visão do nutricionista;  
> * Paciente será o foco da versão mobile (PWA);  
> * Deve haver apenas uma conta de paciente por email;  
> * Senhas devem respeitar políticas mínimas (em específico, no mínimo, uma letra maiúscula, uma minúscula, um número, um símbolo especial e 8 caracteres);  
> * Cada paciente deve estar associado a um único nutricionista;  
> * Pacientes menores de idade devem ter um responsável (Possível sistema de controle parental);

### **3.2 Nutricionista**

> * Deve ter acesso apenas às telas de nutricionista e de dados de paciente (isto é, não pode agir como paciente);  
> * Nutricionista será o foco da versão web;  
> * Deve ter apenas uma conta por email e CRN;  
> * As senhas devem respeitar políticas mínimas;  
> * Um nutricionista pode estar associado a vários pacientes.

### **3.3 Consultas**

> * Toda consulta deve ter horário e local;  
> * A consulta deve estar em horário comercial;  
> * Nenhum usuário pode estar em duas consultas no mesmo horário;  
> * Toda consulta terá exatamente um paciente e um nutricionista;  
> * Se o paciente for menor de idade, a consulta deve ter exatamente um responsável.

### **3.4 Alimentos e Refeições**

> * Os alimentos seguirão a lógica da tabela TACO, e todos eles devem ter os atributos totalmente preenchidos;  
> * As refeições serão agregadas pelos alimentos. Cada uma delas terá os mesmos atributos dos alimentos, mas não precisarão ser totalmente preenchidos.