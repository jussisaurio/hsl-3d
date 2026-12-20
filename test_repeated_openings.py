"""Reproject real street imagery so the bake tests need no duplicate fixtures."""
import unittest
import numpy as np
from district_openings import patches, project, root, cv, station_bays, station_front
from district_fronts import iso, viis
from repeated_openings import regular_grid, repeated_windows


class TestProposals(unittest.TestCase):
    def test_examples(self):
        for name, patch, count in [(viis, 486, 51), (iso, 372, 16), (iso, 662, 20)]:
            data = np.fromfile(root / "detail" / (name + ".bin"), "<f4").reshape(-1, 5)
            photo = cv.imread(str(root / "detail" / (name + ".webp")))
            vertices = dict(patches(data))[patch]
            rgb, mask, *_ = project(vertices, (0, len(vertices), 1, 1, 0, 0), photo)
            boxes = repeated_windows(rgb, mask)
            self.assertEqual(len(boxes), count)
            # A spurious detection elsewhere must not make up the count
            # for the broad ornamental bay or the partly reflected jamb.
            if name == viis and patch == 486:
                self.assertEqual(sum(x <= 436 < x+w for x, y, w, h in boxes), 3)
            if name == iso and patch == 372:
                self.assertEqual(sum(x <= 94 < x+w for x, y, w, h in boxes), 4)
            seen = np.zeros_like(mask)
            for x, y, w, h in boxes:
                rect = np.s_[y:y+h, x:x+w]
                self.assertFalse(seen[rect].any())
                self.assertTrue(mask[rect].all())
                seen[rect] = 1

    def test_station_entrances(self):
        lights = list(station_bays(station_front["triangle"]))
        self.assertEqual(len(lights), 52)
        self.assertEqual([x for x, _, _, h in lights if h == 19], [531, 591])
        self.assertEqual(sum(h == 52 for _, _, _, h in lights), 2)

    def test_empty(self):
        rgb = np.full((300, 200, 3), 200, np.uint8)
        mask = np.full(rgb.shape[:2], 255, np.uint8)
        self.assertEqual(repeated_windows(rgb, mask), [])
        rgb[50:72] = rgb[115:137] = rgb[180:202] = 50
        self.assertEqual(repeated_windows(rgb, mask), [])
        self.assertEqual(repeated_windows(rgb, 0 * mask), [])

    def test_mask(self):
        rgb = np.full((300, 220, 3), 200, np.uint8)
        mask = np.full(rgb.shape[:2], 255, np.uint8)
        for y in range(50, 280, 65):
            for x in range(20, 190, 40):
                rgb[y : y + 24, x : x + 20] = 50
        self.assertEqual(len(regular_grid(rgb, mask)), 15)
        mask[50:74, 20:40] = 0
        self.assertEqual(len(regular_grid(rgb, mask)), 14)


if __name__ == "__main__":
    unittest.main()
