### 3.3.3 Processo 3 – Agendamento de Salas

O processo pode ser melhorado com a implementação de um calendário interativo e verificação automática de conflitos de horários, garantindo que não ocorram reservas simultâneas para a mesma sala. No modelo BPMN, o fluxo inicia com o usuário visualizando as salas disponíveis, selecionando a data e horário desejados, preenchendo os dados do agendamento (ou confirmando os existentes) e finalizando a reserva.

![Exemplo de um Modelo BPMN do PROCESSO 3](images/bpmn-processo3.png "Modelo BPMN do Processo 3.")

#### Detalhamento das atividades

_* **Selecionar a sala desejada:** Através da interface do sistema, o usuário visualiza diversas opções de salas de Coworking e escolhe a que o atende.

_* **Consultar Disponibilidade Da Sala:** Através da interface do sistema, o usuário acessa a página da sala, com um calendário para visualizar os horários disponíveis e confirmar se a sala está disponível para agendamento.

_* **Selecionar Recursos Adicionais Desejados:** Através da interface do sistema, o usuário seleciona os recursos adicionais desejados para a sala.

_* **Confirmar Reserva:** O usuário seleciona a sala, define a data e o intervalo de horário, e confirma a reserva da sala.


_Os tipos de dados a serem utilizados são:_

_* **Área de texto** - campo texto de múltiplas linhas_

_* **Caixa de texto** - campo texto de uma linha_

_* **Número** - campo numérico_

_* **Data** - campo do tipo data (dd-mm-aaaa)_

_* **Hora** - campo do tipo hora (hh:mm:ss)_

_* **Data e Hora** - campo do tipo data e hora (dd-mm-aaaa, hh:mm:ss)_

_* **Imagem** - campo contendo uma imagem_

_* **Seleção única** - campo com várias opções de valores que são mutuamente exclusivas_

_* **Seleção múltipla** - campo com várias opções que podem ser selecionadas mutuamente_

_* **Arquivo** - campo de upload de documento_

_* **Link** - campo que armazena uma URL_

_* **Tabela** - campo formado por uma matriz de valores_

**Consultar Disponibilidade**

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| data da busca   | Data             | obrigatório    | data atual        |
| sala desejada   | Seleção única    | opcional       | vazio             |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---      |
| buscar               | Visualizar Disponibilidade     | default  |
| agendar nova sala    | Realizar Agendamento           | default  |
| editar agendamento   | Editar Agendamento             | default  |
| cancelar agendamento | Confirmar Cancelamento         | default  |

![Wireframe Consultar Disponibilidade](images/wireframe-consultar-disponibilidade-processo03.jpeg "Wireframe Consultar Disponibilidade.")

**Realizar Agendamento**

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| sala selecionada| Seleção única    | obrigatório    | vazio             |
| data alvo       | Data             | obrigatório    | data atual        |
| hora inicial    | Hora             | obrigatório    | vazio             |
| hora final      | Hora             | obrigatório, maior que incial | vazio |
| observações     | Área de texto    | opcional       | vazio             |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---      |
| confirmar            | Consultar Disponibilidade      | default  |
| cancelar             | Consultar Disponibilidade      | cancel   |

![Wireframe Realizar Agendamento](images/wireframe-realizar-agendamento-processo03.jpeg "Wireframe Realizar Agendamento.")

**Editar Agendamento**

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| sala selecionada| Seleção única    | obrigatório    | valor existente   |
| data alvo       | Data             | obrigatório    | valor existente   |
| hora inicial    | Hora             | obrigatório    | valor existente   |
| hora final      | Hora             | obrigatório, maior que inicial | valor existente |
| observações     | Área de texto    | opcional       | valor existente   |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---      |
| salvar               | Consultar Disponibilidade      | default  |
| cancelar             | Consultar Disponibilidade      | cancel   |

![Wireframe Editar Agendamento](images/wireframe-editar-agendamento-processo03.jpeg "Wireframe Editar Agendamento.")

**Confirmar Cancelamento**

| **Campo**       | **Tipo**         | **Restrições**             | **Valor default** |
| ---             | ---              | ---                        | ---               |
| mensagem        | Área de texto    | somente leitura            | "Você tem certeza que deseja cancelar este agendamento?" |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---      |
| confirmar            | Consultar Disponibilidade      | default  |
| cancelar             | Consultar Disponibilidade      | cancel   |

![Wireframe Confirmar Cancelamento](images/wireframe-cancelar-agendamento-processo03.jpeg "Wireframe Confirmar Cancelamento.")
