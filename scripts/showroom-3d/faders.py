"""One place for the light desk. Values = gain per light group (scalar or RGB)."""
NIGHT = dict(sign=.42, key=1.0, rim=1.25, flank=.62, nose=.6, edge=.62, wash=(.60, .53, .45), washl=(.105, .10, .10), gallery=.6, fill=1.2, head=1.0, beam=.22)
DAY = dict(sign=.55, key=.8, rim=.7, flank=.35, nose=.35, edge=.3, wash=(.9, .86, .8), washl=(.7, .68, .65), fill=2, day=.62, head=.8, beam=0)
# lights that change together in the film
CUE = dict(sign="sign", key="key", rim="key", flank="key", nose="key", edge="key", wash="wash", washl="wash", head="head", beam="beam", fill="fill")
# empty bay for the real listing photos: only the strip at the foot of the wall and a little light on the floor
BAY = dict(glow=(.215, .208, .198), glowl=(.085, .084, .082), glowr=(.05, .052, .055), key=.19, day=.02, fill=1.0)
# container wall of the import section in the evening: mast light, a warm lamp above the wall, tubes in the open box, daytime running lights
YARD = dict(flood=(.055, .058, .063), lamp=(.28, .255, .225), box=1.5, carkey=1.4, head=1.8, beam=.14, fill=2.0)
YARD_OFF = dict(YARD, box=.04, carkey=0, head=0, beam=0)
SKIN = dict(flood=(.25, .245, .235), fill=3.0)
