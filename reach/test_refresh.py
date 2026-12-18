from datetime import date
import runpy
import unittest
from pathlib import Path

dates = runpy.run_path(str(Path(__file__).with_name("refresh-reach.py")))["dates"]


class RefreshGuards(unittest.TestCase):
    def test_calendar(self):
        today = date(2026, 12, 18)
        start = date(2026, 12, 17)
        end = date(2027, 2, 14)
        stamp = "2026-12-18 05:28:15"
        dates(stamp, start, end, today)
        for args in [
            ("2026-12-19 05:28:15", start, end),
            ("2026-12-15 05:28:15", start, end),
            (stamp, today, end),
            (stamp, start, date(2026, 12, 30)),
        ]:
            with self.assertRaises(ValueError):
                dates(*args, today)


class BakeCalendar(unittest.TestCase):
    def test_calendar_exceptions_across_midnight(self):
        import gzip, json, struct, subprocess, sys, tempfile, zipfile
        with tempfile.TemporaryDirectory() as tmp:
            src, dst = Path(tmp) / "mini.zip", Path(tmp) / "mini.pack"
            with zipfile.ZipFile(src, "w") as archive:
                def table(name, *rows):
                    archive.writestr(name + ".txt", "\n".join(rows) + "\n")

                table("feed_info", "feed_start_date,feed_end_date,feed_version",
                      "20261224,20261226,test")
                table("transfers", "transfer_type,from_stop_id,to_stop_id,min_transfer_time",
                      "2,1,2,180")
                table("calendar", "service_id,start_date,end_date,monday,tuesday,wednesday,thursday,friday,saturday,sunday",
                      "usual,20261201,20261225,1,1,1,1,1,1,1")
                table("calendar_dates", "service_id,date,exception_type",
                      "usual,20261225,2", "holiday,20261225,1")
                table("stops", "stop_id,stop_code,stop_name,stop_lat,stop_lon,location_type,vehicle_type",
                      "1,A,One,60,25,0,3", "2,B,Two,60.002,25,0,3")
                table("routes", "route_id,route_short_name", "1001,15", "1002,5T")
                table("trips", "trip_id,route_id,service_id", "day,1001,usual", "night,1002,holiday")
                table("stop_times", "trip_id,arrival_time,departure_time,stop_id,stop_sequence,stop_headsign,pickup_type,drop_off_type",
                      "day,12:00:00,12:00:00,1,1,,0,1", "day,12:01:00,12:01:00,2,2,,1,0",
                      "night,24:01:00,24:01:00,1,1,,0,1", "night,24:04:00,24:04:00,2,2,,1,0")
            subprocess.run([sys.executable, Path(__file__).with_name("bake-reach.py"), src, dst],
                           check=True, stdout=subprocess.DEVNULL)
            with gzip.open(dst) as stream:
                n, = struct.unpack("<I", stream.read(4))
                payload = json.loads(stream.read(n))
            self.assertEqual([payload["masks"][i] for i in payload["calendar"]], [[0], [1], []])
            self.assertEqual(payload["lines"], ["15", "5T"])
            self.assertEqual(payload["maxTime"], 86640)
            self.assertEqual(payload["minima"], [[1, 2, 180]])


if __name__ == "__main__":
    unittest.main()
