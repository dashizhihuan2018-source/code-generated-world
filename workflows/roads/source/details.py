"""Get BGT utility points and tram rails for the ten measured street windows."""
from concurrent.futures import ThreadPoolExecutor
import json
from pyproj import Transformer
from shapely import get_parts
from shapely.geometry import shape, box, mapping
from shapely.ops import transform
from acquire import CACHE, RECORDS, NL, download, save_json, collect_nl, fetch_material
EXTRA = ['asphalt_04','herringbone_pavement','cobblestone_pavement','pavement_05']
def details(site):
    key=site[0]; record=json.loads((RECORDS/(key+'.json')).read_text())
    extent=record['span_m']/2; x,y=record['center_east_north_m']
    bounds=box(x-extent,y-extent,x+extent,y+extent)
    links={}; result=[]
    transform_rd=Transformer.from_crs(4326,28992,always_xy=True).transform
    for layer in ['put','spoor','paal']:
        links[layer]=record['footprints'].replace('/wegdeel/',f'/{layer}/')
        data=json.loads(download(links[layer]))
        if any(link['rel']=='next' for link in data['links']):raise ValueError('Paged detail data')
        for feat in data['features']:
            p=feat['properties']
            if p.get('eind_registratie') or p.get('termination_date') or (p.get('relatieve_hoogteligging') or 0)<0: continue
            g=transform(transform_rd,shape(feat['geometry'])).intersection(bounds)
            if g.is_empty:continue
            result.append(dict(id=p['lokaal_id'],layer=layer,kind=p.get('plus_type') or p.get('functie_spoor') or p.get('type'),geometry=mapping(g)))
    save_json(CACHE/key/'details.json',result)
    record['detail_sources']=links
    record['detail_ids']=[r['id'] for r in result]
    save_json(RECORDS/(key+'.json'),record)
    print(key,len(result),flush=True)
if __name__=='__main__':
    with ThreadPoolExecutor(max_workers=5) as ex:
        list(ex.map(fetch_material,EXTRA))
        list(ex.map(details,NL))
