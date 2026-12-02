#!/usr/bin/env python3
"""Build one original metric Y-up GLB without external dependencies."""
import argparse
from catalog import MODELS,PREFIX
from geometry import Model

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('id',choices=[PREFIX+s for s in MODELS])
    parser.add_argument('output')
    args=parser.parse_args()
    model=Model()
    slug=args.id[len(PREFIX):]
    MODELS[slug](model)
    # Watercraft use the designed waterline, land vehicles the lowest tread.
    points=[p for data in model.parts.values() for p in data[0]]
    origin=[(min(p[k] for p in points)+max(p[k] for p in points))/2 for k in range(3)]
    waterline={'sculling-awning':.26,'pavilion-barge':.43,'electric-runabout':.22,'canal-ferry':.61,'festival-dragon':.20,'racing-single':.11}
    origin[1]=waterline[slug] if slug in waterline else min(p[1] for p in points)
    for pos,_,__,___ in model.parts.values():
        pos[:]=[tuple(x-o for x,o in zip(p,origin)) for p in pos]
    model.export(args.output)
if __name__=='__main__': main()
