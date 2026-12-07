"""Minimal HTTP server exposing GET /jobs using Python's standard library."""
import json
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

from jobfeed.feed import load, search

DEFAULT_DATA_PATH = os.environ.get("JOBS_DATA_PATH", "data/jobs.json")


class JobFeedHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/health":
            self._send_json(200, {"status": "ok"})
            return

        if parsed.path != "/jobs":
            self._send_json(404, {"error": "Not found"})
            return

        params = parse_qs(parsed.query)
        city = params.get("city", [None])[0]
        q = params.get("q", [None])[0]
        fresher_param = params.get("fresher_only", ["true"])[0].lower()
        fresher_only = fresher_param not in ("false", "0", "no")

        jobs = load(DEFAULT_DATA_PATH)
        results = search(jobs, city=city, role_contains=q, fresher_only=fresher_only)
        self._send_json(200, {"count": len(results), "jobs": results})

    def _send_json(self, status_code, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, format, *args):
        return


def run(host="127.0.0.1", port=8000):
    server = ThreadingHTTPServer((host, port), JobFeedHandler)
    print(f"Serving job feed on http://{host}:{port}/jobs")
    server.serve_forever()


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8000"))
    run(port=port)
