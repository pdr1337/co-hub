### 3.3.1 Processo 1 – Gerenciamento de Usuários

O processo de cadastro na plataforma pode ser melhorado através da apresentação de um tour das funcionalidades. Por exemplo: se o usuário for um Dono de Sala, o sistema o redireciona para a página de cadastro de salas; se for um Cliente, ele é redirecionado para a busca de espaços.

![BPMN do PROCESSO 1](images/processo1.png "Modelo BPMN do Processo 1.")

#### Detalhamento das atividades

* **Solicitação de Login:** Através da interface do sistema, o usuário solicita o Login.
* **Preencher informações de Login:** Caso o usuário seja cadastrado, ele preenche o formulário de login com suas informações.
* **Validação do usuário:** Através de um processo automatizado do sistema, os dados de login do usuário são analisados para serem validados.
* **Exibir mensagem de erro:** Caso o usuário insira informações inválidas, uma mensagem de erro é exibida e ele é redirecionado para preencher seus dados novamente.
* **Preencher formulário de cadastro:** Através da interface do sistema, o usuário preenche o formulário de cadastro com suas informações e solicita o cadastro na plataforma.
* **Validar dados:** Através de um processo automatizado do sistema, os dados cadastrados do usuário são analisados para serem validados.
* **Exibir mensagem de erro:** Se os dados inseridos pelo usuário são inválidos, uma mensagem de erro é exibida e ele é redirecionado para o preenchimento do formulário.
* **Enviar e-mail de ativação de conta:** Se os dados inseridos pelo usuário são válidos, um e-mail é enviado para o usuário pedindo a ativação da conta através de um processo automatizado do sistema.
* **Receber e-mail de ativação de conta:** O usuário recebe no seu e-mail um link para ativar sua conta.
* **Confirmar ativação de conta:** Através da interface do sistema, o usuário confirma a ativação de sua conta.
* **Cadastrar como cliente:** O usuário é cadastrado no sistema como um cliente comum através de um processo automatizado.
* **Cadastrar como Dono de salas:** O usuário é cadastrado no sistema como dono de sala atravSoliés de um processo automatizado.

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

**Solicitação de Login**

| **Campo**       | **Tipo**         | **Restrições**        | **Valor default** |
| ---             | ---              | ---                   | ---               |
| email           | Caixa de Texto   | formato de e-mail     | ---               |
| senha           | Caixa de Texto   | mínimo de 8 caracteres| ---               |

| **Comandos**         |  **Destino**                    | **Tipo** |
| ---                  | ---                             | ---      |
| Fazer Login          | Envio da solicitação ao sistema | default  |


**Preencher formulário de cadastro**

| **Campo**       | **Tipo**         | **Restrições**         | **Valor default** |
| ---             | ---              | ---                    | ---               |
| Nome Completo   | Caixa de Texto   |                        | ---               |
| email           | Caixa de Texto   | formato de e-mail      | ---               |
| senha           | Caixa de Texto   | mínimo de 8 caracteres | ---               |
| confirmar senha | Caixa de Texto   | igual a senha inserida | ---               |
| cadastrar como  | Seleção Única    | required               | ---               |

| **Comandos**         |  **Destino**                      | **Tipo** |
| ---                  | ---                               | ---      |
| Cadastrar            | Envio da solicitação ao sistema   | default  | 







                                                                 
