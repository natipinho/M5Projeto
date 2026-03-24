CREATE DATABASE IF NOT EXISTS api_project;
USE api_project;

-- ------------------------------------------------------------
--  USERS
-- ------------------------------------------------------------
CREATE TABLE users (
    id          INT             AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100)    NOT NULL,
    email       VARCHAR(150)    NOT NULL UNIQUE,
    active      BOOLEAN         NOT NULL DEFAULT TRUE
);

-- Inserts
INSERT INTO users (name, email, active) VALUES
    ('Alice Johnson', 'alice.johnson@email.com', TRUE),
    ('Bob Smith',     'bob.smith@email.com',     FALSE),
    ('Carol White',   'carol.white@email.com',   TRUE),
    ('David Brown',   'david.brown@email.com',   TRUE),
    ('Eva Martinez',  'eva.martinez@email.com',  FALSE);


-- ------------------------------------------------------------
--  TASKS
-- ------------------------------------------------------------
CREATE TABLE tasks (
    id              INT             AUTO_INCREMENT PRIMARY KEY,
    title           VARCHAR(255)    NOT NULL,
    category        VARCHAR(100),
    done            BOOLEAN         NOT NULL DEFAULT FALSE,
    user_id         INT,
    conclusion_date DATE,
    CONSTRAINT fk_tasks_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Inserts
INSERT INTO tasks (title, category, done, user_id, conclusion_date) VALUES
    ('Design landing page mockup',     'Design',        TRUE,  1, '2026-03-10'),
    ('Set up project repository',      'DevOps',        TRUE,  2, '2026-03-11'),
    ('Write API documentation',        'Documentation', FALSE, 3, '2026-03-18'),
    ('Implement user authentication',  'Backend',       FALSE, 4, '2026-03-20'),
    ('Fix navigation bug on mobile',   'Frontend',      TRUE,  5, '2026-03-12');


-- ------------------------------------------------------------
--  TAGS
-- ------------------------------------------------------------
CREATE TABLE tags (
    id      INT             AUTO_INCREMENT PRIMARY KEY,
    name    VARCHAR(100)    NOT NULL UNIQUE
);


-- Inserts
INSERT INTO tags (name) VALUES
    ('frontend'),
    ('backend');


-- ------------------------------------------------------------
--  TASK_TAGS  (associação N:N entre tasks e tags)
-- ------------------------------------------------------------
CREATE TABLE task_tags (
    id      INT AUTO_INCREMENT PRIMARY KEY,
    task_id INT NOT NULL,
    tag_id  INT NOT NULL,
    UNIQUE KEY uq_task_tag (task_id, tag_id),
    CONSTRAINT fk_tasktag_task FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    CONSTRAINT fk_tasktag_tag  FOREIGN KEY (tag_id)  REFERENCES tags(id)  ON DELETE CASCADE
);

-- Inserts
INSERT INTO task_tags (task_id, tag_id) VALUES 
(2, 1);

INSERT INTO task_tags (task_id, tag_id) VALUES
(5, 1),
(4, 1),
(2, 2),
(3, 2);


-- ------------------------------------------------------------
--  COMMENTS
-- ------------------------------------------------------------
CREATE TABLE comments (
    id              INT             AUTO_INCREMENT PRIMARY KEY,
    task_id         INT             NOT NULL,
    user_id         INT             NOT NULL,
    content         TEXT            NOT NULL,
    resolved        BOOLEAN         NOT NULL DEFAULT FALSE,
    creation_date   DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_comment_task FOREIGN KEY (task_id) REFERENCES tasks(id)  ON DELETE CASCADE,
    CONSTRAINT fk_comment_user FOREIGN KEY (user_id) REFERENCES users(id)  ON DELETE CASCADE
);