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
values  ('No'),
        ('Yes'),
        ('Yes, within past year'),
        ('Yes, more than year ago'),
        ('Unknown');

-- demographic combo tables

create table adrc.combo_demographic_sex_at_birth
(
    id   serial
        primary key,
    enum varchar(255)
        constraint combo_demographic_sex_at_birth_enum
            unique
);

alter table adrc.combo_demographic_sex_at_birth
    owner to "adrc-admin";

insert into adrc.combo_demographic_sex_at_birth (id, enum)
values  (1, 'Male'),
        (2, 'Female')
        (3, 'Don''t know')
        (4, 'Prefer not to answer');

create table adrc.combo_demographic_gender
(
    id   serial
        primary key,
    enum varchar(255)
        constraint combo_demographic_gender_enum
            unique
);

alter table adrc.combo_demographic_gender
    owner to "adrc-admin";

insert into adrc.combo_demographic_gender (id, enum)
values  (1, 'Man'),
        (2, 'Woman'),
        (3, 'Transgender man'),
        (4, 'Transgender woman'),
        (5, 'Non-binary/genderqueer'),
        (6, 'Two-Spirit (if you are AIAN)'),
        (7, 'I use a different term (SPECIFY)'),
        (8, 'Don''t know '),
        (9, 'Prefer not to answer');


create table adrc.combo_demographic_marital_status
(
    id   serial
        primary key,
    enum varchar(255)
        constraint combo_demographic_marital_status_enum
            unique
);

alter table adrc.combo_demographic_marital_status
    owner to "adrc-admin";

insert into adrc.combo_demographic_marital_status (id, enum)
values  (2, 'Married'),
        (3, 'Divorced'),
        (4, 'Separated'),
        (5, 'Widowed'),
        (7, 'Never married'),
        (8, 'Living as married'),
        (9, 'Other'),
        (10, 'Unknown');


create table adrc.combo_demographic_handedness
(
    id   serial
        primary key,
    enum varchar(255)
        constraint combo_demographic_handedness_enum
            unique
);

alter table adrc.combo_demographic_handedness
    owner to "adrc-admin";

insert into adrc.combo_demographic_handedness (id, enum)
values  (1, 'Right Handed'),
        (2, 'Left Handed'),
        (3, 'Ambidextrous');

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

insert into adrc.combo_yes_no_unknown (enum)
values  ('No'),
        ('Yes'),
        ('Unknown');

create table adrc.combo_demographic_race
(
    id   serial
        primary key,
    enum varchar(255)
        constraint combo_demographic_race_enum
            unique
);

alter table adrc.combo_demographic_race
    owner to "adrc-admin";

insert into adrc.combo_demographic_race (id, enum)
values  (1, 'White'),
        (2, 'Black or African American'),
        (3, 'American Indian or Alaska Native'),
        (4, 'Native Hawaiian or other Pacific Islander'),
        (5, 'Asian'),
        (50, 'Other'),
        (99, 'Unknown');


create table adrc.combo_yes_no_decline
(
    id   serial
        primary key,
    enum varchar(255)
        constraint combo_yes_no_decline_enum
            unique
);

alter table adrc.combo_yes_no_decline
    owner to "adrc-admin";

insert into adrc.combo_yes_no_decline (id, enum)
values  (0, 'No'),
        (1, 'Yes'),
        (2, 'Decline to State');


create table adrc.combo_demographic_country_origin
(
    id   serial
        primary key,
    enum varchar(255)
        constraint combo_demographic_country_origin_enum
            unique
);

alter table adrc.combo_demographic_country_origin
    owner to "adrc-admin";

insert into adrc.combo_demographic_country_origin (id, enum)
values  (1, 'Mexican/Chicano/Mexican-American'),
        (2, 'Puerto Rican'),
        (3, 'Cuban'),
        (4, 'Dominican'),
        (5, 'Central American'),
        (6, 'South American'),
        (7, 'Other'),
        (8, 'Portuguese');


create table adrc.combo_yes_no_maybe
(
    id   serial
        primary key,
    enum varchar(255)
        constraint combo_yes_no_maybe_enum
            unique
);

alter table adrc.combo_yes_no_maybe
    owner to "adrc-admin";

insert into adrc.combo_yes_no_maybe (id, enum)
values  (0, 'No'),
        (1, 'Yes'),
        (3, 'Maybe'),
        (4, 'Unknown');


create table adrc.combo_yes_unknown
(
    id   serial
        primary key,
    enum varchar(255)
        constraint combo_yes_unknown_enum
            unique
);

alter table adrc.combo_yes_unknown
    owner to "adrc-admin";

insert into adrc.combo_yes_unknown (id, enum)
values  (1, 'Yes'),
        (9, 'Unknown');


create table adrc.combo_demographic_language
(
    id   serial
        primary key,
    enum varchar(255)
        constraint combo_demographic_language_enum
            unique
);

alter table adrc.combo_demographic_language
    owner to "adrc-admin";

insert into adrc.combo_demographic_language (id, enum)
values  (1, 'English'),
        (2, 'Spanish'),
        (3, 'English and Spanish - Bot'),
        (4, 'French'),
        (5, 'German'),
        (6, 'Chinese'),
        (7, 'Japanese'),
        (8, 'Tagalog'),
        (9, 'Italian'),
        (10, 'Russian'),
        (12, 'Vietnamese'),
        (13, 'Korean'),
        (14, 'Polish'),
        (15, 'Farsi'),
        (16, 'Czech'),
        (17, 'Arabic'),
        (18, 'Ilacano'),
        (19, 'Other'),
        (20, 'Samoan'),
        (21, 'Swiss'),
        (22, 'Norwegian'),
        (23, 'Croatian'),
        (24, 'Gujarata');


create table adrc.combo_subject_contact_type
(
    id   serial
        primary key,
    enum varchar(255)
        constraint combo_subject_contact_type_enum
            unique
);

alter table adrc.combo_subject_contact_type
    owner to "adrc-admin";

insert into adrc.combo_subject_contact_type (id, enum)
values  (1, 'Subject'),
        (2, 'Informant'),
        (3, 'Next of Kin'),
        (4, 'Facility');


create table adrc.combo_demographic_language_degree
(
    id   serial
        primary key,
    enum varchar(255)
        constraint combo_demographic_language_degree_enum
            unique
);

alter table adrc.combo_demographic_language_degree
    owner to "adrc-admin";

insert into adrc.combo_demographic_language_degree (id, enum)
values  (1, 'Almost None'),
        (2, 'Very Poor'),
        (3, 'Fair'),
        (4, 'Functional'),
        (5, 'Good'),
        (6, 'Very Good'),
        (7, 'Like Native'),
        (8, 'Unknown');
