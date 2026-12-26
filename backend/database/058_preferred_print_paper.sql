ALTER TABLE users
    ADD COLUMN preferred_print_paper VARCHAR(8) NOT NULL DEFAULT 'a4' AFTER preferred_language;
