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


-- demographic combo tables

create table adrc.combo_demographic_sex_at_birth
(
    id   serial
        constraint combo_demographic_sex_at_birth_pk
            primary key,
    enum varchar(255)
        constraint combo_demographic_sex_at_birth_enum
            unique
);

alter table adrc.combo_demographic_sex_at_birth
    owner to "adrc-admin";

insert into adrc.combo_demographic_sex_at_birth (enum)
values  ('Male'),
        ('Female'),
        ('Don''t know '),
        ('Prefer not to answer');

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

insert into adrc.combo_demographic_gender (enum)
values  ('Man'),
        ('Woman'),
        ('Transgender man'),
        ('Transgender woman'),
        ('Non-binary/genderqueer'),
        ('Two-Spirit (if you are AIAN)'),
        ('Don''t know '),
        ('Prefer not to answer');


create table adrc.combo_demographic_marital_status
(
    id   serial
        constraint combo_demographic_marital_status_pk
            primary key,
    enum varchar(255)
        constraint combo_demographic_marital_status_enum
            unique
);

alter table adrc.combo_demographic_marital_status
    owner to "adrc-admin";

insert into adrc.combo_demographic_marital_status (enum)
values  ('Married'),
        ('Divorced'),
        ('Separated'),
        ('Widowed'),
        ('Never married'),
        ('Living as married'),
        ('Other'),
        ('Unknown');


create table adrc.combo_demographic_handedness
(
    id   serial
        constraint combo_demographic_handedness_pk
            primary key,
    enum varchar(255)
        constraint combo_demographic_handedness_enum
            unique
);

alter table adrc.combo_demographic_handedness
    owner to "adrc-admin";

insert into adrc.combo_demographic_handedness (enum)
values  ('Right Handed'),
        ('Left Handed'),
        ('Ambidextrous');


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
        constraint combo_demographic_race_pk
            primary key,
    enum varchar(255)
        constraint combo_demographic_race_enum
            unique
);

alter table adrc.combo_demographic_race
    owner to "adrc-admin";

insert into adrc.combo_demographic_race (enum)
values  ('White'),
        ('Black or African American'),
        ('American Indian or Alaska Native'),
        ('Native Hawaiian or other Pacific Islander'),
        ('Asian'),
        ('Other'),
        ('Unknown');


create table adrc.combo_yes_no_decline
(
    id   serial
        constraint combo_yes_no_decline_pk
            primary key,
    enum varchar(255)
        constraint combo_yes_no_decline_enum
            unique
);

alter table adrc.combo_yes_no_decline
    owner to "adrc-admin";

insert into adrc.combo_yes_no_decline (enum)
values  ('No'),
        ('Yes'),
        ('Decline to State');


create table adrc.combo_demographic_country_origin
(
    id   serial
        constraint combo_demographic_country_origin_pk
            primary key,
    enum varchar(255)
        constraint combo_demographic_country_origin_enum
            unique
);

alter table adrc.combo_demographic_country_origin
    owner to "adrc-admin";

insert into adrc.combo_demographic_country_origin (enum)
values  ('Mexican/Chicano/Mexican-American'),
        ('Puerto Rican'),
        ('Cuban'),
        ('Dominican'),
        ('Central American'),
        ('South American'),
        ('Other'),
        ('Portuguese');


create table adrc.combo_demographic_language
(
    id   serial
        constraint combo_demographic_language_pk
            primary key,
    enum varchar(255)
        constraint combo_demographic_language_enum
            unique
);

alter table adrc.combo_demographic_language
    owner to "adrc-admin";

insert into adrc.combo_demographic_language (enum)
values  ('English'),
        ('Spanish'),
        ('English and Spanish - Bot'),
        ('French'),
        ('German'),
        ('Chinese'),
        ('Japanese'),
        ('Tagalog'),
        ('Italian'),
        ('Russian'),
        ('Vietnamese'),
        ('Korean'),
        ('Polish'),
        ('Farsi'),
        ('Czech'),
        ('Arabic'),
        ('Ilacano'),
        ('Other'),
        ('Samoan'),
        ('Swiss'),
        ('Norwegian'),
        ('Croatian'),
        ('Gujarata');


create table adrc.combo_subject_contact_type
(
    id   serial
        constraint combo_subject_contact_type_pk
            primary key,
    enum varchar(255)
        constraint combo_subject_contact_type_enum
            unique
);

alter table adrc.combo_subject_contact_type
    owner to "adrc-admin";

insert into adrc.combo_subject_contact_type (enum)
values  ('Subject'),
        ('Informant'),
        ('Next of Kin'),
        ('Facility');


create table adrc.combo_demographic_language_degree
(
    id   serial
        constraint combo_demographic_language_degree_pk
            primary key,
    enum varchar(255)
        constraint combo_demographic_language_degree_enum
            unique
);

alter table adrc.combo_demographic_language_degree
    owner to "adrc-admin";

insert into adrc.combo_demographic_language_degree (enum)
values  ('Almost None'),
        ('Very Poor'),
        ('Fair'),
        ('Functional'),
        ('Good'),
        ('Very Good'),
        ('Like Native'),
        ('Unknown');create schema if not exists adrc;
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

insert into adrc.combo_yes_no_med_hx (enum)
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


insert into adrc.combo_demographic_sex_at_birth (enum)
values  ('Male'),
        ('Female'),
        ('Don''t know '),
        ('Prefer not to answer');

create table adrc.combo_demographic_gender
(
    id   serial
        constraint combo_demographic_gender_pk
            primary key,
    enum varchar(255)
        constraint combo_demographic_gender_enum
            unique
);

alter table adrc.combo_demographic_gender
    owner to "adrc-admin";

insert into adrc.combo_demographic_gender (enum)
values  ('Man'),
        ('Woman'),
        ('Transgender man'),
        ('Transgender woman'),
        ('Non-binary/genderqueer'),
        ('Two-Spirit (if you are AIAN)'),
        ('Don''t know '),
        ('Prefer not to answer');

create table adrc.combo_demographic_marital_status
(
    id   serial
        constraint combo_demographic_marital_status_pk
            primary key,
    enum varchar(255)
        constraint combo_demographic_marital_status_enum
            unique
);

alter table adrc.combo_demographic_marital_status
    owner to "adrc-admin";

insert into adrc.combo_demographic_marital_status (enum)
values  ('Married'),
        ('Divorced'),
        ('Separated'),
        ('Widowed'),
        ('Never married'),
        ('Living as married'),
        ('Other'),
        ('Unknown');


create table adrc.combo_demographic_handedness
(
    id   serial
        constraint combo_demographic_handedness_pk
            primary key,
    enum varchar(255)
        constraint combo_demographic_handedness_enum
            unique
);

alter table adrc.combo_demographic_handedness
    owner to "adrc-admin";

insert into adrc.combo_demographic_handedness (enum)
values  ('Right Handed'),
        ('Left Handed'),
        ('Ambidextrous');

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
        constraint combo_demographic_race_pk
            primary key,
    enum varchar(255)
        constraint combo_demographic_race_enum
            unique
);

alter table adrc.combo_demographic_race
    owner to "adrc-admin";

insert into adrc.combo_demographic_race (enum)
values  ('White'),
        ('Black or African American'),
        ('American Indian or Alaska Native'),
        ('Native Hawaiian or other Pacific Islander'),
        ('Asian'),
        ('Other'),
        ('Unknown');


create table adrc.combo_yes_no_decline
(
    id   serial
        constraint combo_yes_no_decline_pk
            primary key,
    enum varchar(255)
        constraint combo_yes_no_decline_enum
            unique
);

alter table adrc.combo_yes_no_decline
    owner to "adrc-admin";

insert into adrc.combo_yes_no_decline (enum)
values  ('No'),
        ('Yes'),
        ('Decline to State');


create table adrc.combo_demographic_country_origin
(
    id   serial
        constraint combo_demographic_country_origin_pk
            primary key,
    enum varchar(255)
        constraint combo_demographic_country_origin_enum
            unique
);

alter table adrc.combo_demographic_country_origin
    owner to "adrc-admin";

insert into adrc.combo_demographic_country_origin (enum)
values  ('Mexican/Chicano/Mexican-American'),
        ('Puerto Rican'),
        ('Cuban'),
        ('Dominican'),
        ('Central American'),
        ('South American'),
        ('Other'),
        ('Portuguese');


create table adrc.combo_demographic_language
(
    id   serial
        constraint combo_demographic_language_pk
            primary key,
    enum varchar(255)
        constraint combo_demographic_language_enum
            unique
);

alter table adrc.combo_demographic_language
    owner to "adrc-admin";

insert into adrc.combo_demographic_language (enum)
values  ('English'),
        ('Spanish'),
        ('English and Spanish - Bot'),
        ('French'),
        ('German'),
        ('Chinese'),
        ('Japanese'),
        ('Tagalog'),
        ('Italian'),
        ('Russian'),
        ('Vietnamese'),
        ('Korean'),
        ('Polish'),
        ('Farsi'),
        ('Czech'),
        ('Arabic'),
        ('Ilacano'),
        ('Other'),
        ('Samoan'),
        ('Swiss'),
        ('Norwegian'),
        ('Croatian'),
        ('Gujarata');


create table adrc.combo_subject_contact_type
(
    id   serial
        constraint combo_subject_contact_type_pk
            primary key,
    enum varchar(255)
        constraint combo_subject_contact_type_enum
            unique
);

alter table adrc.combo_subject_contact_type
    owner to "adrc-admin";

insert into adrc.combo_subject_contact_type (enum)
values  ('Subject'),
        ('Informant'),
        ('Next of Kin'),
        ('Facility');


create table adrc.combo_demographic_language_degree
(
    id   serial
        constraint combo_demographic_language_degree_pk
            primary key,
    enum varchar(255)
        constraint combo_demographic_language_degree_enum
            unique
);

alter table adrc.combo_demographic_language_degree
    owner to "adrc-admin";

insert into adrc.combo_demographic_language_degree (enum)
values  ('Almost None'),
        ('Very Poor'),
        ('Fair'),
        ('Functional'),
        ('Good'),
        ('Very Good'),
        ('Like Native'),
        ('Unknown');
