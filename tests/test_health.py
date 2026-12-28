import unittest

from api.main import health


class HealthEndpointTests(unittest.TestCase):
    def test_health_returns_ok_status(self):
        self.assertEqual(health(), {"status": "ok"})


if __name__ == "__main__":
    unittest.main()
