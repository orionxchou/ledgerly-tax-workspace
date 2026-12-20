#!/usr/bin/env python3
"""Local Ledgerly preview server with a whitelisted GOV.UK guidance proxy."""

from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from html.parser import HTMLParser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import time
from urllib.error import HTTPError, URLError
from urllib.parse import parse_qs, urlparse
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent
HOST = "127.0.0.1"
PORT = 4173
CACHE_SECONDS = 60 * 60
REGIONS = {"England", "Wales", "Scotland", "Northern Ireland"}
SOURCES = [
    {
        "key": "self-assessment",
        "title": "Self Assessment tax returns",
        "path": "/self-assessment-tax-returns",
    },
    {
        "key": "self-employed-expenses",
        "title": "Expenses if you're self-employed",
        "path": "/expenses-if-youre-self-employed",
    },
    {
        "key": "national-insurance",
        "title": "Self-employed National Insurance rates",
        "path": "/self-employed-national-insurance-rates",
    },
    {
        "key": "vat-registration",
        "title": "Register for VAT",
        "path": "/vat-registration/when-to-register",
    },
    {
        "key": "vat-rates",
        "title": "VAT rates",
        "path": "/vat-rates",
    },
    {
        "key": "income-tax",
        "title": "Income Tax rates and Personal Allowances",
        "path": "/income-tax-rates",
    },
    {
        "key": "scottish-income-tax",
        "title": "Scottish Income Tax",
        "path": "/scottish-income-tax",
        "regions": {"Scotland"},
    },
]
SOURCE_CACHE = {}


class TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.skip_depth = 0

    def handle_starttag(self, tag, attrs):
        if tag in {"script", "style", "svg"}:
            self.skip_depth += 1
        elif tag in {"p", "li", "h2", "h3", "br"} and not self.skip_depth:
            self.parts.append(" ")

    def handle_endtag(self, tag):
        if tag in {"script", "style", "svg"} and self.skip_depth:
            self.skip_depth -= 1
        elif tag in {"p", "li", "h2", "h3", "br"} and not self.skip_depth:
            self.parts.append(" ")

    def handle_data(self, data):
        if not self.skip_depth:
            self.parts.append(data)


def flatten_html(value):
    parser = TextExtractor()
    parser.feed(value or "")
    return " ".join(" ".join(parser.parts).split())


def fetch_source(source):
    api_url = f"https://www.gov.uk/api/content{source['path']}"
    request = Request(
        api_url,
        headers={
            "Accept": "application/json",
            "User-Agent": "Ledgerly-UK-guidance-preview/1.0",
        },
    )
    try:
        with urlopen(request, timeout=7) as response:
            raw = response.read(2_000_001)
        if len(raw) > 2_000_000:
            raise ValueError("GOV.UK content exceeded the response-size limit")
        document = json.loads(raw)
        details = document.get("details") or {}
        body = details.get("body") or document.get("body") or ""
        summary = flatten_html(body)
        if not summary:
            summary = document.get("description") or "Open the official source to review its content."
        return {
            "key": source["key"],
            "title": document.get("title") or source["title"],
            "url": f"https://www.gov.uk{source['path']}",
            "updatedAt": document.get("public_updated_at"),
            "summary": summary[:520].rstrip() + ("…" if len(summary) > 520 else ""),
            "status": "current",
        }
    except (HTTPError, URLError, TimeoutError, ValueError, json.JSONDecodeError, OSError) as error:
        return {
            "key": source["key"],
            "title": source["title"],
            "url": f"https://www.gov.uk{source['path']}",
            "updatedAt": None,
            "summary": "",
            "status": "error",
            "error": str(error)[:180],
        }


def utc_now():
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def guidance_for(region, refresh=False):
    if region not in REGIONS:
        region = "England"
    previous = SOURCE_CACHE.get(region)
    if not refresh and previous and time.monotonic() - previous["cachedAt"] < CACHE_SECONDS:
        cached = {key: value for key, value in previous["payload"].items() if key != "cachedAt"}
        cached["status"] = "cached"
        return cached

    applicable = [
        source for source in SOURCES
        if not source.get("regions") or region in source["regions"]
    ]
    with ThreadPoolExecutor(max_workers=6) as pool:
        results = list(pool.map(fetch_source, applicable))

    previous_by_key = {
        item["key"]: item
        for item in (previous["payload"]["sources"] if previous else [])
    }
    succeeded = 0
    for index, result in enumerate(results):
        if result["status"] == "current":
            succeeded += 1
        elif result["key"] in previous_by_key:
            stale = previous_by_key[result["key"]].copy()
            stale["status"] = "error"
            stale["error"] = result.get("error", "Could not refresh this source.")
            results[index] = stale

    if succeeded == len(results):
        status = "fresh"
    elif succeeded:
        status = "partial"
    elif previous:
        status = "stale"
        results = [
            {**source, "status": "stale"}
            for source in previous["payload"]["sources"]
        ]
    else:
        status = "unavailable"

    payload = {
        "status": status,
        "region": region,
        "lastChecked": utc_now(),
        "sources": results,
    }
    if succeeded:
        SOURCE_CACHE[region] = {
            "cachedAt": time.monotonic(),
            "payload": {**payload, "cachedAt": time.monotonic()},
        }
    return payload


class LedgerlyHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path != "/api/uk-guidance":
            return super().do_GET()
        query = parse_qs(parsed.query)
        region = query.get("region", ["England"])[0]
        refresh = query.get("refresh", [""])[0] == "1"
        payload = guidance_for(region, refresh)
        encoded = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(encoded)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(encoded)


if __name__ == "__main__":
    print(f"Ledgerly preview: http://{HOST}:{PORT}")
    ThreadingHTTPServer((HOST, PORT), LedgerlyHandler).serve_forever()
