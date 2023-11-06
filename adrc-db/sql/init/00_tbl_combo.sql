create schema if not exists adrc;
create table adrc.combo_facilitating_program
(
    id   serial
        constraint combo_facilitating_program_pk
            primary key,
    enum varchar(255)
        constraint combo_facilitating_program_enum
            unique
);

alter table adrc.combo_facilitating_program
    owner to "adrc-admin";


insert into adrc.combo_facilitating_program (id, enum)
values  (7, 'MAP'),
        (1, 'Meet and Greet'),
        (4, 'Memory Screening - La Jolla'),
        (5, 'Memory Screening - Off Site'),
        (2, 'QOL-activity program'),
        (3, 'QOL-support group'),
        (6, 'SMART'),
        (8, 'UCSD Memory Clinic');

create table adrc.combo_funding_src
(
    id   serial
        primary key,
    enum varchar(255)
        constraint combo_funding_src_enum
            unique
);

alter table adrc.combo_funding_src
    owner to "adrc-admin";

insert into adrc.combo_funding_src (id, enum)
values  (1, 'ADCS'),
        (2, 'ADRC pilot'),
        (3, 'ADRC Pilot Award'),
        (4, 'Alzheimer''s Association'),
        (5, 'Avanir pharma'),
        (6, 'CHIME grant'),
        (7, 'CIRM'),
        (8, 'K24 grant'),
        (9, 'Merck'),
        (10, 'MJFF'),
        (11, 'NIA'),
        (12, 'NIA R01'),
        (13, 'NIARO1'),
        (14, 'NIH'),
        (15, 'NIH-NIA'),
        (16, 'NIH/ADCS'),
        (17, 'NIH/NIA'),
        (18, 'NIH/NIDCD'),
        (19, 'NIMH'),
        (20, 'NINDS'),
        (21, 'NINDS-Cleveland clinic'),
        (22, 'private donor'),
        (23, 'siddell kagan foundation'),
        (24, 'state of CA Public Health'),
        (25, 'Teva Pharmaceuticals'),
        (26, 'UCSD CTRI'),
        (27, 'UCSD MEG Center RADMEG1'),
        (28, 'UCSD-LJI Program in Immunology Grant'),
        (29, 'UCSF'),
        (30, 'VA Clinical Science R&D'),
        (31, 'VA Merit'),
        (32, 'VERASCI'),
        (33, 'Veterans Affairs'),
        (34, 'Vivoryon Therapeutics');


-- auto-generated definition
create table adrc.combo_protocol_status
(
    id   serial
        primary key,
    enum varchar(255)
        constraint combo_protocol_status_enum
            unique
);

alter table adrc.combo_protocol_status
    owner to "adrc-admin";


insert into adrc.combo_protocol_status (id, enum)
values  (1, 'Active'),
        (2, 'Closed'),
        (3, 'Pending');


-- auto-generated definition
create table adrc.combo_referral_src
(
    id   serial
        constraint combo_referral_src_pk
            primary key,
    enum varchar(255)
        constraint combo_referral_src_enum
            unique
);

alter table adrc.combo_referral_src
    owner to "adrc-admin";

insert into adrc.combo_referral_src (id, enum)
values  (3, 'ADRC Media (e.g. Website, Social Media, Newsletter, Ad)'),
        (6, 'ADRC Paricipant'),
        (5, 'Community Event (e.g., Memory Screening Day, Health Fair, Education Program)'),
        (2, 'Health Association (e.g., Alzheimer''s Association, Alzheimer''s San Diego, Southern Caregiver Resource Center)'),
        (1, 'Health Care Provider'),
        (4, 'non-ADRC Media (e.g. TV, newspaper, radio)'),
        (10, 'Other'),
        (8, 'Other Research Study'),
        (7, 'Promotores'),
        (9, 'Refresh Outreach'),
        (11, 'Resource Referral Request');

create table adrc.combo_referred_status
(
    id   serial
        constraint combo_referred_status_pk
            primary key,
    enum varchar(255)
        constraint combo_referred_status_enum
            unique
);

alter table adrc.combo_referred_status
    owner to "adrc-admin";

insert into adrc.combo_referred_status (id, enum)
values  (1, 'Accepted'),
        (8, 'Completed'),
        (4, 'Declined'),
        (6, 'Enrolled'),
        (3, 'Excluded'),
        (2, 'Pending'),
        (5, 'Referred'),
        (9, 'Scheduled'),
        (10, 'ScreenFail'),
        (7, 'Unknown');


create table adrc.combo_scanner_type
(
    id   serial
        primary key,
    enum varchar(255)
        constraint combo_scanner_type_enum
            unique
);

alter table adrc.combo_scanner_type
    owner to "adrc-admin";

insert into adrc.combo_scanner_type (id, enum)
values  (1, '1.5'),
        (2, '3T');


create table adrc.combo_subject_language
(
    id   serial
        primary key,
    enum varchar(255)
        constraint combo_subject_language_enum
            unique
);

alter table adrc.combo_subject_language
    owner to "adrc-admin";

insert into adrc.combo_subject_language (id, enum)
values  (3, 'Bilingual (English + Spanish)'),
        (1, 'English Only'),
        (2, 'Spanish Only');

-- for tbl_subject_medical
create table adrc.combo_yes_no_med_hx
(
    id   serial
        constraint combo_yes_no_med_hx_pk
            primary key,
    enum varchar(255)
        constraint combo_yes_no_med_hx_enum
            unique
);

alter table adrc.combo_yes_no_med_hx
    owner to "adrc-admin";

insert into adrc.combo_yes_no_med_hx (id, enum)
values  (0, 'No'),
        (1, 'Yes'),
        (2, 'Yes, within past year'),
        (3, 'Yes, more than year ago'),
        (9, 'Unknown');

create table adrc.combo_yes_no_unknown
(
    id   serial
        constraint combo_yes_no_unknown_pk
            primary key,
    enum varchar(255)
        constraint combo_yes_no_unknown_enum
            unique
);

alter table adrc.combo_yes_no_unknown
    owner to "adrc-admin";

insert into adrc.combo_yes_no_unknown (id, enum)
values  (0, 'No'),
        (1, 'Yes'),
        (9, 'Unknown');

create table adrc.Tbl_ComboDx
(
    id   serial
        constraint Tbl_ComboDx_pk
            primary key,
    enum varchar(255)
        constraint Tbl_ComboDx_enum
            unique
);

alter table adrc.Tbl_ComboDx
    owner to "adrc-admin";

insert into adrc.Tbl_ComboDx (id, enum)
values  (1, 'Prob AD'),
        (4, 'CBDG'),
        (5, 'Posterior Cortical Atrophy'),
        (7, 'FTD'),
        (8, 'LBD'),
        (9, 'PD'),
        (10, 'PPA'),
        (11, 'Vascular Dementia'),
        (13, 'Dementia (unspecified)'),
        (14, 'MCI'),
        (15, 'Possible Decline'),
        (17, 'Likely Decline'),
        (20, 'Depression'),
        (21, 'Normal'),
        (22, 'Other'),
        (23, 'Down Syndrome');

create table adrc.combo_subject_fam_relation
(
    id   serial
        constraint combo_subject_fam_relation_pk
            primary key,
    enum varchar(255)
        constraint combo_subject_fam_relation_enum
            unique
);

alter table adrc.combo_subject_fam_relation
    owner to "adrc-admin";

insert into adrc.combo_subject_fam_relation (id, enum)
values  (0, 'Mother'),
        (1, 'Father'),
        (2, 'Maternal Grandmother'),
        (3, 'Maternal Grandfather'),
        (4, 'Paternal Grandmother'),
        (5, 'Paternal Grandfather'),
        (6, 'Sibling'),
        (7, 'Maternal aunt'),
        (8, 'Maternal uncle'),
        (9, 'Paternal aunt'),
        (10, 'Paternal uncle');

create table adrc.combo_subject_ageon
(
    id   serial
        constraint combo_subject_ageon_pk
            primary key,
    enum varchar(255)
        constraint combo_subject_ageon_enum
            unique
);

alter table adrc.combo_subject_ageon
    owner to "adrc-admin";

insert into adrc.combo_subject_ageon (id, enum)
values  (0, '40''s'),
        (1, '50''s'),
        (2, '60''s'),
        (3, '70''s'),
        (4, '80''s'),
        (5, '90''s');