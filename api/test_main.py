import unittest

from api.main import health


class HealthRouteTests(unittest.TestCase):
    def test_health_route_reports_ok(self):
        self.assertEqual(health(), {'status': 'ok'})


if __name__ == '__main__':
    unittest.main()
