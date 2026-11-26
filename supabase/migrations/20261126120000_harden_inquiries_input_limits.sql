-- Harden the public inquiry form against abuse.
--
-- The booking form validates with zod in the browser only, and the `inquiries`
-- INSERT policy is open to `anon` (by design, so visitors can submit without an
-- account). Anyone holding the publishable key can therefore POST directly to
-- the REST endpoint and write unbounded text into every column.
--
-- These CHECK constraints enforce the same limits server-side. They are added
-- NOT VALID so deploying against a live database cannot fail on pre-existing
-- rows; the constraints are still enforced for all new INSERTs and UPDATEs.

ALTER TABLE public.inquiries
  ADD CONSTRAINT inquiries_input_limits CHECK (
    length(full_name) BETWEEN 2 AND 100
    AND length(phone) BETWEEN 6 AND 20
    AND length(coalesce(whatsapp, '')) <= 20
    AND length(animal_type) <= 50
    AND length(coalesce(breed, '')) <= 50
    AND length(purpose) <= 50
    AND length(delivery) <= 50
    AND length(status) <= 20
    AND length(coalesce(message, '')) <= 2000
    AND quantity BETWEEN 1 AND 1000
  ) NOT VALID;
