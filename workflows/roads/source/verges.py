"""Clip vegetated plots and traffic islands to the same BGT road window."""
import json
from concurrent.futures import ThreadPoolExecutor
from pyproj import Transformer
from shapely.geometry import box,shape,mapping
from shapely.ops import transform
from acquire import CACHE,RECORDS,NL,download,save_json,fetch_material

def vegetation(site):
    key=site[0];rec=json.loads((RECORDS/(key+'.json')).read_text());ex,ny=rec['center_east_north_m'];h=rec['span_m']/2
    clip=box(ex-h,ny-h,ex+h,ny+h)
    rd=Transformer.from_crs(4326,28992,always_xy=True)
    rows=[];urls={}
    for layer in ['begroeidterreindeel','ondersteunendwegdeel','onbegroeidterreindeel']:
        link=rec['footprints'].replace('/wegdeel/',f'/{layer}/');urls[layer]=link
        result=json.loads(download(link))
        if any(link['rel']=='next' for link in result['links']):raise ValueError('paged landscape')
        for f in result['features']:
            p=f['properties']
            if p.get('eind_registratie') or p.get('termination_date') or (p.get('relatieve_hoogteligging') or 0)<0:continue
            g=transform(rd.transform,shape(f['geometry'])).buffer(0).intersection(clip)
            if g.area<.03:continue
            rows.append(dict(layer=layer,id=p['lokaal_id'],purpose=p.get('functie'),surface=p.get('fysiek_voorkomen'),geometry=mapping(g)))
    save_json(CACHE/key/'verges.json',rows);rec['landscape_sources']=urls;rec['landscape_ids']=[r['id'] for r in rows];save_json(RECORDS/(key+'.json'),rec)
    print(key,len(rows),flush=True)
if __name__=='__main__':
    with ThreadPoolExecutor(max_workers=5) as ex:
        assets=[ex.submit(fetch_material,k) for k in ['grass_ground','brown_mud']]
        list(ex.map(vegetation,NL))
        print([a.result() for a in assets])
