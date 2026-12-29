-- Read only. Finished flights whose results are missing or incomplete.
-- Review each row by hand. Do not repair from this list without a backup.
SELECT f.id, f.vluchtnummer, f.regio_id, f.datum,
       cardinality(f.points) AS plan_members,
       COUNT(DISTINCT r.point_id) AS members_with_results
  FROM lis.flightplans f
  LEFT JOIN lis.finished_plans r ON r.plan_id = f.id AND r.point_id = ANY(f.points)
 WHERE f.status = 'finished'
 GROUP BY f.id
HAVING COUNT(DISTINCT r.point_id) = 0
    OR COUNT(DISTINCT r.point_id) < cardinality(f.points)
 ORDER BY f.id;
