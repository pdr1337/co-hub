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
