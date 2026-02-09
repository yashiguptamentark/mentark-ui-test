#!/bin/bash

# Mentark Diagnostics - Database Setup Script
# This script creates the database and runs all migrations

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Database configuration (modify as needed)
DB_NAME="${DB_NAME:-mentark_diagnostics}"
DB_USER="${DB_USER:-postgres}"
DB_HOST="${DB_HOST:-localhost}"
DB_PORT="${DB_PORT:-5432}"

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}Mentark Diagnostics - Database Setup${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""

# Check if psql is available
if ! command -v psql &> /dev/null; then
    echo -e "${RED}Error: psql command not found. Please install PostgreSQL client.${NC}"
    exit 1
fi

# Prompt for database password if not set
if [ -z "$DB_PASSWORD" ]; then
    echo -e "${YELLOW}Enter PostgreSQL password for user '$DB_USER':${NC}"
    read -s DB_PASSWORD
    export PGPASSWORD=$DB_PASSWORD
fi

echo -e "${YELLOW}Creating database '$DB_NAME' if it doesn't exist...${NC}"
psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d postgres -c "CREATE DATABASE $DB_NAME;" 2>/dev/null || echo "Database already exists or error occurred (this is OK)"

echo -e "${YELLOW}Running schema migration...${NC}"
psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -f "$(dirname "$0")/schema.sql"

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Database schema created successfully!${NC}"
    echo ""
    echo -e "${GREEN}Tables created:${NC}"
    psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" -c "\dt" | grep -E "users|diagnostic"
else
    echo -e "${RED}✗ Error creating database schema${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}Setup complete!${NC}"

