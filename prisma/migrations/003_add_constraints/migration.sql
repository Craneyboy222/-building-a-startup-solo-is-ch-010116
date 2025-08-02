ALTER TABLE Users ADD CONSTRAINT email_unique UNIQUE (email);
ALTER TABLE Tasks ADD CONSTRAINT status_check CHECK (status IN ('Pending', 'In Progress', 'Completed'));
ALTER TABLE Events ADD CONSTRAINT valid_times CHECK (startTime < endTime);