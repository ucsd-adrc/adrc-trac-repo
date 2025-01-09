-- NOT COMPLETED (NEED TO MATCH COLUMN NAMES IN TABLES, ALSO CHECK AGAINST SQL INJECTION)

-- reference: https://stackoverflow.com/questions/15266345/loop-on-tables-with-pl-pgsql-in-postgres-9-0
DO
$$
DECLARE
    rec record;
BEGIN
    FOR rec IN
        SELECT *
        FROM pg_tables
        WHERE schemaname = 'migration'
        ORDER BY tablename
    LOOP
        EXECUTE 'IF (EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES 
        WHERE TABLE_SCHEMA = '' migration '' 
        AND TABLE_NAME = ''' 
        || quote_ident(rec.tablename)
        || ''') AND EXISTS (SELECT * FROM INFORMATION_SCHEMA.TABLES
        WHERE TABLE_SCHEMA = ''adrc'' 
        AND TABLE_NAME = '''
        || quote_ident(rec.tablename)
        || ''')) THEN 
        MERGE INTO adrc.'
        || quote_ident(rec.tablename)
        || ' t
        USING migration.'
        || quote_ident(rec.tablename)
        || ' s
            ON s.id = t.id
        WHEN MATCHED THEN
            UPDATE SET
                id = s.id,
                enum = s.enum
        WHEN NOT MATCHED THEN
            INSERT
                (
                    id,
                    enum
                )
            VALUES
            (
                s.id,
                s.enum
            );
        END IF;'
    END LOOP
END
$$;