DO
$$
DECLARE
    r RECORD;
BEGIN
    -- Loop through each group whose name matches the pattern 'group_%'
    FOR r IN
        SELECT groname AS groupname
        FROM pg_group
        WHERE groname LIKE 'group_%'
    LOOP
        BEGIN
            -- Drop all objects owned by the group, cascading to dependent objects, and role
            EXECUTE format('DROP OWNED BY %I CASCADE;', r.groupname);
            EXECUTE format('DROP ROLE IF EXISTS %I;', r.groupname);
        END;
    END LOOP;
END
$$;
