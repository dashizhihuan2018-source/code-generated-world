#!/usr/bin/env python3
"""Build one asset to any writable absolute .glb path, offline."""
import argparse
import pathlib
from catalog import ITEMS,PREFIX
import buildings
from mesh import Mesh

def build(asset_id,output):
    if not asset_id.startswith(PREFIX) or asset_id[len(PREFIX):] not in ITEMS:raise ValueError('Unknown full asset ID: '+asset_id)
    if not output.is_absolute() or output.suffix.lower()!='.glb':raise ValueError('Expected an absolute output path ending in .glb')
    key=asset_id[len(PREFIX):]
    mesh=Mesh(sum((i+1)*ord(c) for i,c in enumerate(asset_id)))
    getattr(buildings,ITEMS[key][0])(mesh);mesh.export(output)
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('id');p.add_argument('output',type=pathlib.Path)
    args=p.parse_args();build(args.id,args.output)
