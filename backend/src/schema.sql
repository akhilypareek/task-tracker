-- TASKS TABLE

CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'TO DO'
        CHECK (status IN ('TO DO', 'IN PROGRESS', 'DONE')),
    priority VARCHAR(10) NOT NULL DEFAULT 'MEDIUM'
        CHECK (priority IN ('LOW', 'MEDIUM', 'HIGH')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index only if it doesn't already exist
CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);