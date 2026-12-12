from django.test import SimpleTestCase


class HomeRedirectTests(SimpleTestCase):
    def test_root_redirects_to_frontend(self):
        response = self.client.get("/")

        self.assertEqual(response.status_code, 302)
        self.assertEqual(response["Location"], "http://127.0.0.1:5173")
