#!/bin/bash
set -e

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    -- 1. Cria o usuário de testes com senha
    CREATE USER ${DB_USER_TEST} WITH PASSWORD '${DB_PASSWORD_TEST}';

    -- 2. Cria o banco de testes tendo o usuário como dono
    CREATE DATABASE ${DB_TEST_NAME} OWNER ${DB_USER_TEST};
EOSQL

# 3. Conecta no banco recém-criado para garantir permissões no schema public (PostgreSQL 15+)
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "${DB_TEST_NAME}" <<-EOSQL
    GRANT ALL PRIVILEGES ON SCHEMA public TO ${DB_USER_TEST};
    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO ${DB_USER_TEST};
    ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO ${DB_USER_TEST};
EOSQL
