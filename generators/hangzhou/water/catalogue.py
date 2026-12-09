"""Place evidence, original design briefs and metre-scale camera settings."""
lake='https://westlake.hangzhou.gov.cn/module/download/downfile.jsp?classid=0&filename=3c291a27ea6b4ff5be179b71b0c2b759.pdf#page=24'
village='https://westlake.hangzhou.gov.cn/module/download/downfile.jsp?classid=0&filename=ba38d6f8953b4e23a327c06c61d57a3e.pdf'
places=[
 ('quyuan-lotus','曲院荷区 · 雨珠荷浦','西湖曲院风荷荷区','夏末','挺水莲蓬、卷叶与残瓣从湖泥生起，雨滴在叶间明水留下细小圆波。','三簇果期莲蓬的蜂窝果孔、半卷幼叶和落雨浅湾。',lake,'报告列出曲院风荷与西湖夏荷景观。选取结果期和雨后水面，种植间距、地形与莲蓬均为原创。',[.86,.76,1.17],[-.10,.19,.0],40),
 ('sudi-willow','苏堤柳岸 · 扫水根湾','西湖苏堤湖岸','春','岸头柳根露出湿泥，低枝掠过湖面，背风根湾积下窄叶。','横向伸出的根盘、下垂春梢和岸侧风浪在同一水线相接。',lake,'报告记录西湖堤岸的桃柳景观和苏堤。柳根冲刷、枝条长度及近水浅湾为场景设计。',[1.43,1.17,1.61],[-.31,.43,.02],47),
 ('qiuxue-reeds','秋雪庵芦滩 · 芦根静汊','西溪湿地秋雪庵周边','深秋','斜向芦滩伸入浅水，花序迎风下垂，芦秆背流面形成静水袋。','成簇节秆、分枝羽状花序和折入芦根间的窄汊。','https://eng.hangzhou.gov.cn/col/col811217/art/2026/art_203b8c507e7941918e7ae0d2de550989.html','杭州市政府报道引述湿地运营方并定位秋雪庵周边秋芦滩。泥滩断面与水动力为类型化设计。',[1.54,1.07,1.74],[-.04,.47,.0],44),
 ('xixi-pond-cut','西溪塘基 · 双塘过水口','西溪河塘湿地','初夏','窄土塘基分隔两片水，漫过石底缺口的细流在低塘展开。','斜向塘基、桩束护肩、两侧不同水位及贯通土基的浅口。','https://rsis.ramsar.org/RISapp/files/RISrep/CN1867RIS.pdf#page=4','杭州西溪湿地申报表记录河流与池塘组成的复合湿地。塘基、束桩和水位差为原创的局部塘口。',[1.12,.94,1.30],[.04,.025,.03],44),
 ('qiaoxi-water-steps','桥西河埠 · 石阶拍水','京杭大运河桥西历史街区','夏','分块石阶逐级沉入运河，船波沿阶鼻反射，水线留在石缝。','嵌入驳岸缺口的错缝踏步，前两阶没水，两侧石墙围合。','https://www.zjdx.gov.cn/art/2021/2/19/art_1229663282_52292.html','浙江省委党校现场教学资料记录沿运河民居与埠头。石阶排布、湿痕和船波为原创河埠类型。',[1.0,.85,1.39],[.06,.09,-.09],44),
 ('xiaohe-wharf','小河泊位 · 护舷尾涡','大运河小河公园附近泊位','秋','系泊平台下的三根护桩迎着船行波，桩间形成弯曲尾涡。','悬挑木平台、系缆柱、护舷与穿桩后的分叉波纹。','https://epb.hangzhou.gov.cn/module/download/downfile.jsp?classid=0&filename=98a34a945dc549aabe5113e890d8cbaa.pdf','小河换乘站工程环境影响报告确认该段客运码头用途。小型靠泊构造与水纹仅示意此类水域。',[1.53,.81,1.31],[-.01,.05,.18],44),
 ('qiantang-bore','钱塘潮头 · 浅滩卷浪','钱塘江萧山段潮滩','秋汛','水位突升的潮头斜过沙脊，紊动白沫夹着含沙江水向滩边推进。','前后水位不同的弧形潮锋、破碎泡顶和前缘裸露沙纹。','https://epb.hangzhou.gov.cn/module/download/downfile.jsp?classid=0&filename=20c5fc1c3a694bbea93c22682193f85c.pdf#page=135','萧围西线提标加固工程环评说明河口涌潮和河槽收缩。模型选取局部低潮锋，波高不作实测数据。',[.79,.70,1.06],[-.18,.13,.027],49),
 ('jiuxi-confluence','九溪山涧 · 双支汇流','九溪十八涧杨梅岭一带','初秋','两支浅水绕过砾石舌汇合，石后留有水舌和深潭。','Y 形沟床、汇入口楔形砾洲、不同流向的两支近底波列。',village+'#page=8','风景区村庄规划写明杨梅岭为九溪发源地、群坞来水汇流。Y 形口、砾洲形态与水床尺度为原创。',[1.15,1.01,1.51],[.03,.03,.0],44),
 ('longjing-tea-runoff','龙井茶坡 · 雨后行间水','龙井村茶园坡脚','春雨后','两行茶树之间的雨水顺红土细沟下泄，在坡脚沉下细砂。','起垄茶行、锯齿茶叶、顺垄雨蚀槽与末端沉积扇。',village+'#page=14','龙井村村庄规划给出茶园、地势和水系。雨蚀沟、茶树行距及坡脚沉积为本件设计。',[.88,.82,1.37],[.0,.09,.05],44),
 ('longjing-spring-eye','龙井泉池 · 石隙浮泉','龙井景区泉池环境','春','地下水从细砾泉眼上涌，池缘砌石的窄缺口向外泄水。','折角石围池、泉眼翻砂、环波与低位泄水槽相连。',lake,'报告将龙井泉池列为西湖文化景观史迹。石池轮廓、泉眼位置和溢槽为原创，供茶山泉池环境使用。',[.87,.83,1.20],[.02,.01,.0],44)
]
ASSETS={key:(name,description,structure,key.replace('-','_'),eye,aim,fov) for key,name,site,season,description,structure,url,note,eye,aim,fov in places}
LOCAL={key:dict(scene=site,season=season,localSource=url,localNote=note) for key,name,site,season,description,structure,url,note,*_ in places}
