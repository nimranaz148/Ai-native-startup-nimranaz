-- Lets the Worker's role write, so that the policy (not a missing privilege) is what stops
-- one company writing another's rows. RLS stays enabled and forced.
GRANT INSERT, UPDATE, DELETE ON notes TO toolkit_worker;
