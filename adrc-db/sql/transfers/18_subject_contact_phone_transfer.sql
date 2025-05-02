WITH
A AS (
    SELECT
        "newcontactinfo_rec_id",
        CASE
            -- If there is a "preferred_phone", set to value (if not-null)
            WHEN
                ("subject_contact_preferred_phone" = 'Home')
                AND ("subject_contact_tel_home" IS NOT NULL)
                THEN "subject_contact_tel_home"
            WHEN
                ("subject_contact_preferred_phone" = 'Work')
                AND ("subject_contact_tel_work" IS NOT NULL)
                THEN "subject_contact_tel_work"
            WHEN
                ("subject_contact_preferred_phone" = 'Mobile')
                AND ("subject_contact_tel_mobile" IS NOT NULL)
                THEN "subject_contact_tel_mobile"
            WHEN
                ("subject_contact_preferred_phone" = 'Other')
                AND ("subject_contact_tel_fax" IS NOT NULL)
                THEN "subject_contact_tel_fax"
            -- If no "preferred_phone", prioritize home, mobile, other, then work
            WHEN
                ("subject_contact_tel_home" IS NOT NULL)
                THEN "subject_contact_tel_home"
            WHEN
                ("subject_contact_tel_mobile" IS NOT NULL)
                THEN "subject_contact_tel_mobile"
            WHEN
                ("subject_contact_tel_fax" IS NOT NULL)
                THEN "subject_contact_tel_fax"
            WHEN
                ("subject_contact_tel_work" IS NOT NULL)
                THEN "subject_contact_tel_work"
        END AS "phone_primary"
    FROM "transfer"."tbl_subject_contacts"
),

B AS (
    SELECT
        SRC."newcontactinfo_rec_id",
        COALESCE(
            SRC."subject_contact_tel_mobile" = A."phone_primary",
            FALSE
        ) AS "phone_primary_mobile"
    FROM "transfer"."tbl_subject_contacts" AS SRC
    LEFT JOIN A ON SRC."newcontactinfo_rec_id" = A."newcontactinfo_rec_id"
),

C AS (
    SELECT
        SRC."newcontactinfo_rec_id",
        CASE
            -- Set to other phone number that isn't primary if exists,
            -- prioritize mobile, home, other, then work
            WHEN
                SRC."subject_contact_tel_mobile" IS NOT NULL
                AND A."phone_primary" != SRC."subject_contact_tel_mobile"
                THEN SRC."subject_contact_tel_mobile"
            WHEN
                SRC."subject_contact_tel_home" IS NOT NULL
                AND A."phone_primary" != SRC."subject_contact_tel_home"
                THEN SRC."subject_contact_tel_home"
            WHEN
                SRC."subject_contact_tel_fax" IS NOT NULL
                AND A."phone_primary" != SRC."subject_contact_tel_fax"
                THEN SRC."subject_contact_tel_fax"
            ELSE
                SRC."subject_contact_tel_work"
        END AS "phone_alt"
    FROM "transfer"."tbl_subject_contacts" AS SRC
    LEFT JOIN A ON SRC."newcontactinfo_rec_id" = A."newcontactinfo_rec_id"
),

D AS (
    SELECT
        SRC."newcontactinfo_rec_id",
        COALESCE(
            C."phone_alt" = SRC."subject_contact_tel_mobile",
            FALSE
        ) AS "phone_alt_mobile"
    FROM "transfer"."tbl_subject_contacts" AS SRC
    LEFT JOIN C ON SRC."newcontactinfo_rec_id" = C."newcontactinfo_rec_id"
)

UPDATE "adrc"."tbl_subject_contacts" AS "dest"
SET
    "phone_primary" = A."phone_primary",
    "phone_primary_mobile" = B."phone_primary_mobile",
    "phone_alt" = C."phone_alt",
    "phone_alt_mobile" = D."phone_alt_mobile"
FROM A LEFT JOIN B ON A."newcontactinfo_rec_id" = B."newcontactinfo_rec_id"
LEFT JOIN C ON A."newcontactinfo_rec_id" = C."newcontactinfo_rec_id"
LEFT JOIN D ON A."newcontactinfo_rec_id" = D."newcontactinfo_rec_id"
WHERE "dest"."id" = A."newcontactinfo_rec_id";
