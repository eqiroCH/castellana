"""One place for the light desk. Values = gain per light group (scalar or RGB)."""
NIGHT = dict(sign=.42, key=1.0, rim=1.25, flank=.62, nose=.6, edge=.62, wash=(.60, .53, .45), washl=(.105, .10, .10), gallery=.6, fill=1.2, head=1.0, beam=.22)
DAY = dict(sign=.55, key=.8, rim=.7, flank=.35, nose=.35, edge=.3, wash=(.9, .86, .8), washl=(.7, .68, .65), fill=2, day=.62, head=.8, beam=0)
# lights that change together in the film
CUE = dict(sign="sign", key="key", rim="key", flank="key", nose="key", edge="key", wash="wash", washl="wash", head="head", beam="beam", fill="fill")
