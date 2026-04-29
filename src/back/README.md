# CO-Hub Backend

Backend do CO-Hub em `Java 25` com `Spring Boot`, `MariaDB`, `JPA/Hibernate`, `Flyway`, `Spring Security` e `JWT`.

## Auth implementado

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/users/me`

## Variaveis de ambiente

```env
SPRING_PROFILES_ACTIVE=prod
SERVER_PORT=8080
DB_HOST=localhost
DB_PORT=3306
DB_NAME=cohub
DB_USER=cohub_user
DB_PASSWORD=cohub_pass
JWT_SECRET=01234567890123456789012345678901
JWT_EXPIRATION=3600000
```

## Arquivos de configuracao Spring

O backend usa arquivos `application*.properties` do Spring Boot.

Arquivos atuais:

- `src/back/cohubapi/src/main/resources/application.properties`
  - arquivo base do projeto
  - versionado no Git
  - define configuracoes comuns a todos os ambientes
  - por padrao ativa o profile `local`
- `src/back/cohubapi/src/main/resources/application-dev.properties`
  - configuracao de desenvolvimento baseada em variaveis de ambiente
  - versionado no Git
  - util quando alguem quiser rodar com `SPRING_PROFILES_ACTIVE=dev`
- `src/back/cohubapi/src/main/resources/application-prod.properties`
  - configuracao para ambiente produtivo/homologacao
  - versionado no Git
  - espera credenciais por variaveis de ambiente
- `src/back/cohubapi/src/main/resources/application-local.properties`
  - configuracao local de cada desenvolvedor
  - nao versionado
  - deve conter credenciais e segredo JWT da maquina local
- `src/back/cohubapi/src/main/resources/application-local.example.properties`
  - modelo versionado
  - serve apenas como exemplo para criar o arquivo local real

## Como o Spring escolhe configuracao

Fluxo atual:

1. Spring sempre carrega `application.properties`
2. esse arquivo ativa `local` por padrao
3. com isso, Spring tambem carrega `application-local.properties`
4. se voce definir `SPRING_PROFILES_ACTIVE=dev` ou `prod`, Spring passa a carregar o profile informado no lugar de `local`

Resumo pratico:

- desenvolvimento local comum: usa `application.properties` + `application-local.properties`
- desenvolvimento com variaveis de ambiente: usa `application.properties` + `application-dev.properties`
- producao/homologacao: usa `application.properties` + `application-prod.properties`

## Configuracao local sem script

Para desenvolvimento local, o projeto usa por padrao o perfil `local`.

Arquivo local esperado:
- `src/back/cohubapi/src/main/resources/application-local.properties`
- modelo versionado: `src/back/cohubapi/src/main/resources/application-local.example.properties`

Esse arquivo fica fora do Git e pode guardar configuracao local de:
- datasource MariaDB
- segredo JWT
- expiração do token

Com isso, basta subir o banco e rodar o backend, sem `export` ou `source`.

Fluxo sugerido:
1. copiar `application-local.example.properties`
2. criar `application-local.properties`
3. ajustar segredo JWT e credenciais locais

Exemplo:

```bash
cp src/back/cohubapi/src/main/resources/application-local.example.properties \
   src/back/cohubapi/src/main/resources/application-local.properties
```

Depois, edite `application-local.properties` com os valores da sua maquina.

## Quando usar cada arquivo

Use `application.properties`:
- para defaults globais do projeto
- para configuracoes que valem em qualquer ambiente

Use `application-local.properties`:
- para desenvolvimento local
- para credenciais locais
- para segredos que nao devem entrar no Git

Use `application-local.example.properties`:
- como molde para novos devs
- como documentacao do formato esperado

Use `application-dev.properties`:
- quando quiser rodar o backend usando variaveis de ambiente em vez de arquivo local
- exemplo:

```bash
SPRING_PROFILES_ACTIVE=dev mvn spring-boot:run
```

Use `application-prod.properties`:
- em deploy
- com variaveis de ambiente reais do servidor
- nunca com segredo hardcoded em repositorio

## Subir banco local

No diretório [`src/back/cohubapi`](/Users/guilhermefaglioni/Documents/Development/Eng%20Software/S2/TI2/plf-es-2026-1-ti2-1372100-co-hub/src/back/cohubapi):

```bash
docker compose up -d
```

## Rodar backend

No diretório [`src/back/cohubapi`](/Users/guilhermefaglioni/Documents/Development/Eng%20Software/S2/TI2/plf-es-2026-1-ti2-1372100-co-hub/src/back/cohubapi):

```bash
mvn spring-boot:run
```

## Rodar testes

```bash
mvn test
```

## Notes

- migration inicial: `src/main/resources/db/migration/V1__create_usuarios_table.sql`
- coleção Postman: `postman/cohub-auth.postman_collection.json`
- `logout` inicial é stateless; revogação server-side de token fica como evolução futura
