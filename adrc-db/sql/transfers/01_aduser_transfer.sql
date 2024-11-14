INSERT INTO adrc.tbl_aduser (
    aduser,
    auth_level,
    authorized_protocol_ids
)
VALUES (
    'Jo',
    'admin',
    ARRAY[1, 2, 3]
), (
    'Jonathan',
    NULL,
    ARRAY[5]
), (
    'somemail',
    'staff',
    NULL
), (
    'e1flastname',
    'admin',
    NULL
), (
    'e2flastname',
    'affiliate',
    ARRAY[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
)
