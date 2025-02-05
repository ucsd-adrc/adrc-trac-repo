CREATE OR REPLACE VIEW adrc.qry_scheduling_hispanic AS (
    WITH longitudinal_protocol_participants AS (
        SELECT *
        FROM adrc.tbl_subject_referred
        WHERE protocol_id = 55
    )

    SELECT
        a.id AS subject_rec_id,
        a.adrc_long_id,
        a.last_name AS "Partic Last Name",
        a.first_name AS "Partic First Name",
        b.street1 AS "Part Address",
        b.city
        || ', '
        || b.state
        || ' '
        || b.zip AS "Part City St Zip",
        b.home AS "Part Phone",
        e.yr_in_study_nursing AS "Max Yr",
        e.exam_date AS "Last Seen",
        e.psych_date AS "Last Psych Date",
        f.exam_date AS "Initial Visit Dat",
        date_part('month', f.exam_date) AS "Month",
        c.ifname || ' ' || c.ilname AS "Inf Name",
        c.irelation AS "Inf Relat",
        c.ihome AS "Inf H tel",
        c.iwork AS "Inf W ph",
        c.imobile AS "Inf cell",
        d.nlname AS "NOK Name",
        d.nrelation AS "NOK Rel",
        d.nhome AS "NOK H tel",
        d.nmobile AS "NOK cell",
        a.dob,
        extract(YEAR FROM age(current_date, a.dob)) + 1 AS "Currentage",
        55 AS protocol_id,
        g.subject_referred_status_combo,
        e.nurse AS "MaxOfNurse"
    FROM
        (
                (
                        (
                            adrc.tbl_subject a
                            LEFT JOIN
                                (
                                    adrc.qry_subject_contacts_subjects b
                                    LEFT JOIN adrc.qry_subject_contacts_informants c ON b.subject_id = c.subject_rec_id
                                )
                                ON a.id = b.subject_id
                        )
                    LEFT JOIN adrc.qry_subject_contacts_nok d ON a.id = d.subject_rec_id
                )
            LEFT JOIN adrc.qry_last_visit e ON a.id = e.subject_id
        )
    LEFT JOIN adrc.qry_first_visit f ON a.id = f.id
    LEFT JOIN longitudinal_protocol_participants g ON a.id = g.subject_id
    WHERE (a.adrc_long_id >= 6000) AND (a.adrc_long_id < 9000) AND (g.subject_referred_status_combo = 'ENROLLED/CONSENTED')
    ORDER BY date_part('month', f.exam_date)
);
