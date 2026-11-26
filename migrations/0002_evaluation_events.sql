-- Free Website Evaluation funnel: a daily count of how far visitors get on the page (viewed it, tapped the address
-- box, pressed Evaluate, got results), split by where they came from. Counts only: nothing about who a visitor is.
CREATE TABLE evaluation_events (
  day TEXT NOT NULL,     -- YYYY-MM-DD, Pacific time
  event TEXT NOT NULL,   -- see EVENTS in worker/index.ts
  source TEXT NOT NULL,  -- facebook, instagram, google or other
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, event, source)
);
