### 3.3.1 Processo 1 – Gerenciamento de Usuários

O processo de cadastro na plataforma pode ser melhorado através da apresentação de um tour das funcionalidades. Por exemplo: se o usuário for um Dono de Sala, o sistema o redireciona para a página de cadastro de salas; se for um Cliente, ele é redirecionado para a busca de espaços.

![BPMN do PROCESSO 1](images/bpmn-processo01.png "Modelo BPMN do Processo 1.")

#### Detalhamento das atividades

* **Preencher informações de Login:** Caso o usuário seja cadastrado, ele preenche o formulário de login com suas informações.
* **Preencher solicitação de cadastro:** Através da interface do sistema, o usuário preenche o formulário de cadastro com suas informações e solicita o cadastro na plataforma.
* **Consultar Usuário:** Através da interface, o usuário consulta sua própria conta. 
* **Editar Usuário:** Através da interface, o usuário é capaz de alterar seus dados cadastrados. 
* **Excluir Usuário** Através da interface, o usuário pode deletar sua conta.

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


****

**Consultar Usuário**

| **Campo**       | **Tipo**         | **Restrições**        | **Valor default** |
| ---             | ---              | ---                   | ---               |
| nome            | Caixa de Texto   | ---                   | ---               |
| email           | Caixa de Texto   | formato de e-mail     | ---               |
| telefone        | Caixa de Texto   | formato de telefone   | ---               |
| tipo de usuario | Seleção Única    |                       | ---               |
| documento       | Caixa de Texto   | cpf ou cnpj           | ---               |

| **Comandos**         |  **Destino**                                          | **Tipo** |
| ---                  | ---                                                   | ---      |
| Cadastrar Usuário    | Redireciona para a página de Login                    | default  |
| Editar Usuário       | Redireciona para a página de edição de usuário        | default  |
| Excluir Usuário      | Envia solicitação de exclusão de conta para o sistema | default  |

![Wireframe Consultar Usuário](images/wireframe-consultar-usuario-processo01.png "Wireframe Consultar Usuário.")

**Solicitação de Login**

| **Campo**       | **Tipo**         | **Restrições**        | **Valor default** |
| ---             | ---              | ---                   | ---               |
| email           | Caixa de Texto   | formato de e-mail     | ---               |
| senha           | Caixa de Texto   | mínimo de 8 caracteres| ---               |

| **Comandos**         |  **Destino**                    | **Tipo** |
| ---                  | ---                             | ---      |
| Fazer Login          | Envio da solicitação ao sistema | default  |

![Wireframe Login](images/wireframe-login-usuario-processo01.png "Wireframe Login.")

**Preencher formulário de cadastro**

| **Campo**          | **Tipo**         | **Restrições**               | **Valor default** |
| ---                | ---              | ---                          | ---               |
| Nome Completo      | Caixa de Texto   |                              | ---               |
| email              | Caixa de Texto   | formato de e-mail            | ---               |
| senha              | Caixa de Texto   | mínimo de 8 caracteres       | ---               |
| número de telefone | Caixa de Texto   | formato de número telefônico | ---               |
| cadastrar como     | Seleção Única    | required                     | ---               |
| CPF/CNPJ           | Caixa de Texto   | formato de cpf/cnpj          | ---               |

| **Comandos**   |  **Destino**                      | **Tipo** |
| ---            | ---                               | ---      |
| Fazer Cadastro | Envio da solicitação ao sistema   | default  | 

![Wireframe Cadastro](images/wireframe-cadastro-usuario-processo01.png "Wireframe Cadastro.")

**Editar Usuário**

| **Campo**          | **Tipo**         | **Restrições**               | **Valor default** |
| ---                | ---              | ---                          | ---               |
| Nome Completo      | Caixa de Texto   |                              | ---               |
| email              | Caixa de Texto   | formato de e-mail            | ---               |
| senha              | Caixa de Texto   | mínimo de 8 caracteres       | ---               |
| número de telefone | Caixa de Texto   | formato de número telefônico | ---               |
| CPF/CNPJ           | Caixa de Texto   | formato de cpf/cnpj          | ---               |

| **Comandos**        |  **Destino**                                                     | **Tipo** |
| ---                 | ---                                                              | ---      |
| Confirmar Alteração | Envio da solicitação ao sistema de alteração de dados ao sistema | default  | 

![Wireframe Editar Usuário](images/wireframe-editar-usuario-processo01.png "Wireframe Edicao.")


**Excluir Usuário**

| **Comandos**        |  **Destino**                                                     | **Tipo** |
| ---                 | ---                                                              | ---      |
| Confirmar Exclusão  | Envio da solicitação ao sistema de exclusão de conta ao sistema  | default  | 
| Cancelar            | Redireciona o usuário para a página principal                    | default  |


![Wireframe Excluir Usuário](images/wireframe-excluir-usuario-processo01.png "Wireframe Excluir Usuário.")
                                                                 
