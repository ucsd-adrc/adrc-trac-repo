DO
$$
DECLARE
    r RECORD;
BEGIN
    FOR r IN
        SELECT rolname FROM pg_roles WHERE rolname LIKE 'user_%'
    LOOP
        EXECUTE format('DROP USER IF EXISTS %I;', r.rolname);
    END LOOP;
END
$$;
