"""Builds images/projects/nvl72.svg, the Mars Compute picture, told left to right:
silicon (a GB300 NVL72 rack rendered from NVIDIA's model) -> one API -> applications.
Requests travel in from the apps through the API to the rack, tokens stream back out,
and a trace panel (MarsTrace) watches the rack and feeds tuning back into it,
so the infrastructure improves itself. No text in the picture.

    python3 tools/make_nvl72_svg.py
"""
import base64, random, pathlib

HERE = pathlib.Path(__file__).resolve().parent
RACK = HERE / "nvl72-rack.webp"          # 220 x 560, gold tray face at x 27..126, y 57..421
OUT = HERE.parent / "images/projects/nvl72.svg"
random.seed(5)

W, H = 500, 300
RH = 272; K = RH / 560; RW = round(220 * K)
RX, RY = 22, 12
fxm = lambda x: RX + (220 - x) * K       # the rack is drawn mirrored, tray front facing right
fy = lambda y: RY + y * K
FACE = (fxm(126), fy(57), fxm(27) - fxm(126), fy(421) - fy(57))
GOLD, INK = "#e3a63b", "#151515"

rack64 = base64.b64encode(RACK.read_bytes()).decode()
el = []                                   # drawing, in order

def anim(dur, delay=None):
    delay = -random.uniform(0, dur) if delay is None else delay
    return f'style="animation-duration:{dur:.2f}s;animation-delay:{delay:.2f}s"'

# ---------- links ----------
API = (240, 122); AS = 30                 # one API node, a rounded square
api_l, api_r, api_b = API[0] - AS / 2, API[0] + AS / 2, API[1] + AS / 2
cards = [(382, 20), (382, 114), (382, 208)]
CW, CH = 96, 66

rack_links = []
for i, y in enumerate((96, 156, 216, 276, 336, 396)):
    px, py = fxm(34), fy(y)
    ay = API[1] + (i - 2.5) * 3.2
    rack_links.append(f"M {px:.1f} {py:.1f} C {px + 55:.1f} {py:.1f}, {api_l - 45:.1f} {ay:.1f}, {api_l:.1f} {ay:.1f}")
app_links = []
for i, (cx, cy) in enumerate(cards):
    y0 = API[1] + (i - 1) * 4; y1 = cy + CH / 2
    app_links.append(f"M {api_r:.1f} {y0:.1f} C {api_r + 55:.1f} {y0:.1f}, {cx - 55:.1f} {y1:.1f}, {cx:.1f} {y1:.1f}")

cables = "".join(f'<path d="{d}"/>' for d in rack_links + app_links)
# tokens run forward on rack links (rack -> API) and app links (API -> apps);
# requests run backward on both (apps -> API -> rack).
flows = []
for d in rack_links + app_links:
    flows.append(f'<path d="{d}" pathLength="100" class="tok" {anim(random.uniform(0.7, 0.9))}/>')
    flows.append(f'<path d="{d}" pathLength="100" class="req" {anim(random.uniform(1.8, 2.6))}/>')

plugs = "".join(
    f'<rect x="{fxm(34) - 3:.1f}" y="{fy(y) - 2.5:.1f}" width="8" height="5" rx="1"/>'
    for y in (96, 156, 216, 276, 336, 396))

# ---------- the API node ----------
bx, by = API
api = (f'<rect x="{api_l}" y="{API[1] - AS / 2}" width="{AS}" height="{AS}" rx="7" fill="{INK}"/>'
       f'<path d="M {bx - 4} {by - 8} q -4 0 -4 4 v 2 q 0 2 -3 2 q 3 0 3 2 v 2 q 0 4 4 4 '
       f'M {bx + 4} {by - 8} q 4 0 4 4 v 2 q 0 2 3 2 q -3 0 -3 2 v 2 q 0 4 -4 4" '
       f'fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>')

# ---------- applications ----------
def card(x, y, body):
    return (f'<g><rect x="{x}" y="{y}" width="{CW}" height="{CH}" rx="6" fill="#fff" stroke="{INK}" stroke-width="1.3"/>'
            f'<line x1="{x}" y1="{y + 12}" x2="{x + CW}" y2="{y + 12}" stroke="{INK}" stroke-width="1"/>'
            + "".join(f'<circle cx="{x + 8 + k * 6}" cy="{y + 6}" r="1.6" fill="{INK}"/>' for k in range(3))
            + body + "</g>")

x, y = cards[0]                           # chat: an answer typing itself out
chat = (f'<rect x="{x + 44}" y="{y + 19}" width="44" height="9" rx="4.5" fill="none" stroke="{INK}" stroke-width="1"/>'
        + "".join(f'<line x1="{x + 9}" y1="{y + 37 + k * 8}" x2="{x + 9 + w}" y2="{y + 37 + k * 8}" '
                  f'pathLength="1" class="type" style="animation-delay:{k * 0.6:.1f}s"/>'
                  for k, w in enumerate((70, 58, 40))))
x, y = cards[1]                           # video: a clip rendering
video = (f'<rect x="{x + 9}" y="{y + 19}" width="{CW - 18}" height="30" rx="3" fill="none" stroke="{INK}" stroke-width="1"/>'
         f'<path d="M {x + 44} {y + 27} l 10 7 l -10 7 z" fill="{INK}"/>'
         f'<line x1="{x + 9}" y1="{y + 57}" x2="{x + CW - 9}" y2="{y + 57}" stroke="#ddd" stroke-width="3" stroke-linecap="round"/>'
         f'<line x1="{x + 9}" y1="{y + 57}" x2="{x + CW - 9}" y2="{y + 57}" pathLength="1" class="bar"/>')
x, y = cards[2]                           # documents: a review filling in, then checked
doc = ("".join(f'<line x1="{x + 9}" y1="{y + 23 + k * 8}" x2="{x + 9 + w}" y2="{y + 23 + k * 8}" '
               f'pathLength="1" class="type" style="animation-delay:{k * 0.5:.1f}s"/>'
               for k, w in enumerate((60, 66, 48, 56, 30)))
       + f'<path d="M {x + 74} {y + 52} l 4 4 l 8 -9" pathLength="1" class="check"/>')
apps = card(*cards[0], chat) + card(*cards[1], video) + card(*cards[2], doc)

# ---------- MarsTrace: watch the rack, tune it ----------
TP = (176, 206, 150, 70)                  # trace panel x, y, w, h
tx, ty, tw, th = TP
rows = [(ty + 26, [(0, 30), (34, 18), (56, 40)]), (ty + 40, [(8, 22), (34, 44), (82, 14)]), (ty + 54, [(0, 16), (20, 36), (60, 34)])]
bars = []
k = 0
for yy, spans in rows:
    for s, w in spans:
        bars.append(f'<line x1="{tx + 34 + s}" y1="{yy}" x2="{tx + 34 + s + w}" y2="{yy}" pathLength="1" class="span" '
                    f'style="animation-delay:{k * 0.25:.2f}s"/>')
        k += 1
trace = (f'<rect x="{tx}" y="{ty}" width="{tw}" height="{th}" rx="6" fill="#fff" stroke="{INK}" stroke-width="1.3"/>'
         f'<circle cx="{tx + 16}" cy="{ty + 38}" r="7" fill="none" stroke="{INK}" stroke-width="1.8"/>'
         f'<line x1="{tx + 21}" y1="{ty + 43}" x2="{tx + 26}" y2="{ty + 48}" stroke="{INK}" stroke-width="2.2" stroke-linecap="round"/>'
         f'<line x1="{tx + 34}" y1="{ty + 14}" x2="{tx + tw - 10}" y2="{ty + 14}" stroke="#ddd" stroke-width="1"/>'
         f'<line x1="{tx + 34}" y1="{ty + 9}" x2="{tx + 34}" y2="{ty + th - 8}" class="cursor"/>'
         + "".join(bars))
watch = f"M {fxm(40):.1f} {fy(430):.1f} C {fxm(40) + 30:.1f} {fy(470):.1f}, {tx - 30} {ty + 20}, {tx} {ty + 22}"
tune = f"M {tx} {ty + 52} C {tx - 30} {ty + 56}, {fxm(0) + 30:.1f} {fy(490):.1f}, {fxm(0) + 5:.1f} {fy(482):.1f}"
loop = (f'<path d="{watch}" class="loopline"/><path d="{watch}" pathLength="100" class="watch"/>'
        f'<path d="{tune}" class="loopline" marker-end="url(#arrow)"/><path d="{tune}" pathLength="100" class="tunef"/>')

# ---------- status lights and the scan over the trays ----------
leds = "".join(f'<circle cx="{fxm(118):.1f}" cy="{fy(y):.1f}" r="1.3" class="led" {anim(random.uniform(0.6, 1.8))}/>'
               for y in range(70, 410, 22) if random.random() < 0.7)
fxx, fyy, fw, fh = FACE
scan = (f'<g clip-path="url(#face)"><rect x="{fxx:.1f}" y="{fyy - 14:.1f}" width="{fw:.1f}" height="14" '
        f'fill="url(#scan)" class="scan"/></g>')

css = f"""
.cable{{fill:none;stroke:{INK};stroke-width:1.5;stroke-linecap:round}}
.tok{{fill:none;stroke:{GOLD};stroke-width:2.8;stroke-linecap:round;stroke-dasharray:0.01 11;animation:fwd linear infinite}}
.req{{fill:none;stroke:#fff;stroke-width:3.4;stroke-linecap:round;stroke-dasharray:5 195;animation:back linear infinite;filter:drop-shadow(0 0 1.5px {GOLD}) drop-shadow(0 0 1px #000)}}
.type{{fill:none;stroke:{INK};stroke-width:2.4;stroke-linecap:round;stroke-dasharray:1 1;animation:type 4s ease-out infinite}}
.bar{{fill:none;stroke:{GOLD};stroke-width:3;stroke-linecap:round;stroke-dasharray:1 1;animation:type 4s linear infinite}}
.check{{fill:none;stroke:{GOLD};stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 1;animation:check 4s ease-out infinite}}
.span{{fill:none;stroke:{INK};stroke-width:5;stroke-dasharray:1 1;animation:type 4s ease-out infinite}}
.cursor{{stroke:{GOLD};stroke-width:1.4;animation:cursor 4s linear infinite}}
.loopline{{fill:none;stroke:{INK};stroke-width:1.2;stroke-dasharray:2 3}}
.watch,.tunef{{fill:none;stroke:{GOLD};stroke-width:2.6;stroke-linecap:round;stroke-dasharray:10 190;animation:fwd2 2s linear infinite}}
.tunef{{animation-delay:-1s}}
.led{{fill:#46d36b;animation:blink steps(2,jump-none) infinite}}
.scan{{animation:scan 4s linear infinite}}
@keyframes fwd{{from{{stroke-dashoffset:0}}to{{stroke-dashoffset:-22}}}}
@keyframes fwd2{{from{{stroke-dashoffset:200}}to{{stroke-dashoffset:0}}}}
@keyframes back{{from{{stroke-dashoffset:0}}to{{stroke-dashoffset:200}}}}
@keyframes type{{0%{{stroke-dashoffset:1}}35%,85%{{stroke-dashoffset:0}}100%{{stroke-dashoffset:0;opacity:0}}}}
@keyframes check{{0%,40%{{stroke-dashoffset:1}}60%,85%{{stroke-dashoffset:0}}100%{{stroke-dashoffset:0;opacity:0}}}}
@keyframes cursor{{from{{transform:translateX(0)}}to{{transform:translateX({tw - 44}px)}}}}
@keyframes scan{{from{{transform:translateY(0)}}to{{transform:translateY({fh + 14:.0f}px)}}}}
@keyframes blink{{0%{{opacity:1}}100%{{opacity:.15}}}}
@media (prefers-reduced-motion: reduce){{*{{animation:none!important}}.req,.watch,.tunef,.scan{{opacity:0}}.type,.bar,.check,.span{{stroke-dashoffset:0}}}}
"""

svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
<title>Mars Compute: from silicon to one API to applications, with tracing that tunes the hardware</title>
<defs>
<style>{css}</style>
<radialGradient id="floor"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<linearGradient id="scan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{GOLD}" stop-opacity="0"/><stop offset=".8" stop-color="{GOLD}" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity=".9"/></linearGradient>
<clipPath id="face"><rect x="{fxx:.1f}" y="{fyy:.1f}" width="{fw:.1f}" height="{fh:.1f}" rx="4"/></clipPath>
<marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 8 5 L 0 9" fill="none" stroke="{INK}" stroke-width="1.6"/></marker>
</defs>
<rect width="{W}" height="{H}" fill="#fff"/>
<ellipse cx="{RX + RW * 0.52:.1f}" cy="{RY + RH - 3}" rx="{RW * 0.95:.1f}" ry="9" fill="url(#floor)"/>
<image href="data:image/webp;base64,{rack64}" x="0" y="0" width="{RW}" height="{RH}" transform="translate({RX + RW} {RY}) scale(-1 1)"/>
{scan}
{leds}
{loop}
<g class="cable">{cables}</g>
{"".join(flows)}
<g fill="#111">{plugs}</g>
{api}
{apps}
{trace}
</svg>
'''
OUT.write_text(svg)
print(OUT, len(svg))
