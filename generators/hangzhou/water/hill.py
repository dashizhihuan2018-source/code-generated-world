"""Tea-country ravine, row drainage and stone-lined spring. All dimensions in metres."""
import numpy as np
from mesh import TAU
from processes import relief,clods,sediment_fan
from shoreline import noise,grid,bedmesh,unitflow,gravel,limb,leaf,grass,course

def jiuxi_confluence(m):
    x,z=grid(1.59,1.57,1.5,n=211)
    def channel(x,z):
        stem=.12*np.sin(2.9*z)+.07*z
        forks=.83*np.maximum(-z-.11,0)
        return np.minimum(abs(x-stem-forks)/(.30+.05*np.cos(z*3)),abs(x-stem+forks)/(.33+.06*np.cos(2.6*z)))
    def level(x,z):return .021-.074*z-.035*np.tanh((z-.28)/.09)
    def bed(x,z):
        r=channel(x,z);return level(x,z)+.144*np.tanh((r-1.08)*1.14)+.049*relief(x,z,481)-.105*np.exp(-((x-.21)/.36)**2-((z-.71)/.46)**2)+.029*noise(x,z)
    h=bed(x,z);L=level(x,z);bedmesh(m,'streamgravel',x,z,h,L)
    H=L+.009*np.sin(20*z+np.sign(x)*7*x+.83*np.sin(6*x))*np.exp(-channel(x,z))
    unitflow(m,'溪支合流',x,z,H,h,'spring',[(.08,.41,.0033,50,4.7)])
    for X,Z,R in [(-.63,-.71,.23),(.57,-.88,.26),(.30,.29,.24),(-.40,.14,.22),(.32,.91,.19)]:
        # Eroded slab with a slanted fracture plane and an asymmetric upstream face.
        a,t=np.meshgrid(np.linspace(0,TAU,47),np.linspace(.001,np.pi-.001,22))
        u=np.cos(a)*np.sin(t);v=np.sin(a)*np.sin(t);w=np.cos(t)
        q=.94+.083*np.sin(4*a+X)*np.sin(t)**2+.041*np.cos(7*a+t)
        dx=R*np.sign(u)*abs(u)**.70*q;dz=R*.68*np.sign(v)*abs(v)**.76*q
        ht=R*.68*np.sign(w)*abs(w)**.8
        ht=np.minimum(ht,R*.45+.30*dx-.25*dz+.010*np.sin(24*dx))
        xx=X+dx+.19*dz;zz=Z+dz-.16*dx
        yy=bed(X,Z)+R*.22+ht
        wet=np.clip((yy-level(xx,zz)+.016)/.065,0,1).reshape(-1,1)
        tint=(.67+.28*wet)*np.array([.88,.92,.94])
        m.grid('溪石破水面','schist',xx,yy,zz,shade=tint,reverse=True)
    # Gravel is coarse and armoured at the fork head, finer towards the low
    # tail. Oblique imbrication follows each branch rather than a global grid.
    q=m.rng
    for i in range(470):
        Z=q.uniform(-1.25,.91);side=q.choice([-1,1]);stem=.12*np.sin(2.9*Z)+.07*Z
        fork=.83*max(-Z-.11,0);X=stem+side*fork+q.normal(0,.225)
        d=channel(X,Z)
        if d>1.53:continue
        grad=np.clip((-Z+.29)/1.32,0,1)
        r=q.uniform(.007,.022)+grad**1.8*q.uniform(.004,.059)
        Y=bed(X,Z)+r*.065
        aa,tt=np.meshgrid(np.linspace(0,TAU,11),np.linspace(.02,np.pi-.02,7))
        theta=side*.57+.21*np.cos(Z*3)+q.normal(0,.26);u=r*np.cos(aa)*np.sin(tt);v=r*.59*np.sin(aa)*np.sin(tt)
        color=q.uniform(.51,.93)*np.array([1.0,.95,.82])
        m.grid('按汊流排列的分级砾石','schist' if i%5==0 else 'greyash',X+u*np.cos(theta)-v*np.sin(theta),Y+r*.34*np.cos(tt)+.20*u,Z+u*np.sin(theta)+v*np.cos(theta),shade=color,reverse=True)
    q=m.rng
    for i in range(6):
        X=q.uniform(-.78,.9);Z=q.uniform(-1,1.06)
        if bed(X,Z)<level(X,Z)-.02:
            leaf(m,'溪中落叶','bamboo',(X,level(X,Z)+.006,Z),(.087,-.001,.030),.016,.003)

def longjing_tea_runoff(m):
    x,z=grid(1.37,1.54,2.07)
    def grade(x,z):return .16-.155*z
    def line(z):return .147*np.sin(3.4*z)+.037*z+.055*np.sin(7.9*z+.49)
    def bed(x,z):
        d=x-line(z)
        ridge=.14*np.exp(-((abs(x)-.74)/.27)**2)
        fan=.045*np.exp(-((z-.98)/.48)**2-(x/.51)**2)
        width=.13+.085*np.exp(-((z-1.01)/.41)**2)+.056*np.cos(z*5.4)+.047*np.tanh(d*8)
        scar=.086*np.exp(-((d-.16)/.15)**2-((z-.34)/.23)**2)+.093*np.exp(-((d+.20)/.17)**2-((z+.32)/.31)**2)
        return grade(x,z)+ridge-.128*np.exp(-(d/width)**2)+fan-scar+.057*relief(x,z,6028)
    def level(x,z):return grade(x,z)-.046+.032*np.exp(-((z-.99)/.42)**2)
    h=bed(x,z);H=level(x,z);bedmesh(m,'redsoil',x,z,h,H)
    H=H+.0035*np.sin(31*z+5*x+.53*np.cos(11*x));unitflow(m,'雨后行沟细流',x,z,H,h,'tea')
    for z0,side in [(.40,1),(-.26,-1),(.88,-1),(-.82,1)]:
        clods(m,bed,line(z0)+.13*side,z0,.052,'hz-wetred')
    sediment_fan(m,line(.59),.59,bed,level,.42,1.61,'driftsand')
    q=m.rng
    for side in [-1,1]:
        for loc in ([-1.13,-.69,-.46,.19,.53,.94] if side<0 else [-1.0,-.41,-.08,.45,.81,1.04]):
            X=side*(.74+q.uniform(-.07,.07));Z=loc+q.uniform(-.055,.055);Y=bed(X,Z)-.012
            for j in range(q.integers(3,6)):
                a=j*2.4+q.uniform(-.68,.68);length=q.uniform(.15,.33);ht=q.uniform(.15,.47)
                t=np.linspace(0,1,13);P=np.c_[X+length*np.cos(a)*t**1.27,Y+ht*t,Z+length*np.sin(a)*t**1.27]
                limb(m,'茶树木质侧枝','bark',P,.013-.010*t,8)
                for k in [4,7,10,12]:
                    turn=a+(-1)**k*1.12;length2=q.uniform(.077,.125);end=P[k]+[length2*np.cos(turn),q.uniform(.035,.080),length2*np.sin(turn)]
                    limb(m,'茶梢叶柄','stem',[P[k],end],.0022,6)
                    for i in range(2 if k==12 else q.integers(2,5)):
                        ori=turn+q.uniform(.57,1.19)*(i-1);v=q.uniform(.039,.074) if k==12 else q.uniform(.055,.142)
                        leaf(m,'细锯齿茶叶','tea' if k<12 else 'sprig',end,(v*np.cos(ori),.014+.018*i,v*np.sin(ori)),v*q.uniform(.12,.24),q.uniform(.004,.021),q.uniform(-.024,.004),.052)
    gravel(m,bed,(.06,.98),(.28,.26),97,(.0026,.014),'driftsand')
    for i in range(11):
        Z=q.uniform(-1.2,.80);X=line(Z)+q.choice([-.16,.16]);s=q.uniform(.018,.043)
        m.stone('雨蚀泥团','redsoil',X,bed(X,Z),Z,s,s*.48,s*.81,n=11)

def longjing_spring_eye(m):
    x,z=grid(1.19,1.12,3.2)
    corners=np.array([[-.66,-.43],[-.36,-.72],[.32,-.70],[.62,-.39],[.62,.29],[.33,.59],[-.38,.59],[-.69,.27]])
    def bed(x,z):
        # Signed distances to each of the eight masonry faces.
        ds=[]
        for A,B in zip(corners,np.roll(corners,-1,axis=0)):
            dx,dz=B-A;ds.append((dx*(z-A[1])-dz*(x-A[0]))/np.hypot(dx,dz))
        d=np.min(np.stack(np.broadcast_arrays(*ds)),axis=0)
        inside=.112-.346/(1+np.exp(np.clip(-(d+.006)/.063,-55,55)))
        outlet=.085-.191*np.exp(-((x+.02)/.125)**4)
        return np.where(z>.53,np.minimum(inside,outlet),inside)+.012*noise(x,z)-.075*np.exp(-((x+.14)/.108)**2-((z+.11)/.097)**2)
    h=bed(x,z);H=.013-.050*np.clip((z-.56)/.39,0,1);bedmesh(m,'greyash',x,z,h,H)
    for idx,(A,B) in enumerate(zip(corners,np.roll(corners,-1,axis=0))):
        def wall(L,R):
            d=R-L;cx,cz=(L+R)/2;length=np.linalg.norm(d);ang=np.arctan2(d[1],d[0])
            course(m,'泉池折角砌石',(cx,-.156,cz),length,.113,.131,ang,2,'hz-wetstone')
            course(m,'分块青石压沿',(cx,.070,cz),length,.065,.167,ang,1,'greyash')
        if idx==5:
            wall(A,np.array([.111,.59]));wall(np.array([-.15,.59]),B)
        else:wall(A,B)
    unitflow(m,'泉眼涌纹和溢槽',x,z,H,h,'spring',[(-.14,-.11,.0066,65,4.4)])
    gravel(m,bed,(-.14,-.11),(.20,.17),139,(.002,.020),'driftsand')
    q=m.rng
    for i in range(20):
        X,Z=q.normal([-.14,-.11],[.027,.025]);y=bed(X,Z)+q.uniform(.01,.18);s=q.uniform(.0013,.0045)
        m.stone('泉眼上浮气泡','water-spring',X,y,Z,s,s*.88,s,n=9)
    for i in range(6):
        X=.78+q.uniform(-.083,.07);Z=q.uniform(-.61,.31);grass(m,(X,bed(X,Z),Z),6)
