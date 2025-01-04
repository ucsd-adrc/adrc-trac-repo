MERGE INTO adrc.combo_staff_location t
USING migration.combo_staff_location s
    ON s.location_rec_id = t.location_rec_id
WHEN MATCHED THEN
    UPDATE SET
        location_rec_id = t.location_rec_id,
        locaton_suite = t.locaton_suite,
        location_room = t.location_room,
        location_description = t.location_description,
        sort_order = t.sort_order
WHEN NOT MATCHED THEN
    INSERT
        (
            location_rec_id,
            locaton_suite,
            location_room,
            location_description,
            sort_order
        )
    VALUES
    (
        t.location_rec_id,
        t.locaton_suite,
        t.location_room,
        t.location_description,
        t.sort_order
    );
