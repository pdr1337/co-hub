### 3.3.4 Processo 4 – CHECKOUT

O processo quatro se refere ao Checkout do cliente: encerrar sua estadia, finalizar o pagamento e a verificação do estado da sala, com eventual cobrança de taxa extra, se necessário. Entre as oportunidades de melhoria para esse processo estão: a possibilidade de salvar formas de pagamento para compras futuras, mplementar um aviso no dashboard do Dono do Coworking assim que o cliente encerrar sua estadia, agilizando a ida até a sala para a verificação, e ao registrar pendência tornar obrigatório o envio de foto para comprovar eventuais danos à sala.

![Modelo BPMN do PROCESSO 4](images/bpmn-processo4.png "Modelo BPMN do Processo 4.")


#### Detalhamento das atividades

* **Solicitar encerramento da estadia:** O cliente informa na plataforma que sua estadia encerrou, seja porque ele saiu mais cedo, ou o seu tempo de aluguel terminou.
* **Desocupar a sala:** O cliente retira seus pertences e desocupa a sala.
* **Finalizar pagamento:** O cliente, através da plataforma, verifica o valor final de sua estadia e finaliza o pagamento.
* **Pagar com Cartão:** Através da interface, o cliente insere as informações de cartão e finaliza o pagamento.
* **Pagar com Pix:** Através da interface, o cliente finaliza o pagamento pelo Pix.
* **Verificar o estado da sala:** O Dono do Coworking ou seus funcionários, faz uma vistoria da sala após a estadia do cliente, verificando se há prejuízos ou pertences esquecidos.
* **Registrar pendência:** Caso haja alguma pendência, o Dono do Coworking informa a situação para o cliente através da plataforma.
* **Realizar pagamento de pendências:** O cliente realiza o pagamento do prejuízo causado, caso haja um.

_Descreva aqui cada uma das propriedades das atividades do processo 4. 
Devem estar relacionadas com o modelo de processo apresentado anteriormente._

_Os tipos de dados a serem utilizados são:_

_* **Área de texto** - campo texto de múltiplas linhas_

_* **Caixa de texto** - campo texto de uma linha_

_* **Número** - campo numérico_

_* **Data** - campo do tipo data (dd-mm-aaaa)_

_* **Hora** - campo do tipo hora (hh:mm:ss)_

_* **Data e Hora** - campo do tipo data e hora (dd-mm-aaaa, hh:mm:ss)_

_* **Imagem** - campo contendo uma imagem_

_* **Seleção única** - campo com várias opções de valores que são mutuamente exclusivas (tradicional radio button ou combobox)_

_* **Seleção múltipla** - campo com várias opções que podem ser selecionadas mutuamente (tradicional checkbox ou listbox)_

_* **Arquivo** - campo de upload de documento_

_* **Link** - campo que armazena uma URL_

_* **Tabela** - campo formado por uma matriz de valores_

**Solicitar encerramento da estadia**

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| nome da sala    | Caixa de Texto   | ---            | ---               |
| horário         | Caixa de Texto   | ---            | ---               |

| **Comandos**           |  **Destino**                   | **Tipo** |
| ---                    | ---                            | ---      |
| solicitar encerramento | finalizar pagamento            | default  |
| cadastrar              | Início do proceso de cadastro  |          |


![Wireframe Encerramento da Estadia](images/wireframe-encerramento-estadia-processo04.png "Wireframe Encerrar Estadia.")


**Finalizar Pagamento**

| **Campo**            | **Tipo**         | **Restrições** | **Valor default** |
| ---                  | ---              | ---            | ---               |
| duração              | Caixa de Texto   | ---            | ---               |
| valor da estadia     | Número           | valor em real  | ---               |
| serviços contratados | Caixa de Texto   | ---            | ---               |
| total a pagar        | Número           | valor em real  | ---               |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| pague com cartao     | ---                            | default           |
| pague com pix        | ---                            | default           |

![Wireframe Finalizar Pagamento](images/wireframe-finalizar-pagamento-processo04.png "Wireframe Finalizar Pagamento.")


**Pagar com cartão**

| **Campo**            | **Tipo**         | **Restrições**         | **Valor default** |
| ---                  | ---              | ---                    | ---               |
| nome                 | Caixa de Texto   | obrigatorio            | ---               |
| número do cartão     | Número           | obrigatorio            | ---               |
| validade do cartão   | Data             | obrigatorio            | ---               |
| código de segurança  | Número           | MM/AA e obrigatorio    | ---               |
| país                 | seleção única    | obrigatorio            | ---               |
| endereço             | Caixa de Texto   | obrigatorio            | ---               |
| complemento          | Caixa de Texto   | obrigatorio            | ---               |
| cidade               | Caixa de Texto   | obrigatorio            | ---               |
| estado               | Caixa de Texto   | obrigatorio            | ---               |
| CEP                  | Número           | obrigatorio            | ---               |
| Email                | Caixa de Texto   | obrigatorio            | ---               |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| pagar                | página inicial                 | default           |


![Wireframe Pagar com Cartão](images/wireframe-pagar-cartão-processo04.png "Wireframe Pagar com Cartão.")




**Pagar com Pix**

| **Campo**            | **Tipo**         | **Restrições** | **Valor default** |
| ---                  | ---              | ---            | ---               |
| qr code              | Imagem           | ---            | ---               |
| código               | Caixa de Texto   | ---            | ---               |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |

![Wireframe Pagar com Pix](images/wireframe-pagar-pix-processo04.png "Wireframe Pagar com Pix.")


**Registrar Pendência**

| **Campo**            | **Tipo**         | **Restrições** | **Valor default** |
| ---                  | ---              | ---            | ---               |
| cliente              | Caixa de Texto   | ---            | ---               |
| descreva a pendência | Área de Texto   | ---            | ---               |
| serviços contratados | Caixa de Texto   | ---            | ---               |
| valor adicional      | Número           | valor em real  | ---               |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| registrar pendência  | página inicial                 | default           |

![Wireframe Registrar Pendência](images/wireframe-registrar-pendencia-processo04.png "Wireframe Registrar Pendência.")


**Realizar pagamento de pendências**

| **Campo**            | **Tipo**         | **Restrições** | **Valor default** |
| ---                  | ---              | ---            | ---               |
| notificação          | Área de texto    | ---            | ---               |
| pendência            | Caixa de texto   | ---            | ---               |
| valor                | Número           | valor em real  | ---               |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| pague com cartao     | ---                            | default           |
| pague com pix        | ---                            | default           |

![Wireframe Pagar Pendência](images/wireframe-pagar-pendencia-processo04.png "Wireframe Pagar Pendência.")
