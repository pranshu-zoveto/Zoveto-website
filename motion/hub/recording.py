"""
Cuts the hub's product films from one real screen recording of the demo company (assets/SOURCES.md).

    python3 recording.py recording.mp4 close.mp4 whole.mp4

Nothing in the interface is redrawn. Loading pauses are cut out, the pace is raised a little, and in the first film a
camera moves across the recording so it can be read on a phone. It prints when each caption starts; the captions are
page text, so copy those times to HUB_FILM.captions in lib/hub/content.ts. Needs opencv, numpy and ffmpeg.
"""
import subprocess
import sys

import cv2
import numpy as np

SRC, CLOSE, WHOLE = sys.argv[1:4]
FPS = 30
SW, SH = 2940, 1424  # the recording, without the strip Chrome left unpainted at the bottom

# from, to (seconds in the recording), speed, caption, camera stops: (second, centre x, centre y, width)
SHOTS = [
    (2.9, 7.55, 1.25, "One dashboard", [(2.9, 1131, 712, 2261), (3.9, 1131, 712, 2261), (5.2, 2030, 830, 1700), (7.55, 2110, 860, 1560)]),
    (9.0, 12.5, 1.3, "Your people", [(9.0, 1400, 712, 2261), (10.6, 1400, 712, 2261), (12.0, 1130, 760, 1620)]),
    (16.9, 21.5, 1.45, "Your production", [(16.9, 1400, 712, 2261), (18.6, 1500, 800, 2000), (20.4, 2010, 860, 1700), (21.5, 2060, 880, 1600)]),
    (22.0, 25.2, 1.35, "Every batch", [(22.0, 1400, 712, 2261), (23.6, 1200, 712, 1700), (25.2, 1180, 712, 1560)]),
    (26.7, 29.8, 1.3, "Every order", [(26.7, 1600, 712, 2261), (28.0, 1750, 712, 2100), (29.8, 2080, 800, 1560)]),
    (30.9, 36.4, 1.4, "Order to invoice", [(30.9, 1430, 712, 2261), (31.8, 900, 560, 1180), (34.1, 2330, 560, 1180), (34.9, 2330, 560, 1180), (36.4, 1760, 712, 2261)]),
    (38.7, 44.3, 1.0, "Light mode", [(38.7, 1131, 712, 2261), (39.7, 640, 1060, 1150), (40.95, 560, 1080, 1090), (42.3, 1131, 712, 2261), (44.3, 1131, 712, 2261)]),
]
NIGHT = 41.05  # the moment Night is clicked


def ease(t):
    t = min(1.0, max(0.0, t))
    return t * t * t * (t * (6 * t - 15) + 10)


def camera(stops, s, aspect):
    for (a, *p), (b, *q) in zip(stops, stops[1:]):
        if s <= b:
            k = ease((s - a) / (b - a))
            x, y, w = (m + (n - m) * k for m, n in zip(p, q))
            break
    else:
        x, y, w = stops[-1][1:]
    w = min(w, SH * aspect)
    h = w / aspect
    return min(max(x, w / 2), SW - w / 2), min(max(y, h / 2), SH - h / 2), w


def frames():
    """Every frame at 30 per second, so a moment in the recording is an index."""
    cap = cv2.VideoCapture(SRC)
    out = []
    while True:
        ok, f = cap.read()
        if not ok:
            return out
        out.append(cv2.imencode(".jpg", f[:SH], [cv2.IMWRITE_JPEG_QUALITY, 97])[1])


def encode(path, size, crf):
    return subprocess.Popen(
        ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{size[0]}x{size[1]}", "-r", str(FPS), "-i", "-",
         "-an", "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-preset", "veryslow", "-crf", str(crf), "-pix_fmt", "yuv420p",
         "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", path],
        stdin=subprocess.PIPE)


def view(img, cam, w, h):
    x, y, cw = cam
    k = cw / (w * 2)
    m = np.float32([[k, 0, x - cw / 2], [0, k, y - h * k]])
    big = cv2.warpAffine(img, m, (w * 2, h * 2), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)
    return cv2.cvtColor(cv2.resize(big, (w, h), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2RGB)


def close(rec):
    w, h = 1080, 680
    enc = encode(CLOSE, (w, h), 27)
    last, done = None, 0
    for a, b, speed, text, stops in SHOTS:
        print(f"{done / FPS:.1f}", text)
        if a < NIGHT < b:
            print(f"{(done + (NIGHT - a) / speed * FPS) / FPS:.1f}", "Dark mode")
        for i in range(round((b - a) / speed * FPS)):
            s = a + i / FPS * speed
            img = cv2.imdecode(rec[min(len(rec) - 1, int(s * FPS))], 1)
            pic = view(img, camera(stops, s, w / h), w, h).astype(np.float32)
            if last is not None and i < 5:
                pic = last + (pic - last) * ease((i + 1) / 6)
            enc.stdin.write(pic.clip(0, 255).astype(np.uint8).tobytes())
            done += 1
        last = pic
    enc.stdin.close()
    enc.wait()


def whole(rec):
    W, H = 1600, 774
    enc = encode(WHOLE, (W, H), 25)
    last = None
    for a, b, speed, _, _ in SHOTS:
        for i in range(round((b - a) * FPS)):
            img = cv2.imdecode(rec[min(len(rec) - 1, int((a + i / FPS) * FPS))], 1)
            pic = cv2.cvtColor(cv2.resize(img, (W, H), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2RGB).astype(np.float32)
            if last is not None and i < 6:
                pic = last + (pic - last) * ease((i + 1) / 7)
            enc.stdin.write(pic.clip(0, 255).astype(np.uint8).tobytes())
        last = pic
    enc.stdin.close()
    enc.wait()


recording = frames()
close(recording)
whole(recording)
