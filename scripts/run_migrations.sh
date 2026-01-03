#!/bin/bash
DB_URL=$1
if [ -z "$DB_URL" ]; then
  echo "Usage: $0 postgres://user:pass@host:5432/dbname"
  exit 1
fi
for f in migrations/*.sql; do
  echo "Applying $f"
  psql "$DB_URL" -f "$f"
done
