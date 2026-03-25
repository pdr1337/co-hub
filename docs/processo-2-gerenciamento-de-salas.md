### 3.3.2 Processo 2 – Gerenciamento de salas

O processo pode ser melhorado com a implementação de filtros e busca de salas, permitindo localizar por critérios como capacidade, preço e recursos, tornando a gestão mais rápida e eficiente. No modelo BPMN, o fluxo inicia com o dono acessando o sistema, escolhendo a ação (cadastrar, visualizar, editar ou excluir), executando a operação correspondente (preenchendo, alterando ou removendo dados) e finalizando com a exibição das salas, agora com possibilidade de filtragem e busca.

![Exemplo de um Modelo BPMN do PROCESSO 2](images/processodois.jpeg "Modelo BPMN do Processo 2.")


#### Detalhamento das atividades

_* **Visualizar salas cadastradas:** Através da interface do sistema, o usuário visualiza a lista de salas cadastradas no coworking.

_* **Selecionar ação:** O usuário escolhe entre cadastrar, editar ou excluir uma sala.

_* **Cadastrar sala:** O usuário preenche os dados da sala e confirma o cadastro.

_* **Adicionar recursos:** O usuário pode adicionar recursos à sala informando nome, quantidade e valor.

_* **Editar sala:** O usuário altera os dados de uma sala existente e salva as alterações.

_* **Editar recursos:** O usuário atualiza os recursos vinculados à sala.

_* **Excluir sala:** O usuário solicita a exclusão de uma sala.

_* **Confirmar exclusão:** O sistema solicita confirmação antes de excluir a sala.

_* **Cancelar operação:** O usuário pode cancelar qualquer ação e retornar à listagem.

_* **Atualizar listagem:** O sistema atualiza a lista após qualquer operação.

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


**Consultar Recursos**

| **Campo**       | **Tipo**         | **Restrições** | **Valor default** |
| ---             | ---              | ---            | ---               |
| pesquisa        | caixa de texto   | opicioal       | vazio             |

| **Comandos**         |  **Destino**                   | **Tipo** |
| ---                  | ---                            | ---      |
| cadastrar nova sala  | Cadastrar sala                 | default  |
| editar               | Editar sala                    | default  |
| excluir              | Confirmar exclusão             | default  |
| visualizar           | Visualizar detalhes            | default  |

![Wireframe Consultar Recursos](images/wireframe-consultar-recursos-processo02.jpeg "Wireframe Consultar Usuário.")


**Cadastrar sala**

| **Campo**       | **Tipo**         | **Restrições**                  | **Valor default** |
| ---             | ---              | ---                             | ---               |
|nome da sala     | Caixa de texto   | obrigatório                     | vazio             |
| capacidade      | Número           | obrigatório, maior que 0        | vazio             |
| tipo de sala    | Seleção única    | obrigatório                     | vazio             |
| rua/complemento | Caixa de texto   | opcional                        | vazio             |
| bairro          | Caixa de texto   | opcional                        | vazio             |
| cidade          | Caixa de texto   | opcional                        | vazio             |
| valor           | Número           | obrigatório, maior ou igual a 0 | 0                 |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| adicionar recursos   | Cadastrar recurso adicional    | default           |
| cadastrar            | Visualizar salas               | default           |
| cancelar             | Visualizar salas               | cancel            |

![Wireframe Consultar Usuário](images/wireframe-cadastrar-sala-processo02.jpeg "Wireframe Consultar Usuário.")


**Cadastrar recurso adicional**

| **Campo**       | **Tipo**         | **Restrições**                  | **Valor default** |
| ---             | ---              | ---                             | ---               |
| nome do recurso | Caixa de texto   | obrigatório                     | vazio             |
| quantidade      | Número           | obrigatório, maior que 0        | 1                 |
| valor           | Número           | obrigatório, maior ou igual a 0 | 0                 |

| **Comandos**         |  **Destino**                   | **Tipo**          |
| ---                  | ---                            | ---               |
| cadastrar            | Cadastrar sala                 | default           |
| cancelar             | Cadastrar sala                 | cancel            |

![Wireframe Consultar Usuário](images/wireframe-cadastrar-recurso-adicional-processo02.jpeg "Wireframe Consultar Usuário.")


**Editar sala**

| **Campo**          | **Tipo**         | **Restrições** | **Valor default** |
| ---                | ---              | ---            | ---               |
| nome da sala       | Caixa de texto   | obrigatório    | valor existente   |
| capacidade         | Número           | obrigatório    | valor existente   |
| tipo de sala       | Seleção única    | obrigatório    | valor existente   |
| rua/complemento    | Caixa de texto   | opcional       | valor existente   |
| bairro             | Caixa de texto   | opcional       | valor existente   |
| cidade             | Caixa de texto   | opcional       | valor existente   |
| valor              | Número           | obrigatório    | valor existente   |
| recursos           | Seleção múltipla | opcional       | valor existente   |
| valor recursos     | Número           | obrigatório    | valor existente   |
| quantidade recursos| Número           | obrigatório    | valor existente   |

| **Comandos**           |  **Destino**                   | **Tipo**          |
| ---                    | ---                            | ---               |
| editar recursos        | Editar recursos                | default           | 
| adicionar novo recurso | Editar sala e recursos         | default           | 
| confirmar              | Visualizar salas               | default           | 
| cancelar               | Visualizar salas               | cancel            |

![Wireframe Consultar Usuário](images/wireframe-editar-sala-processo02.jpeg "Wireframe Consultar Usuário.")
 

 **Confirmar exlusão**

| **Campo**       | **Tipo**         | **Restrições**             | **Valor default**  |
| ---             | ---              | ---                        | ---                |
| mensagem        | Área de texto    | somente leitura            | "Você tem certeza que deseja excluir a sala? |

| **Comandos**           |  **Destino**                   | **Tipo**          |
| ---                    | ---                            | ---               |
| confirmar              | Visualizar salas               | default           |
| cancelar               | Visualizar salas               | cancel            |

![Wireframe Consultar Usuário](images/wireframe-confirmar-exclusao-sala-processo02.jpeg "Wireframe Consultar Usuário.")