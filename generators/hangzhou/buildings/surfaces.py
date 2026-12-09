"""Tileable albedo and tangent normals synthesized from periodic noise and wood grain."""
import functools
import math
import random
import struct
import zlib

def chunk(tag, data):
    return struct.pack('>I', len(data)) + tag + data + struct.pack('>I', zlib.crc32(tag + data))

def png(rows, size):
    info = struct.pack('>IIBBBBB', size, size, 8, 2, 0, 0, 0)
    return b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', info) + chunk(b'IDAT', zlib.compress(b''.join(b'\0'+bytes(row) for row in rows), 5)) + chunk(b'IEND', b'')

# The raster represents 0.8 m. Base colors are authored in the material table.
@functools.lru_cache()
def surface(kind):
    res = 512
    rng = random.Random(184 + sum(map(ord,kind)))
    layers = []
    for freq,amp in [(4,.38),(13,.27),(37,.19),(91,.12)]:
        grid=[[rng.uniform(-1,1) for _ in range(freq)] for _ in range(freq)]
        coord=[(i*freq//res,(i*freq/res)%1) for i in range(res)]
        layers.append((grid,coord,freq,amp))
    heights=[]; colors=[]
    for y in range(res):
        row=[]; rgb=bytearray()
        for x in range(res):
            noise=0
            for grid,coord,n,amp in layers:
                a,u=coord[x];b,v=coord[y];u=u*u*(3-2*u);v=v*v*(3-2*v)
                g=grid[b];h=grid[(b+1)%n]
                noise+=amp*((1-v)*(g[a]*(1-u)+g[(a+1)%n]*u)+v*(h[a]*(1-u)+h[(a+1)%n]*u))
            u=x/res;v=y/res; speck=rng.uniform(-1,1)
            if kind=='grain':
                phase=2*math.pi*(v*32+.39*math.sin(u*2*math.pi+.4)*math.sin(v*6*math.pi)+.16*math.sin(v*12*math.pi)+noise*.33)
                annual=(.5+.5*math.cos(phase))**8
                h=noise*.15-annual*.21+speck*.05
                intensity=228+noise*23-annual*23+speck*7
            elif kind=='metal':
                h=speck*.045+noise*.09
                intensity=236+noise*18+speck*3
            elif kind=='grey-course':
                # Four wythes per tile, staggered headers. The small noise warp softens mortar edges.
                yy=y/128+noise*.035
                xx=x/256+.5*(math.floor(yy)%2)+noise*.015
                edge=min((xx%1)*256,(1-xx%1)*256,(yy%1)*128,(1-yy%1)*128)
                mix=min(1,max(0,(edge-.8)/3.5))
                variation=math.sin(2.17*math.floor(yy)%6+4.63*(math.floor(xx)%2))*9
                intensity=179+mix*(33+variation)+noise*46+speck*10
                h=mix*.91+noise*.35+speck*.095
            elif kind=='fired':
                h=noise*.55+speck*.24
                intensity=216+noise*50+speck*12
            elif kind=='mineral':
                h=noise*.8+speck*.32
                intensity=215+noise*59+speck*15
            else:
                h=noise*.38+speck*.15
                intensity=228+noise*36+speck*9
            row.append(h); shade=int(max(0,min(255,intensity)))
            rgb.extend((shade,shade,shade))
        heights.append(row);colors.append(rgb)
    normals=[]
    for y in range(res):
        row=bytearray()
        for x in range(res):
            dx=(heights[y][(x-1)%res]-heights[y][(x+1)%res])*.85
            dy=(heights[(y+1)%res][x]-heights[(y-1)%res][x])*.85
            inv=1/math.sqrt(dx*dx+dy*dy+1)
            row.extend((round((dx*inv+1)*127.5),round((dy*inv+1)*127.5),round((inv+1)*127.5)))
        normals.append(row)
    return png(colors,res),png(normals,res)

# Display colors are given in sRGB. Type determines relief and roughness.
MATERIALS={
 'oak':('grain','#a97948',.71,0),'cedar':('grain','#955c39',.73,0),'ebony':('grain','#574636',.77,0),'creamwood':('grain','#d3c5a0',.62,0),'greenwood':('grain','#66816b',.67,0),
 'brick':('fired','#b76e50',.89,0),'ochre':('fired','#c99161',.85,0),'tile':('fired','#b9704b',.78,0),'slate':('mineral','#53616a',.8,0),
 'stone':('mineral','#a49b86',.88,0),'sandstone':('mineral','#d4b58c',.84,0),'basalt':('mineral','#60615c',.86,0),'mortar':('plaster','#9b9485',.92,0),'lime':('plaster','#e4ddc4',.91,0),'concrete':('mineral','#b9b5aa',.9,0),
 'iron':('metal','#434c4b',.47,.52),'zinc':('metal','#87928c',.44,.55),'copper':('metal','#769387',.54,.49),'brass':('metal','#c49e5d',.34,.69),'redmetal':('metal','#a74939',.52,.4),'enamel':('metal','#376f70',.4,.42),
 'glass':(None,'#abc4bb',.20,.04),'bottle':(None,'#568383',.26,.1),'bulb':(None,'#ffe7ac',.32,.12),'leaf':(None,'#517357',.83,0),'soil':('mineral','#55473a',.96,0),'ink':('plaster','#514d44',.65,0),'recess':(None,'#363b36',.94,0),'linen':('plaster','#c7bda8',.94,0)
}

MATERIALS.update({
 'roofgrey':('fired','#54616a',.84,0),'ridge':('fired','#717775',.82,0),
 'pine':('grain','#845f42',.72,0),'lacquer':('grain','#813c30',.43,0),
 'ashwood':('grain','#665040',.72,0),'bamboo':('grain','#b19865',.67,0),
 'chalk':('plaster','#e1dac6',.88,0),'granite':('mineral','#9e9c91',.89,0),
 'bluestone':('mineral','#717976',.83,0),'greybrick':('grey-course','#909392',.92,0),
 'indigo':('plaster','#345664',.87,0),'silk':('plaster','#d5ba8b',.59,0),
 'paper':('plaster','#eadbb5',.76,0),'tea':('mineral','#707657',.94,0)
})
