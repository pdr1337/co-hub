### 3.3.3 Processo 3 – AGENDAMENTO DE SALAS

O processo pode ser melhorado com a inclusão de filtros de pesquisa, como tipo de sala, faixa de preço e localização, além de uma visualização mais clara das datas disponíveis no calendário. Também é possível aprimorar a confirmação do agendamento com a exibição de um resumo da reserva antes da finalização. No modelo BPMN, o fluxo inicia com o usuário selecionando a sala desejada, consultando sua disponibilidade e decidindo se deseja contratar recursos adicionais. Caso deseje, o usuário seleciona os recursos adicionais e, em seguida, confirma a reserva. Caso contrário, segue diretamente para a confirmação da reserva, finalizando o processo.

![Exemplo de um Modelo BPMN do PROCESSO 2](images/bpmn-processo3.png "Modelo BPMN do Processo .3")

Detalhamento das atividades

* Selecionar a sala desejada: Através da interface inicial, o usuário pesquisa e visualiza as salas disponíveis para agendamento.

* Consultar disponibilidade da sala: O usuário visualiza os detalhes da sala selecionada, como nome, endereço, valor por hora, imagens e calendário de disponibilidade.

* Selecionar recursos adicionais desejados: O usuário escolhe, opcionalmente, recursos adicionais para complementar a reserva, como café ou lanche.

* Confirmar reserva: O usuário confirma o agendamento da sala, com ou sem recursos adicionais, encerrando o processo.

Os tipos de dados a serem utilizados são:

* Área de texto - campo texto de múltiplas linhas

* Caixa de texto - campo texto de uma linha

* Número - campo numérico

* Data - campo do tipo data (dd-mm-aaaa)

* Hora - campo do tipo hora (hh:mm:ss)

* Data e Hora - campo do tipo data e hora (dd-mm-aaaa, hh:mm:ss)

* Imagem - campo contendo uma imagem

* Seleção única - campo com várias opções de valores que são mutuamente exclusivas (tradicional radio button ou combobox)

* Seleção múltipla - campo com várias opções que podem ser selecionadas mutuamente (tradicional checkbox ou listbox)

* Arquivo - campo de upload de documento

* Link - campo que armazena uma URL

* Tabela - campo formado por uma matriz de valores

**Selecionar a sala desejada**

| Campo            | Tipo            | Restrições                          | Valor default |
|------------------|-----------------|-------------------------------------|---------------|
| pesquisa         | Caixa de texto  | opcional                            | ---           |
| imagem da sala   | Imagem          | obrigatorio                         | ---           |
| nome da sala     | Caixa de texto  | obrigatório                         | ---           |
| valor da sala    | Caixa de Texto  | obrigatorio                         | ---           |

| Comandos         | Destino                                | Tipo    |
|------------------|----------------------------------------|---------|
| pesquisar        | Selecionar a sala desejada             | default |
| selecionar sala  | Consultar disponibilidade da sala      | default |


![Exemplo de um Modelo BPMN do PROCESSO 2](images/wireframe-selecionar-sala-processo03.png "Wireframe selecionar sala.")


**Consultar disponibilidade da sala**

| Campo            | Tipo            | Restrições                                      | Valor default   |
|------------------|-----------------|-------------------------------------------------|-----------------|
| nome da sala     | Caixa de texto  | somente leitura                                 | valor existente |
| endereço         | Caixa de texto  | somente leitura                                 | valor existente |
| valor por hora   | Número          | somente leitura                                 | valor existente |
| mapa             | Imagem          | somente leitura                                 | valor existente |
| imagem da sala   | Imagem          | somente leitura                                 | valor existente |
| data             | Data            | obrigatório, deve estar disponível no calendário| vazio           |

| Comandos         | Destino                                        | Tipo    |
|------------------|------------------------------------------------|---------|
| agendar          | Selecionar recursos adicionais desejados       | default |

![Exemplo de um Modelo BPMN do PROCESSO 2](images/wireframe-consultar-disponibilidade-processo03.png "Wireframe consultar disponibilidade.")


**Selecionar recursos adicionais desejados**

| Campo                | Tipo            | Restrições                                      | Valor default |
|----------------------|-----------------|-------------------------------------------------|---------------|
| recurso adicional    | Seleção única   | opcional; escolher apenas uma opção             | vazio         |

| Comandos             | Destino            | Tipo    |
|----------------------|--------------------|---------|
| confirmar            | Confirmar reserva  | default |
| cancelar             | Confirmar reserva  | cancel  |

![Exemplo de um Modelo BPMN do PROCESSO 2](images/wireframe-selecionar-adicionais-processo03.png "Wireframe selecionar recursos adicionais.")


**Confirmar reserva**

| Campo                    | Tipo            | Restrições                          | Valor default             |
|--------------------------|-----------------|-------------------------------------|---------------------------|
| nome da sala    | Seleção única   | opcional                            | valor selecionado         |
| endereço | Caixa de Texto |  |  |
| periódo da reserva| Caixa de Texto |  |  |
| valor da reserva |  Caixa de Texto |  |  |
| status da reserva | Caixa de texto | confirmada ou cancelada |  |

| Comandos                 | Destino            | Tipo    |
|--------------------------|--------------------|---------|
| confirmar                | Fim do Processo 3  | default |
| cancelar                 | Consultar disponibilidade da sala | cancel  |

![Exemplo de um Modelo BPMN do PROCESSO 2](images/wireframe-confirmar-reserva-processo03.png "Wireframe confirmar reserva.")
