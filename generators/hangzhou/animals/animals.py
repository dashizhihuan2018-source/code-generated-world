"""Hangzhou catalogue, local evidence, metric scale and model-based camera targets."""
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from geometry import Model
from birds import build_bird,SKELETONS
from vertebrates import squirrel,frog,crucian
from invertebrates import crab,butterfly

PREFIX='animals-proc-hz-'
REPORT='https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3249/site/attach/0/84349e5a9b904944a4daea7b1045823b.pdf#page='
MANDARIN='https://www.forestry.gov.cn/u/cms/www/202312/19210325f35c.pdf#page=23'
MORMON='https://www.guandie.cn/o/59651'
# Name, scientific name, design extent, local setting, season, record, field note, form, closeup target, directions and crop.
DATA={
 'little-egret':('白鹭','Egretta garzetta',.595,'西溪浅滩水缘','春季',177,'西溪鸟类数量表列有白鹭。浅滩跨步为场景设计。','细长反曲颈连至矛状黑喙，长黑胫下分出黄色趾爪，肩部生有纤长饰羽。',(.25,0,1.48),(.87,-2.4,.69),(.62,-2,.45),.55),
 'night-heron':('夜鹭','Nycticorax nycticorax',.585,'西溪鱼塘岸边','夏季',178,'西溪监测表记录夜鹭。岸旁蹲候表现其缩颈姿态。','宽肩、短收颈和厚喙形成伏候轮廓，暗色顶冠后垂枕羽，红虹膜邻接灰色耳羽。',(.32,0,.99),(.82,-2.2,.64),(.59,-2,.54),.51),
 'mandarin':('鸳鸯','Aix galericulata',.449,'西溪林荫水湾','冬季',MANDARIN,'国家林草局名录第 200 项将鸳鸯列为杭州西溪该栖息地的主要保护物种。','雄鸟扁喙与颊侧扇羽相接，两枚橙色帆状三级飞羽高于折翼，蹼膜连接前三趾。',(.06,-.08,.72),(.65,-2.15,.79),(.34,-2.13,.95),.69),
 'kingfisher':('普通翠鸟','Alcedo atthis',.165,'西溪河汊岸边','夏季',178,'西溪调查表单独列出普通翠鸟。低处向水面守望为展示场景。','大头前伸长而直的喙，蓝背连短尾；胸腹棕橙、两足低矮，翼上有浅蓝覆羽斑。',(.19,0,.91),(.70,-2.3,.69),(.41,-2,.50),.54),
 'light-vented-bulbul':('白头鹎','Pycnonotus sinensis',.188,'西溪堤畔林缘','春季',179,'西溪监测记录白头鹎并给出数量。布景选林缘低枝。','小型鸣禽脑后呈白斑，深色眼线接短尖喙，橄榄折翼下伸出狭长尾羽。',(.24,0,.84),(.70,-2.25,.63),(.54,-2,.56),.47),
 'pallas-squirrel':('赤腹松鼠','Callosciurus erythraeus',.375,'西溪河堤林下','秋季',184,'兽类名录及随后样线表均记录赤腹松鼠。模型取林下停步姿态。','后肢折叠承重，短前掌近胸，弓起的蓬松长尾有定向针毛，耳廓与吻垫分立。',(.26,-.04,.82),(.85,-2.0,.57),(.71,-2,.55),.51),
 'pond-frog':('金线侧褶蛙','Pelophylax plancyi',.083,'西溪静水塘草岸','夏季',171,'两栖分布表记录金线侧褶蛙。草岸用于呈现伏姿与背褶。','楔形吻端、外突双眼、鼓膜和两条隆起背褶连续可追踪，弯折后肢末端具趾蹼。',(.16,-.06,.282),(.95,-1.62,.93),(.70,-1.9,1.24),.62),
 'crucian-carp':('鲫','Carassius auratus',.238,'西溪鱼塘水下','秋季',200,'西溪鱼类调查表列有鲫，并标作实地记录。此件采用淡水野生体色。','深侧扁躯干披覆错列圆鳞，鳃盖后有胸鳍，背鳍长且较高，尾鳍分叉。',(.32,-.05,.46),(.59,-2.45,.58),(.51,-2.0,.58),.56),
 'mitten-crab':('中华绒螯蟹','Eriocheir sinensis',.169,'西溪淡水河汊泥岸','秋季',193,'西溪大型水生无脊椎调查列出中华绒螯蟹。此处采用淡水阶段的泥岸场景。','前侧缘各具四齿，眼柄向前外伸，四对步足关节弯折；绒毛覆盖钳掌，两指浅色。',(.32,-.40,.245),(1.43,-1.45,1.84),(1.24,-1.46,1.23),.63),
 'common-mormon':('玉带凤蝶','Papilio polytes',.089,'杭州江洋畈林缘','秋季',MORMON,'杭州 2026 年 10 月有摄影观测；江洋畈所在地另见 LOCALITIES.md 中的观察者访谈。','雄蝶前翅狭尖，后翅带白色斑带与尾突；六条足、棒状触角与卷曲口器独立成形。',(-.16,-.35,.34),(.71,-1.03,2.87),(.41,-.79,2.1),.59),
}
OTHER={'pallas-squirrel':squirrel,'pond-frog':frog,'crucian-carp':crucian,'mitten-crab':crab,'common-mormon':butterfly}
def build(asset_id,dest):
    slug=asset_id.removeprefix(PREFIX)
    if asset_id!=PREFIX+slug or slug not in DATA:raise SystemExit('Unknown Hangzhou id: '+asset_id)
    m=Model(42)
    if slug in SKELETONS:build_bird(m,slug)
    else:OTHER[slug](m)
    m.export(dest,asset_id,DATA[slug][2],DATA[slug][8])

if __name__=='__main__':
    args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
    if len(args)!=2:raise SystemExit('Usage: build_one.py <asset-id> <output.glb>')
    build(*args)
