#!/usr/bin/env python3
"""Regenerate news.js (from ../YYYY-MM-DD.json) and verses.js is left as is. Run: python3 magazine/build.py"""
import glob, json, os
here = os.path.dirname(os.path.abspath(__file__))
days = [json.load(open(f, encoding="utf-8")) for f in sorted(glob.glob(os.path.join(here, "..", "20??-??-??.json")))]
with open(os.path.join(here, "news.js"), "w", encoding="utf-8") as out:
    out.write("const NEWS=" + json.dumps(days, ensure_ascii=False, separators=(",", ":")) + ";\n")
