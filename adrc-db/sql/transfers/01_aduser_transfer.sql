INSERT INTO adrc.tbl_aduser (
    aduser, 
    auth_level,
    authorized_protocol_ids
) 
VALUES (
    'Jo',
    'admin',
    ARRAY [1,2,3]
), (
    'Jonathan',
    NULL,
    ARRAY [5]
), (
    'somemail',
    'staff',
    NULL
);