"""Hofplein lines traced from the 2024 orthophoto in a 720 × 720 reference frame."""
import numpy as np
from shapely.geometry import Polygon, LineString
from shapely.ops import unary_union
from PIL import Image

def pavement_markings():
    paths=[]
    def pixel(x,y):return ((x-360)*.1,(360-y)*.1)
    def stroke(points,width):
        return LineString([pixel(*p) for p in points]).buffer(width/2,cap_style='flat',join_style='round')
    # Two distinct arrows in the north approach: straight and a left-turn arrow.
    def arrow(tip,tail,length,width,head):
        a=np.array(tip,dtype=float);b=np.array(tail,dtype=float)
        axis=(a-b)/np.linalg.norm(a-b);side=np.array([-axis[1],axis[0]])
        neck=a-axis*length
        return Polygon([pixel(*p) for p in [a,neck+side*head,neck+side*width,b+side*width,b-side*width,neck-side*width,neck-side*head]])
    paths.append(arrow((432,34),(482,60),15,1.25,4.2))
    paths.append(stroke([(466,87),(443,75),(438,72.6),(434.5,71.6),(431.4,71.9),(427,73.7)],.24))
    paths.append(arrow((415.3,78),(432.2,71.8),12.5,1.2,4.5))
    # Visible dash centres and local tangent directions are independent of raster contours.
    for x,y,ang in [(42,61,-24),(87,43,-20),(128,29,-16),(164,18,-12),(203,10,-7),
                    (540,29,29),(574,49,29),(609,67,28),(648,84,24),(687,99,22),
                    (548,115,26),(582,132,27),(618,153,27)]:
        angle=np.deg2rad(ang);dx,dy=4.6*np.cos(angle),4.6*np.sin(angle)
        paths.append(stroke([(x-dx,y-dy),(x+dx,y+dy)],.24))
    paths.append(stroke([(305,13),(327,17),(350,23),(374,31),(395,40),(418,52),(516,100)],.22))
    paths.append(stroke([(675,192),(686,216),(697,245),(706,276),(714,315),(718,354)],.16))
    return unary_union(paths)

def paint_material(model,asphalt,jpeg):
    # Reuse actual grain as fine variation within an otherwise clean paint silhouette.
    gray=np.asarray(Image.open(asphalt).convert('L').resize((1024,1024)),'float32')/255
    grain=np.clip((gray-np.quantile(gray,.12))/.33,0,1)
    tone=.60+.29*grain
    image=Image.fromarray(np.uint8(255*np.stack([tone,tone*.987,tone*.95],axis=-1)))
    tex=model.texture('Weathered traffic paint',jpeg(image,92))
    return model.material('Hand-traced white traffic paint',base=tex,roughness=.82)
