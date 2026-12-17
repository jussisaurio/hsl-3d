"""Run from the project root with python3 tests/window_infill_test.py."""

from pathlib import Path
import sys
import unittest

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import window_infill as infill


class FrameTest(unittest.TestCase):
    def test_blind_needs_real_edges(self):
        image = np.full((290, 236, 3), 202, np.uint8)
        mask = np.ones(image.shape[:2], np.uint8)
        target = (106, 68, 20, 29)
        anchors = [
            (20 + i * 43, 20 + j * 48, 20, 29) for j in range(4) for i in range(5)
        ]
        anchors.remove(target)

        def detect():
            return list(infill.repeated_frames(image, mask, anchors))

        self.assertEqual(detect(), [])
        image[68:97, 106:126] = 100
        image[70:95, 108:124] = 201
        self.assertEqual(detect(), [target])
        mask[71, 109] = 0
        self.assertEqual(detect(), [])
        mask.fill(1)
        image[70:95, 108:124] = (65, 130, 65)
        self.assertEqual(detect(), [])

    def test_survey_holdout(self):
        page = "9325-4740-15-18651-9481"
        rows = np.fromfile(infill.root / "openings" / (page + ".bin"), "<f4").reshape(
            -1, 8
        )
        rows = rows[: infill.previous.get(page, [len(rows)])[0]]
        _, _, (image, mask, n, world) = next(infill.frames(page, {358}))
        anchors = infill.existing(rows, 358, n, world, mask.shape[1])
        self.assertEqual(len(anchors), 59)

        def center(box):
            x, y, w, h = box
            return np.array([x + w / 2, y + h / 2])

        held = anchors[::5]
        predicted = list(
            infill.repeated_frames(image, mask, [b for b in anchors if b not in held])
        )
        hits = sum(
            any(max(abs(center(b) - center(p))) < 5 for p in predicted) for b in held
        )
        # Four surveyed rows, each with eighteen windows.
        grid = np.array(
            [(92 + 47.8 * i, 56 + 58 * j) for j in range(4) for i in range(18)]
        )
        for box in predicted:
            self.assertLess(np.abs(grid - center(box)).max(axis=1).min(), 5)
        self.assertEqual(len(list(infill.repeated_frames(image, mask, anchors))), 11)
        self.assertGreaterEqual(hits, 11)


if __name__ == "__main__":
    unittest.main()
