-- Read only. Field points without a region, with the flights that hold them.
-- Only a row with exactly one region can be repaired safely. Review by hand.
SELECT p.id, p.omschrijving,
       COUNT(DISTINCT f.regio_id) AS regions,
       array_agg(DISTINCT f.regio_id) AS flight_regions,
       array_agg(DISTINCT f.id) AS flight_ids
  FROM lis.points p
  LEFT JOIN lis.flightplans f ON p.id = ANY(f.points)
 WHERE p.soort = 'adhoc' AND (p.regio_id IS NULL OR btrim(p.regio_id::text) = '')
 GROUP BY p.id, p.omschrijving
 ORDER BY p.id;
