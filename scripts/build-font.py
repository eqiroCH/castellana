"""Builds src/fonts/castellana-sans.woff2 from the variable Mona Sans (OFL 1.1, github.com/github/mona-sans).

    python3 scripts/build-font.py <MonaSans[wdth,wght].ttf>          needs: fonttools, brotli

- only the axis ranges the design uses: width 100 to 125, weight 400 to 620
- Latin, Latin-1 and Latin Extended-A
- the tabular zero loses its slash, which looks like code in a price list
- renamed, because «Mona» is a reserved font name
"""
import os, sys
from fontTools.subset import Options, Subsetter
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

src = sys.argv[1]
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../src/fonts/castellana-sans.woff2")

f = TTFont(src)
# The slash of the tabular zero is a contour of its own (the third one): cut it out of outline and variations.
variations = f["gvar"].variations["zero.tf"]  # decoded lazily with the point count of the glyph, so read it first
glyph = f["glyf"]["zero.tf"]
outer, inner, slash = glyph.endPtsOfContours
keep, drop = inner + 1, slash - inner
glyph.coordinates = GlyphCoordinates(list(glyph.coordinates)[:keep])
glyph.flags = glyph.flags[:keep]
glyph.endPtsOfContours = [outer, inner]
glyph.numberOfContours = 2
for variation in variations:
    variation.coordinates = variation.coordinates[:keep] + variation.coordinates[keep + drop :]

opt = Options()
opt.layout_features = ["kern", "mark", "mkmk", "liga", "ccmp", "locl", "case", "tnum", "lnum"]
opt.flavor = "woff2"
opt.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]
opt.notdef_outline = True
s = Subsetter(opt)
ranges = [(0x20, 0x7E), (0xA0, 0x17F), (0x2010, 0x2026), (0x2030, 0x203A)]
s.populate(unicodes=[u for a, b in ranges for u in range(a, b + 1)] + [0x2C6, 0x2DA, 0x2DC, 0x20AC, 0x2122, 0x2212, 0xD7])
s.subset(f)
f = instancer.instantiateVariableFont(f, {"wdth": (100, 100, 125), "wght": (400, 420, 620)})

for rec in list(f["name"].names):
    if rec.nameID in (1, 16): rec.string = "Castellana Sans"
    elif rec.nameID == 4: rec.string = "Castellana Sans Regular"
    elif rec.nameID == 6: rec.string = "CastellanaSans-Regular"
    elif rec.nameID == 3: rec.string = "CastellanaSans;based on an OFL 1.1 font by The Mona Sans Project Authors"
f.flavor = "woff2"
f.save(out)
print(out, os.path.getsize(out), "bytes", [(a.axisTag, a.minValue, a.defaultValue, a.maxValue) for a in f["fvar"].axes], len(f.getGlyphOrder()), "glyphs")
