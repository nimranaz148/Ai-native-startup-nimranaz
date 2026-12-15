-- Step 5: a table two companies share, with a wall between them.
CREATE TABLE notes (
	company_id text NOT NULL,
	body text NOT NULL
);

-- ENABLE turns the policy on for ordinary roles. FORCE also applies it to the table's owner.
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes FORCE ROW LEVEL SECURITY;

-- USING decides which rows can be seen; WITH CHECK decides which rows can be written.
-- current_setting(..., true) gives NULL when no company was set, and NULL matches no row.
CREATE POLICY notes_one_company ON notes
	USING (company_id = current_setting('app.company_id', true))
	WITH CHECK (company_id = current_setting('app.company_id', true));

-- The Worker's role: not the owner, no BYPASSRLS, and only allowed to read.
-- It gets its password separately, so no password is ever written to this file.
CREATE ROLE toolkit_worker NOLOGIN NOBYPASSRLS;
GRANT USAGE ON SCHEMA public TO toolkit_worker;
GRANT SELECT ON notes TO toolkit_worker;

-- Made-up companies.
INSERT INTO notes (company_id, body) VALUES
	('alpha-books', 'alpha: made-up note 1'),
	('alpha-books', 'alpha: made-up note 2'),
	('beta-traders', 'beta: made-up note 1');
