-- Generic function to GRANT select on all views in the ADRC schema
-- PARAM: group_name to specify which role/user to apply the permissions to
CREATE OR REPLACE FUNCTION adrc.grant_select_on_current_adrc_views(group_name text)
RETURNS integer AS
$$
DECLARE
    qry_name text;
    qry_count integer := 0;
BEGIN
    -- Loop through all views in the adrc schema
    FOR qry_name IN
        SELECT viewname
        FROM pg_views
        WHERE schemaname = 'adrc'
    LOOP
        -- Dynamically grant SELECT privilege on each view in the adrc schema
        EXECUTE format('GRANT SELECT ON adrc.%I TO %I;', qry_name, group_name);

        qry_count := qry_count + 1;
    END LOOP;

    RETURN qry_count;
END;
$$ LANGUAGE plpgsql;

-- Generic function to GRANT ALL on all combo_ tables in the ADRC schema
-- PARAM: group_name to specify which role/user to apply the permissions to
CREATE OR REPLACE FUNCTION adrc.grant_all_on_current_adrc_combos(group_name text)
RETURNS integer AS
$$
DECLARE
    tbl_name text;
    qry_count integer := 0;
BEGIN
    -- Loop through all tables that match the pattern 'combo_%' in the adrc schema
    FOR tbl_name IN
        SELECT tablename
        FROM pg_tables
        WHERE schemaname = 'adrc' AND tablename LIKE 'combo_%'
    LOOP
        -- Dynamically grant privileges to the role_combo_modifier for each matching table in the adrc schema
        EXECUTE format('GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE adrc.%I TO %I;', tbl_name, group_name);

        qry_count := qry_count + 1;
    END LOOP;

    RETURN qry_count;
END;
$$ LANGUAGE plpgsql;
