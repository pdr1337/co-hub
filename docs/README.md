# Co-Hub


**Rafaela da Silveira Lima, rafaeladasilveiralima@gmail.com**

**Guilherme Costa Barbosa Faglioni, guilhermefaglioni@outlook.com**

**Pedro Axer Freitas Borges, pedroax2.0@gmail.com**

**Antonio Augusta Vilela Campos, antonio.campos.1525614@sga.pucminas.br**

---

Professores:

** Eveline Alonso Veloso**

** Juliana Amaral Baroni de Carvalho **

---

_Curso de Engenharia de Software_

_Instituto de Informática e Ciências Exatas – Pontifícia Universidade Católica de Minas Gerais (PUC MINAS), Belo Horizonte – MG – Brasil_

---

_**Resumo**. Com a aceleração e consolidação do modelo de trabalho híbrido no pós-pandemia, a busca por espaços flexíveis de coworking cresceu expressivamente. No entanto, muitos estabelecimentos ainda dependem de processos analógicos e manuais, como planilhas isoladas e confirmações por mensagens, o que frequentemente resulta em falhas operacionais, ociosidade de ambientes, dupla reserva e cobranças imprecisas. Visando solucionar esses desafios, o grupo desenvolveu o Co-Hub, uma plataforma web integrada e centralizada para a gestão inteligente desses espaços. A solução garante autonomia aos clientes, permitindo buscas detalhadas com filtros de localização e preço, além de agendamentos com validação de disponibilidade em tempo real. Para os gestores, fornece controle automatizado da oferta de salas, acompanhamento da lotação e gestão financeira. Como principal resultado, o sistema implementou um fluxo operacional 100% digitalizado, com um módulo de checkout que consolida o tempo de estadia e os serviços extras consumidos e permite o pagamento on-line. Essa automação mitigou erros de cobrança e reduziu consideravelmente a carga administrativa, promovendo a escalabilidade dos negócios e uma experiência altamente fluida para todos os usuários.

---


## 1. Introdução

Esta seção trata do problema a ser trabalhado pelo grupo, bem como a proposta de aplicação de negócio a ser implementada no projeto, voltada para a gestão otimizada de espaços de coworking.


### 1.1 Contextualização

Em um mundo pós-pandemia, o modelo de trabalho passou por intensas transformações. Conforme apontado por Lund et al. (2021) [1.0] em relatório da McKinsey Global Institute, a crise sanitária acelerou tendências de automação, estabelecendo o modelo híbrido como o novo padrão de flexibilidade organizacional. Nesse cenário, é notável o aumento na procura por locais que ofereçam serviços de coworking, como relatado na pesquisa realizada por Woba (2024) [1.1], o mercado de escritórios flexíveis cresceu 20% no ano de 2023, demonstrando a necessidade de plataformas que facilitem o agendamento e controle desses ambientes.
### 1.2 Problema

Apesar da relevância do setor, o uso de métodos manuais, como planilhas, para gestão de reservas ainda é uma prática recorrente, o que gera problemas como: sobreposição de reservas, ociosidade de salas e insatisfação do cliente. Nesse contexto, surge a necessidade de uma ferramenta capaz de automatizar a relação entre ofertas de salas e espaços e a demanda do cliente.


### 1.3 Objetivo geral

O objetivo geral do trabalho é desenvolver um sistema de gerenciamento de coworking capaz de automatizar o fluxo de reservas, controlar ofertas de espaço e realizar gestão de usuários.

#### 1.3.1 Objetivos específicos

Implementar uma ferramenta de cadastro de usuários, salas e recursos adicionais (projetores, café, internet).

Fornecer ao dono da sala uma ferramenta que permita a realização do checkout do cliente, apresentando dados do que foi consumido a mais pelo cliente durante a estadia.

Desenvolver uma ferramenta de realização de reservas com validação de disponibilidade.

Estabelecer um sistema que permita ao usuário acompanhar suas reservas e ao administrador acompanhar a lotação de seus espaços.


### 1.4 Justificativas
O desenvolvimento do sistema proposto pelo grupo justifica-se pela necessidade de automatizar a gestão de espaços compartilhados, permitindo que o usuário tenha autonomia e agilidade para reservar um local de trabalho, de modo a facilitar o acesso a ambientes de trabalho para profissionais e startups. Além de impulsionar a escalabilidade do negócio de coworking, permitindo que donos de locais possam facilmente alugá-los para indivíduos interessados.


## 2. Participantes do processo

Donos de espaços/salas: Responsável pela gestão do espaço. Tem como papel configurar a oferta, definir preços, gerir a agenda e monitorar a saúde financeira do negócio.

Cliente: Profissional autônomo ou trabalhador de empresas remotas. Tem como papel buscar espaços que atendam às suas necessidades, realizar reservas e gerir seus próprios agendamentos.



## 3. Modelagem do processo de negócio

### 3.1. Análise da situação atual

O cenário atual da gestão de espaços de coworking no mercado brasileiro é marcado por uma dependência de intervenção humana constante. Atualmente, a jornada do cliente inicia-se de forma reativa, dependendo de buscas em diretórios genéricos ou redes sociais, o que obriga o usuário a realizar o primeiro contato via canais de mensagens instantâneas ou chamadas telefônicas para obter informações básicas sobre preços e horários.
Uma vez estabelecido o contato, a verificação da disponibilidade do espaço costuma ocorrer por meio de métodos analógicos ou ferramentas não integradas, como agendas físicas e planilhas eletrônicas isoladas. Essa ausência de sincronização em tempo real expõe o negócio a riscos operacionais críticos, sendo o mais comum a sobreposição de reservas (overbooking), que compromete diretamente a reputação do estabelecimento e a produtividade do profissional contratante. Além disso, o controle de recursos adicionais como equipamentos audiovisuais ou serviços de copa raramente é contabilizado de forma automatizada, resultando em cobranças imprecisas.

### 3.2. Descrição geral da proposta de solução
A proposta de solução do Co-Hub consiste no desenvolvimento de uma plataforma de gestão centralizada que visa substituir os processos manuais utilizados nos gerenciamentos de coworking atuais. O sistema atuará integrando a interface do cliente e o painel administrativo do gestor da sala, eliminando a necessidade de intermediários humanos para tarefas repetitivas, permitindo que a reserva e a confirmação de disponibilidade ocorram de forma instantânea e autônoma.

A proposta foca na modernização do negócio, abrangendo o gerenciamento completo do ciclo da reserva e a administração do espaço físico. A solução foi desenhada para oferecer uma jornada fluida e autônoma ao usuário: desde o cadastro inicial na plataforma até a localização do ambiente ideal por meio de filtros, que consideram a posição geográfica e a compatibilidade com a faixa de preço desejada. Ao centralizar dados sobre horários de funcionamento e disponibilidade em tempo real, o sistema assegura que a tomada de decisão do cliente seja rápida e livre de erros de agendamento como overbooking e double booking.
Além da etapa de reserva, a solução expande sua atuação para a fase de encerramento da estadia, permitindo que o usuário realize o checkout de forma totalmente digital. Esse módulo de encerramento consolida o tempo de uso do espaço e o consumo de recursos adicionais em um extrato detalhado para cobrança imediata. Essa integração otimiza a experiência de consumo e fornece ao administrador um controle financeiro rigoroso, reduzindo falhas manuais e garantindo que cada serviço prestado seja devidamente contabilizado e faturado.
As principais oportunidades de melhoria residem na inteligência operacional e na experiência do cliente. Com a implementação deste sistema, o gestor deixa de ser um mero "anotador de agendas" para se tornar um estrategista, capaz de identificar padrões de ocupação e otimizar o uso do espaço físico. Para o cliente final, a melhoria manifesta-se na transparência e na agilidade, reduzindo o tempo de espera e garantindo a segurança de que o ambiente reservado estará pronto para uso. Em suma, a proposta não apenas digitaliza um processo existente, mas redefine a dinâmica de interação no ambiente de trabalho compartilhado, promovendo eficiência, escalabilidade e profissionalismo.


### 3.3. Modelagem dos processos

[PROCESSO 1 - Gerenciamento de Usuários](processo-1-gerenciamento-de-usuarios.md "Detalhamento do Processo 1.")

[PROCESSO 2 - Gerenciamento de Salas](processo-2-gerenciamento-de-salas.md "Detalhamento do Processo 2.")

[PROCESSO 3 - Agendamento de Salas](processo-3-agendamento-de-salas.md "Detalhamento do Processo 3.")

[PROCESSO 4 - Checkout](processo-4-checkout.md "Detalhamento do Processo 4.")

## 4. Projeto da solução

_O documento a seguir apresenta o detalhamento do projeto da solução. São apresentadas duas seções que descrevem, respectivamente: modelo relacional e tecnologias._

[Projeto da solução](solution-design.md "Detalhamento do projeto da solução: modelo relacional e tecnologias.")


## 5. Indicadores de desempenho

_O documento a seguir apresenta os indicadores de desempenho dos processos._

[Indicadores de desempenho dos processos](performance-indicators.md)


## 6. Interface do sistema

_A sessão a seguir apresenta a descrição do produto de software desenvolvido._ 

[Documentação da interface do sistema](interface.md)

## 7. Conclusão
O desenvolvimento do sistema Co-Hub demonstrou ser uma solução viável e altamente eficaz para os desafios enfrentados na gestão de espaços de coworking. Ao longo do projeto, foi possível automatizar tarefas cruciais, como a realização de reservas, a validação de disponibilidade e o processo de checkout digital. Os resultados obtidos evidenciam que a centralização dessas operações em uma plataforma integrada não apenas reduz erros humanos, mas também melhora expressivamente a experiência dos usuários, oferecendo mais autonomia e transparência na locação dos ambientes. 

# REFERÊNCIAS

_Como um projeto de software não requer revisão bibliográfica, a inclusão das referências não é obrigatória. No entanto, caso você deseje incluir referências relacionadas às tecnologias, padrões, ou metodologias que serão usadas no seu trabalho, relacione-as de acordo com a ABNT._

_Verifique no link abaixo como devem ser as referências no padrão ABNT:_

http://portal.pucminas.br/imagedb/documento/DOC_DSC_NOME_ARQUI20160217102425.pdf

**[1.0]** - _LUND, Susan et al. The future of work after COVID-19. McKinsey Global Institute, 2021. Disponível em: https://www.mckinsey.com/featured-insights/future-of-work/the-future-of-work-after-covid-19. Acesso em: 11 mar. 2026.

**[1.1]** - WOBA. Censo Coworking Brasil 2023/2024: relatório de mercado sobre escritórios flexíveis. 2024. Disponível em: https://woba.com.br/censo-coworking-brasil. Acesso em: 11 mar. 2026.

**[1.2]** - _ELMASRI, Ramez; NAVATHE, Sham. **Sistemas de banco de dados**. 7. ed. São Paulo: Pearson, c2019. E-book. ISBN 9788543025001._

**[1.3]** - _COPPIN, Ben. **Inteligência artificial**. Rio de Janeiro, RJ: LTC, c2010. E-book. ISBN 978-85-216-2936-8._

**[1.4]** - _CORMEN, Thomas H. et al. **Algoritmos: teoria e prática**. Rio de Janeiro, RJ: Elsevier, Campus, c2012. xvi, 926 p. ISBN 9788535236996._

**[1.5]** - _SUTHERLAND, Jeffrey Victor. **Scrum: a arte de fazer o dobro do trabalho na metade do tempo**. 2. ed. rev. São Paulo, SP: Leya, 2016. 236, [4] p. ISBN 9788544104514._

**[1.6]** - _RUSSELL, Stuart J.; NORVIG, Peter. **Inteligência artificial**. Rio de Janeiro: Elsevier, c2013. xxi, 988 p. ISBN 9788535237016._

**[1.7]** BODELIER, Hugo et al. The working environment of the future: The rise of coworking spaces. Em: Corporate Real Estate Journal, v. 4, n. 4, p. 326-340, 2015.

**[1.8]** KANE, Gerald C. et al. Strategy, not technology, drives digital transformation. Em: MIT Sloan Management Review, v. 56, n. 4, p. 14, 2015.


# APÊNDICES


_Atualizar os links e adicionar novos links para que a estrutura do código esteja corretamente documentada._


## Apêndice A - Código fonte

[Código do front-end](../src/front) -- repositório do código do front-end

[Código do back-end](../src/back)  -- repositório do código do back-end


## Apêndice B - Apresentação final


[Slides da apresentação final](presentations/)


[Vídeo da apresentação final](video/)






