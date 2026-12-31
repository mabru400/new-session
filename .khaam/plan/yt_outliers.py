#!/usr/bin/env python3
"""كاشف المتفوّقين: فيديوهات يوتيوب فاتت معدّل قناتها.

python3 .khaam/plan/yt_outliers.py ["كلمة بحث" ...] [--days 365] [--min-ratio 3] [--min-views 5000]

المفتاح ما هوش هني: البروكسي يزيده للطلب من إعدادات البيئة (Network secrets).
الحصة المجانية: 100 بحث في اليوم (كل كلمة بحث = 1) و10,000 وحدة للباقي.
"""
import argparse
import datetime as dt
import json
import re
import statistics
import sys
import urllib.error
import urllib.parse
import urllib.request

API = "https://youtube.googleapis.com/youtube/v3/"
QUERIES = ["تاريخ ليبيا", "قصص تاريخية", "مدن تاريخية عربية", "حكايات من التاريخ"]
SHORT = 180  # ثانية: أقل من هيك نحسبه شورت
used = {"search": 0, "units": 0}


class Stop(Exception):
    pass


def api(path, **params):
    url = API + path + "?" + urllib.parse.urlencode(params)
    used["search" if path == "search" else "units"] += 1
    try:
        with urllib.request.urlopen(url, timeout=40) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        try:
            err = json.load(e)["error"]
            msg, why = err.get("message", ""), err["errors"][0].get("reason", "")
        except (ValueError, KeyError, IndexError):
            msg, why = e.reason, ""
        if why == "forbidden" and "Permission denied" in msg:
            raise Stop("المفتاح ما وصلش أو جوجل ما يقبلوش: لازم محفوظ في Network secrets للموقع youtube.googleapis.com، "
                       "ومفتاح عادي (AIza) مش مربوط بحساب خدمة، و YouTube Data API v3 مفعّل في مشروعه")
        if why == "playlistNotFound":
            return {"items": []}
        raise Stop(f"يوتيوب رفض الطلب ({e.code} {why}): {msg}")


def seconds(iso):
    m = re.fullmatch(r"P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?", iso or "")
    if not m:
        return 0
    d, h, mi, s = (int(x or 0) for x in m.groups())
    return d * 86400 + h * 3600 + mi * 60 + s


def batches(ids):
    for i in range(0, len(ids), 50):
        yield ids[i:i + 50]


def videos(ids):
    out = {}
    for b in batches(ids):
        for v in api("videos", part="snippet,statistics,contentDetails", id=",".join(b))["items"]:
            out[v["id"]] = {
                "id": v["id"],
                "title": v["snippet"]["title"],
                "channel": v["snippet"]["channelTitle"],
                "channel_id": v["snippet"]["channelId"],
                "published": v["snippet"]["publishedAt"][:10],
                "views": int(v["statistics"].get("viewCount", 0)),
                "sec": seconds(v["contentDetails"].get("duration")),
            }
    return out


def find(queries, days, min_ratio, min_views, now=None):
    now = now or dt.datetime.now(dt.timezone.utc)
    after = (now - dt.timedelta(days=days)).strftime("%Y-%m-%dT%H:%M:%SZ")
    ids = []
    for q in queries:
        r = api("search", part="id", q=q, type="video", order="viewCount",
                publishedAfter=after, relevanceLanguage="ar", maxResults=50)
        ids += [i["id"]["videoId"] for i in r["items"] if i["id"].get("videoId") not in ids]
    cand = [v for v in videos(ids).values() if v["views"] >= min_views and v["sec"] > 0]

    chans = {}
    for b in batches(sorted({v["channel_id"] for v in cand})):
        for c in api("channels", part="statistics,contentDetails", id=",".join(b))["items"]:
            chans[c["id"]] = {
                "uploads": c["contentDetails"]["relatedPlaylists"]["uploads"],
                "subs": int(c["statistics"].get("subscriberCount", 0)),
            }

    recent = {}
    for cid, c in chans.items():
        r = api("playlistItems", part="contentDetails", playlistId=c["uploads"], maxResults=50)
        recent[cid] = [i["contentDetails"]["videoId"] for i in r["items"]]
    stats = videos([i for lst in recent.values() for i in lst])

    found = []
    for v in cand:
        short = v["sec"] <= SHORT
        others = [stats[i]["views"] for i in recent.get(v["channel_id"], [])
                  if i != v["id"] and i in stats and (stats[i]["sec"] <= SHORT) == short]
        if len(others) < 5:  # معدّل من أقل من 5 ما يتحسبش
            continue
        median = statistics.median(others)
        ratio = v["views"] / max(median, 1)
        if ratio >= min_ratio:
            found.append(dict(v, short=short, median=int(median), ratio=round(ratio, 1),
                              subs=chans[v["channel_id"]]["subs"], samples=len(others),
                              url="https://www.youtube.com/watch?v=" + v["id"]))
    return sorted(found, key=lambda v: -v["ratio"])


def main(argv=None):
    p = argparse.ArgumentParser(description="فيديوهات يوتيوب فاتت معدّل قناتها")
    p.add_argument("queries", nargs="*")
    p.add_argument("--days", type=int, default=365)
    p.add_argument("--min-ratio", type=float, default=3)
    p.add_argument("--min-views", type=int, default=5000)
    p.add_argument("--json", help="احفظ النتائج في ملف")
    a = p.parse_args(argv)
    try:
        found = find(a.queries or QUERIES, a.days, a.min_ratio, a.min_views)
    except Stop as e:
        print(e)
        return 1
    for v in found[:25]:
        kind = "شورت" if v["short"] else f"{v['sec'] // 60} د"
        print(f"{v['ratio']:>7}×  {v['views']:>10,} (المعدّل {v['median']:,})  {kind}  {v['published']}"
              f"\n          {v['title']}\n          {v['channel']} ({v['subs']:,} مشترك)  {v['url']}")
    print(f"\nلقينا {len(found)}. استعملنا {used['search']} بحث و{used['units']} وحدة من الحصة.")
    if a.json:
        with open(a.json, "w", encoding="utf-8") as f:
            json.dump(found, f, ensure_ascii=False, indent=1)
    return 0


if __name__ == "__main__":
    sys.exit(main())
