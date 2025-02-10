INSERT INTO adrc.tbl_aduser (
    aduser,
    auth_level,
    authorized_protocol_ids,
    postgres_username
)
VALUES (
    'Jo',
    'admin',
    ARRAY[1, 2, 3],
    'adrc_user'
), (
    'Jonathan',
    NULL,
    ARRAY[5],
    'adrc_user'
), (
    'somemail',
    'staff',
    NULL,
    'adrc_user'
), (
    'e1flastname',
    'admin',
    NULL,
    'e1flastname'
), (
    'e2flastname',
    'affiliate',
    ARRAY[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
    'e2flastname'
), (
    'adrc_user',
    'admin',
    NULL,
    'adrc_user'
)
