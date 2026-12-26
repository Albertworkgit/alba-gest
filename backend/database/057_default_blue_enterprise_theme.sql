ALTER TABLE entreprises
    MODIFY theme_color VARCHAR(20) NOT NULL DEFAULT 'blue';

UPDATE entreprises
SET theme_color = 'blue'
WHERE activity_type <> 'pharmaceutical'
  AND theme_color = 'teal';
