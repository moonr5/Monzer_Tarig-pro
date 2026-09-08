"""Serve the Webflow website backup locally."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse, unquote
import mimetypes

ROOT = Path(__file__).resolve().parent / "website_backup"
PORT = 8080


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def guess_type(self, path):
        # Site DOM dump has no extension; the designer fetches it as JSON.
        normalized = path.replace("\\", "/")
        if normalized.rstrip("/").endswith("/preview/api/dom/get/ethan-d"):
            return "application/json"
        guessed, _ = mimetypes.guess_type(path)
        return guessed or "application/octet-stream"

    def do_GET(self):
        parsed = urlparse(self.path)
        path = unquote(parsed.path)
        if path in ("/", "/index.html", "/preview", "/preview/"):
            self.path = "/index.html"
        super().do_GET()

    def log_message(self, fmt, *args):
        print("%s - %s" % (self.address_string(), fmt % args))


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    print(f"Local site: http://127.0.0.1:{PORT}/")
    print("Press Ctrl+C to stop.")
    server.serve_forever()
