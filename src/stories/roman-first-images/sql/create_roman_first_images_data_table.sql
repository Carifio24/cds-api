CREATE TABLE RomanFirstImagesData (
    id INT UNSIGNED NOT NULL UNIQUE AUTO_INCREMENT,
    user_uuid varchar(36) NOT NULL UNIQUE,
    test TINYINT UNSIGNED NOT NULL DEFAULT 0,
    app_time_ms INT UNSIGNED NOT NULL DEFAULT 0,
    created TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    last_updated TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    initial_image INT UNSIGNED NOT NULL DEFAULT 0,

    tour_a_steps JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_a_objects_of_interest JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_a_comparison_images JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_a_time_ms INT UNSIGNED NOT NULL DEFAULT 0,
    image_a_time_ms INT UNSIGNED NOT NULL DEFAULT 0,
    image_a_selected_count INT UNSIGNED NOT NULL DEFAULT 0,

    tour_b_steps JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_b_objects_of_interest JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_b_comparison_images JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_b_time_ms INT UNSIGNED NOT NULL DEFAULT 0,
    image_b_time_ms INT UNSIGNED NOT NULL DEFAULT 0,
    image_b_selected_count INT UNSIGNED NOT NULL DEFAULT 0,

    tour_c_steps JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_c_objects_of_interest JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_c_comparison_images JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_c_time_ms INT UNSIGNED NOT NULL DEFAULT 0,
    image_c_time_ms INT UNSIGNED NOT NULL DEFAULT 0,
    image_c_selected_count INT UNSIGNED NOT NULL DEFAULT 0,

    tour_d_steps JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_d_objects_of_interest JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_d_comparison_images JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_d_time_ms INT UNSIGNED NOT NULL DEFAULT 0,
    image_d_time_ms INT UNSIGNED NOT NULL DEFAULT 0,
    image_d_selected_count INT UNSIGNED NOT NULL DEFAULT 0,

    tour_e_steps JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_e_objects_of_interest JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_e_comparison_images JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_e_time_ms INT UNSIGNED NOT NULL DEFAULT 0,
    image_e_time_ms INT UNSIGNED NOT NULL DEFAULT 0,
    image_e_selected_count INT UNSIGNED NOT NULL DEFAULT 0,

    tour_f_steps JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_f_objects_of_interest JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_f_comparison_images JSON NOT NULL DEFAULT (JSON_ARRAY()),
    tour_f_time_ms INT UNSIGNED NOT NULL DEFAULT 0,
    image_f_time_ms INT UNSIGNED NOT NULL DEFAULT 0,
    image_f_selected_count INT UNSIGNED NOT NULL DEFAULT 0,

    PRIMARY KEY(id),
    INDEX(user_uuid)
) ENGINE=InnoDB AUTO_INCREMENT=0 DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci PACK_KEYS=0;
