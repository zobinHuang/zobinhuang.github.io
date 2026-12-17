"""Build images/projects/rollrook.svg: a Runa program stepping under the debugger.

Left, the program runs line by line (control flow): at a breakpoint the agent's
decision picks a branch and the other one dims. Right, the session, the agent's
context, grows as each step hands its output over (data flow), and the decision
is drawn from what is in it. Light, on paper. Loops every 9 seconds.

Run: python3 -I tools/make_rollrook_svg.py
"""
from pathlib import Path
from html import escape

W, H = 600, 360
T = 9  # seconds per loop
LH = 44
Y0 = 92  # baseline of line 1
CODE_X = 52
SPLIT = 372  # where the session panel starts

BG = "#ffffff"
BAR_BG = "#f4f4f4"
RULE = "#e2e2e2"
INK = "#1d1a19"
DIM = "#999999"
AMBER = "#111111"  # accents are black ink, like the site
KEY = "#a626a4"
STR = "#2f7d3a"
CALL = "#1f5fbf"
RED = "#d64535"
GREEN = "#2aa952"

# Each line: list of (text, color) runs.
LINES = [
    [("log = ", INK), ("Sh", CALL), ("(", INK), ('"make test"', STR), (")", INK)],
    [("if ", KEY), ("Ask", CALL), ("(", INK), ('"Reproduces?"', STR), ("):", INK)],
    [("  ", INK), ("Do", CALL), ("(", INK), ('"Fix it"', STR), (")", INK)],
    [("else", KEY), (": ", INK), ("Do", CALL), ("(", INK), ('"Close it"', STR), (")", INK)],
]


def base(i):
    return Y0 + i * LH


# Where the current line bar sits over time: (percent, line index).
BAR = [(0, 0), (28, 0), (31, 1), (60, 1), (63, 2), (100, 2)]

# The session: the agent's context, one long text that grows as the steps run.
# Each segment: (percent it starts landing, lines). The first is there from the start.
SEGMENTS = [
    (None, ["Fix issue #42: login", "crashes on an empty", "password. Run the tests", "before changing code."]),
    (13, ["$ make test", "test_login ..... FAIL", "test_empty ..... FAIL", "test_reset ..... FAIL", "3 tests failed"]),
    (33, ["Does it reproduce?"]),
    (49, ["Yes, it fails on main."]),
    (69, ["Fix it, then commit."]),
]
KEY_LINE = (1, 4)  # the line the decision reads: segment 1, line 4
CX = SPLIT + 14
CW = W - CX - 10
TY0, TLH = 62, 23


def ty(n):
    return TY0 + n * TLH


# Number every line, and note where each segment starts.
CTX = []  # (n, text, percent or None, segment index)
SEG_START = []
n = 0
for si, (p, lines) in enumerate(SEGMENTS):
    SEG_START.append(n)
    for li, text in enumerate(lines):
        CTX.append((n, text, None if p is None else p + li * 1.6, si))
        if (si, li) == KEY_LINE:
            KEY_N = n
        n += 1


def fade(name, start, end=93):
    return f"""@keyframes {name} {{
  0%, {start - 0.01}% {{ opacity: 0; }}
  {start + 2}%, {end}% {{ opacity: 1; }}
  100% {{ opacity: 0; }}
}}
.{name} {{ animation: {name} {T}s ease infinite; }}"""


def flow(name, x1, y1, x2, y2, start, dur=7):
    """A dot carrying a step's output from (x1, y1) to (x2, y2)."""
    return f"""@keyframes {name} {{
  0%, {start - 0.01}% {{ opacity: 0; transform: translate({x1}px, {y1}px); }}
  {start}% {{ opacity: 1; transform: translate({x1}px, {y1}px); }}
  {start + dur}% {{ opacity: 1; transform: translate({x2}px, {y2}px); }}
  {start + dur + 1}%, 100% {{ opacity: 0; transform: translate({x2}px, {y2}px); }}
}}
.{name} {{ animation: {name} {T}s ease-in-out infinite; }}"""


bar_frames = "\n".join(f"{p}% {{ transform: translateY({i * LH}px); }}" for p, i in BAR)
bp_y = base(1) - 7

css = [f"""
.code {{ font: 22px Menlo, Consolas, "DejaVu Sans Mono", monospace; }}
.num {{ font: 17px Menlo, Consolas, monospace; fill: {DIM}; }}
.ui {{ font: 17px Verdana, sans-serif; fill: {DIM}; }}
.val {{ font: bold 20px Menlo, Consolas, monospace; }}
.why {{ font: 17px Verdana, sans-serif; fill: #555; }}
.ctxt {{ font: 14px Verdana, sans-serif; fill: #444; }}
.ctxt.mono {{ font: 14px Menlo, Consolas, monospace; fill: #666; }}
.ctxt.key {{ font-weight: bold; fill: {INK}; }}
.bar {{ animation: bar {T}s ease-in-out infinite; }}
@keyframes bar {{ {bar_frames} }}
.bp {{ animation: bp {T}s ease-out infinite; transform-origin: 18px {bp_y}px; }}
@keyframes bp {{
  0%, 30% {{ transform: scale(1); }}
  33% {{ transform: scale(1.5); }}
  37%, 100% {{ transform: scale(1); }}
}}
.halted {{ animation: halt {T}s linear infinite; }}
@keyframes halt {{
  0%, 30.9% {{ opacity: 0; }}
  31%, 60% {{ opacity: 1; }}
  60.1%, 100% {{ opacity: 0; }}
}}
.dimmed {{ animation: dimmed {T}s ease infinite; }}
@keyframes dimmed {{
  0%, 56% {{ opacity: 1; }}
  60%, 93% {{ opacity: 0.25; }}
  100% {{ opacity: 1; }}
}}
.branch {{ stroke-dasharray: 1; stroke-dashoffset: 1; animation: branch {T}s ease infinite; }}
@keyframes branch {{
  0%, 54% {{ stroke-dashoffset: 1; opacity: 0; }}
  55% {{ stroke-dashoffset: 1; opacity: 1; }}
  61%, 93% {{ stroke-dashoffset: 0; opacity: 1; }}
  100% {{ stroke-dashoffset: 0; opacity: 0; }}
}}
.thread {{ stroke-dasharray: 1; stroke-dashoffset: 1; animation: thread {T}s ease infinite; }}
@keyframes thread {{
  0%, 37% {{ stroke-dashoffset: 1; opacity: 0; }}
  38% {{ stroke-dashoffset: 1; opacity: 1; }}
  44%, 58% {{ stroke-dashoffset: 0; opacity: 1; }}
  63%, 100% {{ stroke-dashoffset: 0; opacity: 0; }}
}}
@media (prefers-reduced-motion: reduce) {{ * {{ animation: none !important; }} }}
""",
       fade("decision", 37),
       fade("reason", 44),
       fade("read", 37, 93),
       fade("done", 76)]

for n, _, p, _ in CTX:
    if p is None:
        continue
    css.append(fade(f"ctx{n}", round(p, 1)))

dy = 262  # top of the decision note

# When a step's output lands in the context, a thin bar marks it for a moment.
for si, (p, lines) in enumerate(SEGMENTS):
    if p is None:
        continue
    css.append(f"""@keyframes mark{si} {{
  0%, {p - 0.01}% {{ opacity: 0; }}
  {p + 1}% {{ opacity: 1; }}
  {p + 14}% {{ opacity: 1; }}
  {p + 18}%, 100% {{ opacity: 0; }}
}}
.mark{si} {{ animation: mark{si} {T}s ease infinite; }}""")

parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">',
         "<style>" + "\n".join(css) + "</style>",
         f'<defs><marker id="head" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">'
         f'<path d="M 0 0 L 10 5 L 0 10 z" fill="{AMBER}"/></marker></defs>',
         f'<rect width="{W}" height="{H}" fill="{BG}"/>',
         f'<rect width="{W}" height="36" fill="{BAR_BG}"/>',
         '<circle cx="20" cy="18" r="6" fill="#ff5f57"/><circle cx="40" cy="18" r="6" fill="#febc2e"/><circle cx="60" cy="18" r="6" fill="#28c840"/>',
         '<text class="ui" x="84" y="24">fix.runa</text>',
         f'<text class="ui" x="{CX}" y="24">session</text>',
         f'<line x1="{SPLIT}" y1="36" x2="{SPLIT}" y2="{H}" stroke="{RULE}" stroke-width="1.5"/>',
         ]

# Current line bar, under the code.
parts.append(f'<g class="bar"><rect x="0" y="{base(0) - 29}" width="{SPLIT}" height="{LH - 4}" fill="#000" opacity="0.06"/>'
             f'<rect x="0" y="{base(0) - 29}" width="4" height="{LH - 4}" fill="{AMBER}"/></g>')

# Breakpoint on the Ask line, and the paused marker beside it.
parts.append(f'<circle class="bp" cx="18" cy="{bp_y}" r="7" fill="{RED}"/>')
parts.append(f'<g class="halted"><rect x="354" y="{base(1) - 21}" width="4" height="16" fill="{AMBER}"/>'
             f'<rect x="361" y="{base(1) - 21}" width="4" height="16" fill="{AMBER}"/></g>')

for i, runs in enumerate(LINES):
    spans = "".join(f'<tspan fill="{c}">{escape(t)}</tspan>' for t, c in runs)
    cls = "code dimmed" if i == 3 else "code"
    parts.append(f'<text class="{cls}" x="{CODE_X}" y="{base(i)}" xml:space="preserve">{spans}</text>')
    parts.append(f'<text class="num" x="38" y="{base(i)}" text-anchor="end">{i + 1}</text>')

# The branch taken: from the if into its body.
parts.append(f'<path class="branch" pathLength="1" d="M 58 {base(1) + 6} C 58 {base(2) - 12}, 62 {base(2) - 8}, 76 {base(2) - 8}" '
             f'fill="none" stroke="{AMBER}" stroke-width="2.5" marker-end="url(#head)"/>')
parts.append(f'<g class="done"><circle cx="252" cy="{base(2) - 8}" r="11" fill="{GREEN}"/>'
             f'<path d="M 246 {base(2) - 8} l 4 4 l 7.5 -8.5" fill="none" stroke="#fff" stroke-width="2.6"/></g>')

# The decision: the agent's answer and its reason, read from the context.
# No box: a quiet note under the code, like a debugger's inline value.
parts.append(f'<g class="decision"><rect x="{CODE_X - 14}" y="{dy + 6}" width="3" height="58" fill="{INK}"/>'
             f'<text x="{CODE_X}" y="{dy + 28}"><tspan class="ui">decision</tspan>'
             f'<tspan class="val" fill="{INK}" dx="12">True</tspan></text></g>')
parts.append(f'<text class="reason why" x="{CODE_X}" y="{dy + 56}">because 3 tests failed</text>')

# The session: the agent's context, as one running text.
# The line the decision reads gets a highlight and a thread to the card.
parts.append(f'<rect class="read" x="{CX - 6}" y="{ty(KEY_N) - 17}" width="{CW}" height="{TLH}" rx="3" fill="#e6e6e6"/>')
for n, text, p, si in CTX:
    cls = "ctxt" + (f" ctx{n}" if p is not None else "") + (" key" if n == KEY_N else "")
    weight = ""
    mono = si == 1
    parts.append(f'<text class="{cls}{" mono" if mono else ""}" x="{CX}" y="{ty(n)}"{weight}>{escape(text)}</text>')
parts.append(f'<path class="thread" pathLength="1" d="M {CX - 6} {ty(KEY_N) - 6} C {SPLIT - 50} {ty(KEY_N) - 6}, {CODE_X + 230} {dy + 21}, {CODE_X + 152} {dy + 21}" '
             f'fill="none" stroke="{AMBER}" stroke-width="2" marker-end="url(#head)"/>')

for si, (p, lines) in enumerate(SEGMENTS):
    if p is None:
        continue
    top = ty(SEG_START[si]) - 16
    parts.append(f'<rect class="mark{si}" x="{CX - 8}" y="{top}" width="3" height="{len(lines) * TLH - 4}" fill="{INK}"/>')

parts.append("</svg>")
out = Path(__file__).resolve().parent.parent / "images/projects/rollrook.svg"
out.write_text("\n".join(parts))
print(out, out.stat().st_size)
