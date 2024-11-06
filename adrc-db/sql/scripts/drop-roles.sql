DO
$$
DECLARE
    r RECORD;
BEGIN
    FOR r IN
        SELECT rolname FROM pg_roles WHERE rolname LIKE 'role_%'
    LOOP
        -- Drop the role after reassigning its objects
        EXECUTE format('DROP OWNED BY %I;', r.rolname);
        EXECUTE format('DROP ROLE IF EXISTS %I;', r.rolname);
    END LOOP;
END
$$;
