/**
 * 怪奇物语：霍金斯的秘密 - 游戏引擎
 * Stranger Things: Secrets of Hawkins - Game Engine
 */

// ===== 游戏状态 =====
const GameState = {
    currentScene: null,
    currentCharacter: null,
    clues: [],
    trustLevel: 50,
    choices: {},
    startTime: null
};

// ===== 角色数据 =====
const Characters = {
    mike: {
        name: '迈克',
        avatar: '👦',
        ability: '领导力',
        description: '天生的领导者，擅长团结团队',
        unlocked: true
    },
    lucas: {
        name: '卢卡斯',
        avatar: '👦🏾',
        ability: '弹弓',
        description: '实用主义者，永远准备战斗',
        unlocked: true
    },
    dustin: {
        name: '达斯汀',
        avatar: '🧑‍🦱',
        ability: '智慧',
        description: '智慧担当，吐槽之王',
        unlocked: true
    },
    eleven: {
        name: '小十一',
        avatar: '👩‍🦲',
        ability: '超能力',
        description: '拥有心灵感应和念力',
        unlocked: false
    }
};

// ===== 场景数据 =====
const Scenes = {
    // 第一幕：威尔的消失
    scene1: {
        id: 'scene1',
        title: '龙与地下城之夜',
        visual: '🎲',
        text: `<p>1983年11月6日，霍金斯。迈克家的地下室。</p>
               <p>桌上铺着龙与地下城的战役地图，骰子散落一地。你们正在与一只"Demogorgon"鏖战。</p>
               <p class="dialogue">迈克（DM）："威尔，你的精灵法师最后一击——需要投出15以上。"</p>
               <p>威尔紧张地搓搓手，掷出骰子……</p>`,
        choices: [
            { text: 'A. 诚实投出10 - 失败', next: 'scene1_fail' },
            { text: 'B. 偷偷拨动骰子到20 - 成功', next: 'scene1_cheat' }
        ]
    },
    scene1_fail: {
        id: 'scene1_fail',
        title: '龙与地下城之夜',
        visual: '😅',
        text: `<p>骰子在桌上滚动，最后停在10。</p>
               <p class="dialogue">威尔："该死，只有10……"</p>
               <p class="dialogue">达斯汀："没关系，威尔，下次运气会好的！"</p>
               <p>威尔笑了笑，把骰子收好。游戏结束后，他第一个站起来。</p>
               <p class="dialogue">威尔："我得走了，我妈说不能在外面太晚。"</p>
               <p>他背上书包，骑上自行车消失在夜色中……</p>`,
        choices: [
            { text: '继续', next: 'scene2' }
        ]
    },
    scene1_cheat: {
        id: 'scene1_cheat',
        title: '龙与地下城之夜',
        visual: '😏',
        text: `<p>威尔的手指悄悄拨动骰子，它滚到了20。</p>
               <p class="dialogue">威尔咧嘴笑："20！我击杀了它！"</p>
               <p class="dialogue">卢卡斯皱眉："等等，你刚才明明只投了10……"</p>
               <p class="dialogue">威尔："你看错了，卢卡斯！"</p>
               <p>卢卡斯还想说什么，但威尔已经收拾好东西。</p>
               <p class="dialogue">威尔："不管怎样，我得走了。明天见！"</p>
               <p>他匆匆骑车离开，比平时更早……</p>`,
        choices: [
            { text: '继续', next: 'scene2' }
        ]
    },
    scene2: {
        id: 'scene2',
        title: '回家的路',
        visual: '🚲',
        text: `<p>游戏结束，威尔独自骑车回家。</p>
               <p>秋夜的风吹过麦田，他哼着《Should I Stay or Should I Go》。</p>
               <p class="action">【观察者视角】</p>
               <p>威尔身后远处的山路上，一辆没有开灯的黑色轿车缓缓驶来……</p>
               <p class="dialogue" style="color: #E50914;">【你察觉到不对劲，但威尔没有回头】</p>
               <p>威尔继续骑着车，消失在蜿蜒的乡间小路上……</p>`,
        choices: [
            { text: '希望威尔加速骑回家', next: 'scene2a' },
            { text: '希望威尔停下来看看身后', next: 'scene2b' }
        ]
    },
    scene2a: {
        id: 'scene2a',
        title: '回家的路',
        visual: '🌙',
        text: `<p>威尔似乎感觉到了什么，脚下蹬得更快了。</p>
               <p>但那辆黑色轿车也在加速。</p>
               <p>在威尔即将到家门口时，前方的路灯突然全部熄灭……</p>
               <p class="action">【画面变黑】</p>
               <p>远处传来一声尖叫，然后是死一般的寂静。</p>`,
        choices: [
            { text: '继续', next: 'scene3' }
        ]
    },
    scene2b: {
        id: 'scene2b',
        title: '回家的路',
        visual: '🌙',
        text: `<p>威尔停下车，回头看向身后。</p>
               <p>那辆黑色轿车就在不远处，静静地停着。</p>
               <p>威尔感到一阵寒意，但还没等他做出反应，周围的空气突然变得冰冷……</p>
               <p class="action">【路灯开始闪烁】</p>
               <p>威尔想逃跑，但双腿像被冻住了一样无法移动。</p>
               <p class="action">【画面变黑】</p>`,
        choices: [
            { text: '继续', next: 'scene3' }
        ]
    },
    scene3: {
        id: 'scene3',
        title: '失踪',
        visual: '📞',
        text: `<p>第二天早上。</p>
               <p>迈克家的电话突然响起。</p>
               <p class="dialogue">威尔母亲（电话中，带着哭腔）："迈克，威尔昨晚没回家！他有没有说要去哪里？"</p>
               <p>迈克的心沉了下去。他立刻召集伙伴们。</p>
               <p class="dialogue">迈克："威尔失踪了。我们得找到他。"</p>
               <p class="dialogue">达斯汀："也许他只是去了朋友家？"</p>
               <p class="dialogue">卢卡斯："不，威尔的妈妈说他没回家。这不对劲。"</p>
               <p>你们决定分头寻找威尔。</p>`,
        choices: [
            { text: '去学校后面的树林找', next: 'scene4_forest', clue: 'forest_path' },
            { text: '去霍金斯实验室附近找', next: 'scene4_lab', clue: 'lab_nearby' },
            { text: '去废弃的铁路找', next: 'scene4_railway' }
        ]
    },
    // 第二幕：寻找威尔
    scene4_forest: {
        id: 'scene4_forest',
        title: '树林里的女孩',
        visual: '🌲',
        text: `<p>迈克和卢卡斯沿着威尔回家路线搜寻，达斯汀负责学校周边。</p>
               <p>突然，天空下起大雨。</p>
               <p>迈克和卢卡斯冲进树林深处的一间小屋避雨——</p>
               <p class="action">【屋里，一个光头、穿着病号服的女孩正蹲在角落发抖】</p>
               <p class="dialogue">迈克（轻声）："嘿……你是谁？"</p>
               <p>女孩抬起头，眼神中充满恐惧和警惕。</p>`,
        choices: [
            { text: '安抚她："别怕，我们不会伤害你。"', next: 'scene4a', trust: 20 },
            { text: '警惕地后退："你是谁？为什么在这里？"', next: 'scene4b', trust: -10 },
            { text: '直接问："你见过一个穿蓝外套的男孩吗？"', next: 'scene4c' }
        ]
    },
    scene4_lab: {
        id: 'scene4_lab',
        title: '霍金斯实验室',
        visual: '🏢',
        text: `<p>你们来到霍金斯国家实验室外围。</p>
               <p>这是一座阴森的建筑，周围被高高的铁丝网围住。</p>
               <p class="dialogue">卢卡斯："这里看起来很可疑……"</p>
               <p class="dialogue">达斯汀："我听说这里在做一些奇怪的实验。"</p>
               <p>突然，你们看到一辆黑色轿车驶入实验室大门。</p>
               <p class="action">【那辆车和威尔失踪前一模一样！】</p>`,
        addClue: 'black_car',
        choices: [
            { text: '偷偷靠近观察', next: 'scene4_lab_sneak' },
            { text: '先回去找更多线索', next: 'scene4_forest' }
        ]
    },
    scene4_lab_sneak: {
        id: 'scene4_lab_sneak',
        title: '实验室外围',
        visual: '👁️',
        text: `<p>你们悄悄靠近实验室围墙。</p>
               <p>透过铁丝网，你们看到几个穿白大褂的人在搬运什么东西。</p>
               <p class="dialogue">达斯汀（小声）："他们在干什么？"</p>
               <p>突然，一个保安朝你们这边走来。</p>
               <p class="dialogue">卢卡斯："快跑！"</p>
               <p>你们匆忙逃离，但已经看到了足够多的线索。</p>`,
        addClue: 'lab_workers',
        choices: [
            { text: '去树林继续寻找', next: 'scene4_forest' }
        ]
    },
    scene4_railway: {
        id: 'scene4_railway',
        title: '废弃铁路',
        visual: '🛤️',
        text: `<p>你们沿着废弃的铁路搜寻。</p>
               <p>生锈的铁轨延伸向远方，两旁是茂密的灌木丛。</p>
               <p class="dialogue">达斯汀："威尔有时候会来这里探险。"</p>
               <p>你们找了很久，但一无所获。</p>
               <p class="dialogue">卢卡斯："也许我们应该换个地方找。"</p>`,
        choices: [
            { text: '去树林看看', next: 'scene4_forest' },
            { text: '去实验室附近', next: 'scene4_lab' }
        ]
    },
    scene4a: {
        id: 'scene4a',
        title: '树林里的女孩',
        visual: '👩‍🦲',
        text: `<p>迈克慢慢靠近女孩，伸出手。</p>
               <p class="dialogue">迈克："别怕，我叫迈克。我们是朋友。"</p>
               <p>女孩犹豫了一下，轻轻握住了迈克的手。</p>
               <p class="dialogue">女孩（轻声）："十一……"</p>
               <p class="dialogue">迈克："十一？那是你的名字吗？"</p>
               <p>女孩点点头。她的手臂上有一些奇怪的印记，像是……纹身？</p>`,
        unlockCharacter: 'eleven',
        addClue: 'eleven_found',
        choices: [
            { text: '带她回你家', next: 'scene5' },
            { text: '问她关于威尔的事', next: 'scene4_ask_will' }
        ]
    },
    scene4b: {
        id: 'scene4b',
        title: '树林里的女孩',
        visual: '👩‍🦲',
        text: `<p>迈克后退了一步，卢卡斯举起弹弓。</p>
               <p class="dialogue">卢卡斯："你到底是谁？为什么穿着病号服？"</p>
               <p>女孩的眼神变得更加警惕。她缩回角落，身体微微颤抖。</p>
               <p class="dialogue">迈克："卢卡斯，别这样……她看起来吓坏了。"</p>
               <p>女孩突然开口，声音很轻：</p>
               <p class="dialogue">女孩："十一……"</p>`,
        unlockCharacter: 'eleven',
        addClue: 'eleven_found',
        choices: [
            { text: '放下戒备，尝试沟通', next: 'scene4a' },
            { text: '继续追问', next: 'scene4_push' }
        ]
    },
    scene4c: {
        id: 'scene4c',
        title: '树林里的女孩',
        visual: '👩‍🦲',
        text: `<p>迈克急切地问：</p>
               <p class="dialogue">迈克："你见过一个穿蓝外套的男孩吗？他叫威尔！"</p>
               <p>女孩听到"威尔"这个名字，眼神突然变了。</p>
               <p>她张开嘴，似乎想说什么，但又闭上了。</p>
               <p class="dialogue">女孩（轻声）："坏……地方……"</p>`,
        unlockCharacter: 'eleven',
        addClue: 'eleven_knows',
        choices: [
            { text: '问她"坏地方"是什么意思', next: 'scene4_ask_place' },
            { text: '先带她离开这里', next: 'scene5' }
        ]
    },
    scene4_ask_will: {
        id: 'scene4_ask_will',
        title: '询问威尔',
        visual: '❓',
        text: `<p>迈克蹲下来，看着十一的眼睛。</p>
               <p class="dialogue">迈克："十一，我们在找一个朋友。他叫威尔，穿着蓝色外套。你见过他吗？"</p>
               <p>十一低下头，沉默了很久。</p>
               <p class="dialogue">十一（轻声）："威尔……在另一边。"</p>
               <p>迈克和卢卡斯对视一眼。</p>
               <p class="dialogue">迈克："另一边？什么意思？"</p>`,
        choices: [
            { text: '带她回迈克家', next: 'scene5' }
        ]
    },
    scene4_push: {
        id: 'scene4_push',
        title: '继续追问',
        visual: '😰',
        text: `<p>卢卡斯继续追问：</p>
               <p class="dialogue">卢卡斯："你从哪里逃出来的？是不是实验室？"</p>
               <p>十一突然捂住耳朵，开始发抖。</p>
               <p class="dialogue">迈克："卢卡斯，够了！你看她吓坏了！"</p>
               <p>十一蜷缩成一团，嘴里念叨着："坏……坏人……"</p>
               <p>迈克轻轻拍着她的背，试图让她平静下来。</p>`,
        trustChange: -10,
        choices: [
            { text: '安慰她', next: 'scene4a' }
        ]
    },
    scene4_ask_place: {
        id: 'scene4_ask_place',
        title: '询问坏地方',
        visual: '🌑',
        text: `<p>迈克追问：</p>
               <p class="dialogue">迈克："十一，'坏地方'是什么意思？威尔在那里吗？"</p>
               <p>十一抬起头，眼中充满恐惧。</p>
               <p class="dialogue">十一："逆……世界。黑暗。怪物。"</p>
               <p>你们面面相觑。逆世界？那是什么？</p>
               <p class="dialogue">达斯汀："听起来像龙与地下城里的设定……"</p>`,
        addClue: 'upside_down_hint',
        choices: [
            { text: '带她回迈克家', next: 'scene5' }
        ]
    },
    scene5: {
        id: 'scene5',
        title: '地下室会议',
        visual: '🏠',
        text: `<p>夜幕降临，三人在迈克家地下室汇合。</p>
               <p>十一坐在角落，裹着毯子，手里拿着迈克给她的华夫饼。</p>
               <p class="dialogue">卢卡斯："我在树林里发现这个。"他拿出一块带血迹的布。</p>
               <p class="dialogue">达斯汀："学校门口有个奇怪的男人在打听失踪男孩的事——穿西装，像政府的人。"</p>
               <p class="dialogue">迈克看看十一："她……她好像知道些什么，但她不说话。"</p>
               <p>你们需要整合线索，拼凑出真相。</p>`,
        addClue: 'blood_cloth',
        addClue: 'suit_man',
        choices: [
            { text: '拼凑线索：血迹布 + 西装男 + 十一的病号服', next: 'scene5_connect', puzzle: true },
            { text: '先让十一休息', next: 'scene5_rest' }
        ]
    },
    scene5_rest: {
        id: 'scene5_rest',
        title: '休息',
        visual: '💤',
        text: `<p>你们决定先让十一休息。</p>
               <p>十一蜷缩在毯子里，很快睡着了。</p>
               <p class="dialogue">达斯汀："我们应该明天再问她。"</p>
               <p class="dialogue">卢卡斯："但威尔可能等不了那么久……"</p>
               <p>迈克看着熟睡的十一，若有所思。</p>
               <p class="dialogue">迈克："她一定知道些什么。我们要有耐心。"</p>`,
        choices: [
            { text: '等到明天', next: 'scene5_connect' }
        ]
    },
    scene5_connect: {
        id: 'scene5_connect',
        title: '真相浮现',
        visual: '💡',
        text: `<p class="action">【线索拼凑成功！】</p>
               <p>你们把三条线索放在一起：</p>
               <ul style="margin: 1rem 0; padding-left: 2rem;">
                   <li>树林里的血迹布</li>
                   <li>打听威尔的西装男</li>
                   <li>十一身上的实验室病号服</li>
               </ul>
               <p class="dialogue">达斯汀："等等……霍金斯实验室！那个西装男一定是实验室的人！"</p>
               <p class="dialogue">迈克："而十一就是从那里逃出来的……"</p>
               <p>十一抬起头，眼中闪过一丝恐惧。</p>
               <p class="dialogue">十一（轻声）："威尔……在另一边。"</p>`,
        addClue: 'lab_connection',
        trustChange: 10,
        choices: [
            { text: '问她"另一边"是什么意思', next: 'scene6' }
        ]
    },
    // 第三幕：超能力觉醒
    scene6: {
        id: 'scene6',
        title: '记忆碎片',
        visual: '🔮',
        text: `<p>十一第一次主动沟通——通过心灵感应把你们"拉"进她的记忆。</p>
               <p class="action">【画面切换到黑白回忆】</p>
               <p>实验室里，穿着白大褂的布伦纳博士：</p>
               <p class="dialogue">布伦纳博士："今天是测试日。集中注意力，让物体移动。"</p>
               <p>幼小的十一满头大汗，桌上的可乐罐纹丝不动。</p>
               <p class="dialogue">布伦纳博士："再试一次。如果你做不到，就没有晚餐。"</p>
               <p class="action">【你亲身体验了十一的成长和痛苦】</p>`,
        unlockCharacter: 'eleven',
        characterSwitch: 'eleven',
        choices: [
            { text: '集中精神，移动可乐罐', next: 'scene6a' },
            { text: '集中精神，移动椅子', next: 'scene6b' },
            { text: '集中精神，破坏摄像头', next: 'scene6c', hidden: true }
        ]
    },
    scene6a: {
        id: 'scene6a',
        title: '记忆碎片',
        visual: '🥤',
        text: `<p>你集中精神，盯着那个可乐罐。</p>
               <p>汗水从额头滑落，你感到头痛欲裂……</p>
               <p class="action">【可乐罐轻微晃动了一下】</p>
               <p class="dialogue">布伦纳博士："很好，十一。但还不够好。"</p>
               <p>记忆消散，你回到了地下室。</p>
               <p class="dialogue">迈克："你还好吗？你刚才……在发抖。"</p>`,
        choices: [
            { text: '继续寻找威尔', next: 'scene7' }
        ]
    },
    scene6b: {
        id: 'scene6b',
        title: '记忆碎片',
        visual: '🪑',
        text: `<p>你集中精神，盯着那把椅子。</p>
               <p>头痛越来越强烈，但你咬牙坚持……</p>
               <p class="action">【椅子突然滑向一边！】</p>
               <p class="dialogue">布伦纳博士（惊讶）："很好！非常好，十一！"</p>
               <p>记忆消散，你回到了地下室。迈克他们震惊地看着你。</p>
               <p class="dialogue">达斯汀："刚才那把椅子……自己动了？"</p>
               <p class="dialogue">卢卡斯："她真的有超能力……"</p>`,
        trustChange: 15,
        choices: [
            { text: '用超能力寻找威尔', next: 'scene7' }
        ]
    },
    scene6c: {
        id: 'scene6c',
        title: '记忆碎片',
        visual: '📹',
        text: `<p>你集中全部精神，盯着那个摄像头。</p>
               <p>你感到一股前所未有的力量在体内涌动……</p>
               <p class="action">【摄像头突然爆裂，火花四溅！】</p>
               <p class="dialogue">布伦纳博士（震惊）："这……这不可能！"</p>
               <p class="action">【隐藏剧情解锁：你看到了布伦纳博士的秘密文件】</p>
               <p>文件上写着："逆世界项目 - 传送门实验 - 对象001"</p>`,
        addClue: 'upside_down_project',
        trustChange: 20,
        choices: [
            { text: '回到现实，告诉大家', next: 'scene7' }
        ]
    },
    // 第四幕：追捕与逃亡
    scene7: {
        id: 'scene7',
        title: '超市遭遇战',
        visual: '🏪',
        text: `<p>你们带着十一去超市买食物和伪装。</p>
               <p>十一第一次看到外面的世界——她对一切都是好奇的。</p>
               <p class="dialogue">达斯汀："我们得给她买件普通的衣服，不然太显眼了。"</p>
               <p>十一指着一件粉色裙子，眼中闪着光。</p>`,
        choices: [
            { text: '买格子衬衫+牛仔裤（低调）', next: 'scene7a', stealth: true },
            { text: '买她喜欢的粉色裙子', next: 'scene7b', stealth: false },
            { text: '买件大外套把她裹起来', next: 'scene7c', stealth: true }
        ]
    },
    scene7a: {
        id: 'scene7a',
        title: '超市遭遇战',
        visual: '👕',
        text: `<p>你们给十一买了格子衬衫和牛仔裤。</p>
               <p>她看起来就像一个普通的女孩——除了那个光头。</p>
               <p class="dialogue">达斯汀："我们还需要一顶假发。"</p>
               <p>你们刚走出超市，一辆黑色轿车缓缓驶过。</p>
               <p class="dialogue">十一（紧张）："他们……"</p>
               <p>但轿车没有停下，继续向前驶去。</p>
               <p class="dialogue">迈克："快走！"</p>`,
        choices: [
            { text: '跑向树林', next: 'scene8' }
        ]
    },
    scene7b: {
        id: 'scene7b',
        title: '超市遭遇战',
        visual: '👗',
        text: `<p>十一穿上粉色裙子，脸上第一次露出笑容。</p>
               <p class="dialogue">迈克："你看起来……很好看。"</p>
               <p>十一低下头，似乎有点害羞。</p>
               <p class="action">【但粉色裙子太显眼了】</p>
               <p>你们刚走出超市，一辆黑色轿车突然停下。</p>
               <p class="dialogue">十一（惊恐）："他们来了！"</p>`,
        choices: [
            { text: '快跑！', next: 'scene8_chase' }
        ]
    },
    scene7c: {
        id: 'scene7c',
        title: '超市遭遇战',
        visual: '🧥',
        text: `<p>你们给十一买了一件大大的外套，把她整个裹住。</p>
               <p>她看起来像个会走路的睡袋。</p>
               <p class="dialogue">达斯汀："这样应该没人能认出她了。"</p>
               <p class="dialogue">十一（闷闷地）："……看不见。"</p>
               <p>你们刚走出超市，一辆黑色轿车缓缓驶过。</p>
               <p>但他们没有注意到这个"会走路的睡袋"。</p>`,
        choices: [
            { text: '跑向树林', next: 'scene8' }
        ]
    },
    scene8: {
        id: 'scene8',
        title: '逃亡',
        visual: '🌲',
        text: `<p>你们冲进树林，身后传来追赶的脚步声。</p>
               <p class="dialogue">卢卡斯："这边！我知道一条小路！"</p>
               <p>你们拼命奔跑，跳过树根，穿过灌木丛。</p>
               <p>十一跑在最前面，她的光头在月光下闪闪发亮。</p>`,
        choices: [
            { text: '躲进一个树洞', next: 'scene8_hide' },
            { text: '继续跑向迈克家', next: 'scene8_run' }
        ]
    },
    scene8_hide: {
        id: 'scene8_hide',
        title: '躲藏',
        visual: '🕳️',
        text: `<p>你们躲进一个巨大的树洞。</p>
               <p>十一用超能力感知外面的情况。</p>
               <p class="dialogue">十一："他们……走了。"</p>
               <p>你们松了一口气，但知道不能久留。</p>
               <p class="dialogue">迈克："我们得想办法救威尔。"</p>`,
        choices: [
            { text: '制定计划', next: 'scene9' }
        ]
    },
    scene8_run: {
        id: 'scene8_run',
        title: '奔跑',
        visual: '🏃',
        text: `<p>你们继续奔跑，终于到达迈克家。</p>
               <p>你们冲进地下室，大口喘气。</p>
               <p class="dialogue">达斯汀："我们……我们甩掉他们了吗？"</p>
               <p>迈克点点头，但表情严肃。</p>
               <p class="dialogue">迈克："我们得想办法救威尔。不能再等了。"</p>`,
        choices: [
            { text: '制定计划', next: 'scene9' }
        ]
    },
    scene8_chase: {
        id: 'scene8_chase',
        title: '追捕',
        visual: '🚗',
        text: `<p>黑色轿车上下来两个穿西装的男人。</p>
               <p class="dialogue">西装男："站住！我们是政府人员！"</p>
               <p>你们拼命奔跑，但他们越来越近。</p>
               <p class="dialogue">十一（停下脚步）："你们先走。"</p>
               <p class="dialogue">迈克："不！十一！"</p>
               <p>十一转过身，面对追来的西装男……</p>`,
        choices: [
            { text: '十一使用超能力', next: 'scene8_power' }
        ]
    },
    scene8_power: {
        id: 'scene8_power',
        title: '超能力爆发',
        visual: '💥',
        text: `<p>十一闭上眼睛，鼻血开始流出。</p>
               <p class="action">【两个西装男突然被一股无形的力量掀翻！】</p>
               <p>他们重重地摔在地上，动弹不得。</p>
               <p>十一摇晃了一下，迈克赶紧扶住她。</p>
               <p class="dialogue">迈克："十一！你没事吧？"</p>
               <p class="dialogue">十一（虚弱）："走……快……"</p>`,
        trustChange: 15,
        choices: [
            { text: '带她安全撤离', next: 'scene9' }
        ]
    },
    // 第五幕：逆世界
    scene9: {
        id: 'scene9',
        title: '最后的准备',
        visual: '🎒',
        text: `<p>你们在地下室计划闯入霍金斯实验室。</p>
               <p class="dialogue">迈克："我们不知道里面有什么，但威尔在里面等着我们。"</p>
               <p class="dialogue">达斯汀拿出自制的手电筒："我带了备用电池。"</p>
               <p class="dialogue">卢卡斯："我有弹弓，和这个。"——他举起一把从哥哥那偷来的手枪。</p>
               <p>十一看着你们，伸出手。</p>
               <p class="dialogue">迈克："她也去。我们一起。"</p>
               <p>你们需要为每个角色分配任务。</p>`,
        choices: [
            { text: '迈克探路，达斯汀照明，卢卡斯断后，十一侦察', next: 'scene9_good', puzzle: true },
            { text: '随机分配', next: 'scene9_random' }
        ]
    },
    scene9_good: {
        id: 'scene9_good',
        title: '潜入实验室',
        visual: '🏢',
        text: `<p class="action">【任务分配完美！】</p>
               <p>迈克带领你们穿过实验室的走廊，避开摄像头。</p>
               <p>达斯汀的手电筒照亮前方的黑暗。</p>
               <p>卢卡斯警惕地观察后方。</p>
               <p>十一用超能力感知周围的危险。</p>
               <p>你们成功来到了地下室的传送门前。</p>
               <p class="action">【那是一面闪烁着诡异光芒的墙】</p>`,
        choices: [
            { text: '进入逆世界', next: 'scene10' }
        ]
    },
    scene9_random: {
        id: 'scene9_random',
        title: '潜入实验室',
        visual: '🏢',
        text: `<p>你们随意分配了任务。</p>
               <p>迈克负责照明，达斯汀断后，卢卡斯探路，十一……十一只是跟着。</p>
               <p>你们小心翼翼地穿过实验室。</p>
               <p class="dialogue">卢卡斯（小声）："这边走。"</p>
               <p>你们差点被一个保安发现，但及时躲进了储藏室。</p>
               <p>最终，你们还是找到了传送门。</p>`,
        choices: [
            { text: '进入逆世界', next: 'scene10' }
        ]
    },
    scene10: {
        id: 'scene10',
        title: '逆世界',
        visual: '🌑',
        text: `<p>你们穿过那层黏腻的薄膜，进入那个冰冷、黑暗、飘着孢子的世界。</p>
               <p>手电筒的光束在黑暗中切开一道口子。</p>
               <p>远处传来某种生物的嘶吼。</p>
               <p class="dialogue">达斯汀（颤抖）："这……这是什么地方？"</p>
               <p class="dialogue">十一："逆世界。威尔在这里。"</p>
               <p>你们听到了微弱的呼救声。</p>`,
        choices: [
            { text: '朝声音方向前进（更快找到威尔，但风险更高）', next: 'scene10_direct', risk: true },
            { text: '绕路走，保持隐蔽（安全，但可能错过威尔）', next: 'scene10_sneak' },
            { text: '让十一用超能力定位（消耗她的力量，但精准）', next: 'scene10_power' }
        ]
    },
    scene10_direct: {
        id: 'scene10_direct',
        title: '直接前进',
        visual: '⚠️',
        text: `<p>你们决定直接朝声音方向前进。</p>
               <p>逆世界里的一切都扭曲而诡异。</p>
               <p>墙壁覆盖着黏腻的物质，空气中弥漫着腐烂的气味。</p>
               <p class="dialogue">迈克："威尔！你在哪里？"</p>
               <p>突然，你们听到了回应：</p>
               <p class="dialogue">威尔（虚弱）："迈克……我在这里……"</p>
               <p>声音来自前方——但那里也传来怪物的嘶吼。</p>`,
        choices: [
            { text: '冲向威尔', next: 'scene11' }
        ]
    },
    scene10_sneak: {
        id: 'scene10_sneak',
        title: '隐蔽前进',
        visual: '🐾',
        text: `<p>你们决定绕路，保持隐蔽。</p>
               <p>十一用超能力感知怪物的位置，带领你们避开危险。</p>
               <p>你们走得很慢，但很安全。</p>
               <p class="dialogue">十一（轻声）："威尔……在那边。"</p>
               <p>她指向一座看起来像学校的建筑。</p>
               <p class="dialogue">迈克："那是我们的学校！在逆世界里！"</p>`,
        choices: [
            { text: '前往学校', next: 'scene11' }
        ]
    },
    scene10_power: {
        id: 'scene10_power',
        title: '超能力定位',
        visual: '🔮',
        text: `<p>十一闭上眼睛，开始集中精神。</p>
               <p>鼻血开始流出，但她没有停下。</p>
               <p class="dialogue">十一："威尔……在那个方向……有怪物守着……"</p>
               <p>她指向远处一座看起来像学校的建筑。</p>
               <p class="dialogue">迈克："那是我们的学校！在逆世界里！"</p>
               <p>十一摇晃了一下，迈克扶住她。</p>`,
        trustChange: 10,
        choices: [
            { text: '前往学校', next: 'scene11' }
        ]
    },
    // 第六幕：拯救威尔
    scene11: {
        id: 'scene11',
        title: '怪物的巢穴',
        visual: '🏫',
        text: `<p>你们找到了威尔——他被困在一张黏腻的网里，嘴里塞着某种藤蔓，眼睛紧闭。</p>
               <p class="dialogue">迈克（低声）："威尔！"</p>
               <p>就在你们要靠近时，那个生物——Demogorgon——从天花板上落下。</p>
               <p class="action">【它的脸像一朵盛开的花，花瓣张开，露出层层叠叠的牙齿】</p>
               <p class="dialogue">达斯汀："我的天……"</p>
               <p class="dialogue">卢卡斯举起弹弓："准备战斗！"</p>`,
        choices: [
            { text: '卢卡斯用弹弓吸引注意力', next: 'scene11_fight' },
            { text: '迈克去救威尔', next: 'scene11_rescue' },
            { text: '十一用超能力对抗怪物', next: 'scene11_power' }
        ]
    },
    scene11_fight: {
        id: 'scene11_fight',
        title: '最终决战',
        visual: '⚔️',
        text: `<p>卢卡斯射出弹弓，石头击中了怪物的头部。</p>
               <p class="action">【怪物发出刺耳的尖叫，转向卢卡斯！】</p>
               <p class="dialogue">卢卡斯："快跑！我来拖住它！"</p>
               <p>迈克趁机冲向威尔，开始割断那些黏腻的藤蔓。</p>
               <p>达斯汀用手电筒照向怪物的眼睛，试图干扰它。</p>
               <p>十一站在原地，开始集中精神……</p>`,
        choices: [
            { text: '十一全力出手', next: 'ending_check' }
        ]
    },
    scene11_rescue: {
        id: 'scene11_rescue',
        title: '拯救威尔',
        visual: '✂️',
        text: `<p>迈克冲到威尔身边，用刀割断藤蔓。</p>
               <p class="dialogue">迈克："威尔！醒醒！是我，迈克！"</p>
               <p>威尔缓缓睁开眼睛，虚弱地看着迈克。</p>
               <p class="dialogue">威尔："迈克……我知道你会来的……"</p>
               <p>但怪物已经发现了你们，它发出怒吼，冲向你们……</p>`,
        choices: [
            { text: '十一阻止怪物', next: 'ending_check' }
        ]
    },
    scene11_power: {
        id: 'scene11_power',
        title: '超能力对决',
        visual: '💥',
        text: `<p>十一站在怪物面前，鼻血狂流。</p>
               <p class="dialogue">十一："你们……带威尔走……"</p>
               <p class="action">【一股强大的力量从十一身上爆发！】</p>
               <p>怪物被震退，撞在墙上。</p>
               <p>但它很快又站了起来，更加愤怒。</p>
               <p>十一的力量正在耗尽……</p>`,
        choices: [
            { text: '继续战斗', next: 'ending_check' }
        ]
    },
    // 结局判定
    ending_check: {
        id: 'ending_check',
        title: '最终时刻',
        visual: '⏳',
        text: `<p>一切都取决于你们之前的选择了……</p>`,
        autoNext: true
    }
};

// ===== 线索数据 =====
const Clues = {
    forest_path: {
        name: '树林小路',
        desc: '威尔失踪前最后经过的地方，发现了他的自行车痕迹。'
    },
    lab_nearby: {
        name: '实验室线索',
        desc: '霍金斯实验室附近有可疑的黑色轿车出没。'
    },
    eleven_found: {
        name: '神秘女孩',
        desc: '在树林里发现的光头女孩，穿着实验室病号服，自称"十一"。'
    },
    eleven_knows: {
        name: '十一的暗示',
        desc: '十一提到威尔在"坏地方"，似乎知道威尔的下落。'
    },
    blood_cloth: {
        name: '血迹布',
        desc: '卢卡斯在树林里发现的带血迹的布片，可能是威尔的。'
    },
    suit_man: {
        name: '西装男',
        desc: '在学校附近打听威尔消息的政府人员，与实验室有关。'
    },
    lab_connection: {
        name: '实验室关联',
        desc: '所有线索指向霍金斯实验室，威尔失踪与实验室有关。'
    },
    black_car: {
        name: '黑色轿车',
        desc: '威尔失踪前和失踪后都出现的黑色轿车，属于实验室。'
    },
    upside_down_project: {
        name: '逆世界项目',
        desc: '布伦纳博士的秘密实验项目，涉及传送门和另一个维度。'
    },
    lab_workers: {
        name: '实验室工作人员',
        desc: '在实验室外围看到的穿白大褂的工作人员。'
    },
    upside_down_hint: {
        name: '逆世界暗示',
        desc: '十一提到的"坏地方"和"逆世界"。'
    }
};

// ===== 结局数据 =====
const Endings = {
    perfect: {
        title: '结局A：完美拯救',
        text: '在十一的全力一击下，怪物被震退。迈克冲到威尔身边，割断藤蔓。威尔睁开眼，虚弱但清醒："迈克……我知道你会来的。"你们一起冲向传送门，身后是怪物的怒吼——但你们比它快一步。五个孩子冲出实验室，倒在树林的草地上，大口呼吸着正常的空气。',
        condition: (state) => state.clues.length >= 6 && state.trustLevel >= 70
    },
    sacrifice: {
        title: '结局B：代价',
        text: '怪物被击退了，威尔也被救出。但当你们回头时，十一躺在地上，鼻血直流，双眼紧闭。无论迈克怎么喊她，她都没有回应。救护车的声音由远及近，你们被大人拉开。最后一个画面：十一被抬上担架，送进救护车，车门关闭。',
        condition: (state) => state.trustLevel >= 50 && state.clues.length >= 4
    },
    cliffhanger: {
        title: '结局C：我们还会回来',
        text: '十一的力量不足以对抗怪物。她回头看着迈克，眼神决绝。"带威尔走。"然后，她用尽全力，将自己和怪物一起推进了更深处的逆世界。你们带着威尔冲出传送门，身后的通道崩塌。威尔哭着："她呢？她没出来？"迈克看着封闭的通道，低声说："她……她会回来的。"',
        condition: () => true
    }
};

// ===== DOM 元素缓存 =====
let Elements = {};

function initElements() {
    Elements = {
        netflixIntro: document.getElementById('netflix-intro'),
        titleScreen: document.getElementById('title-screen'),
        characterSelect: document.getElementById('character-select'),
        gameScreen: document.getElementById('game-screen'),
        endingScreen: document.getElementById('ending-screen'),
        startBtn: document.getElementById('start-btn'),
        restartBtn: document.getElementById('restart-btn'),
        notebookBtn: document.getElementById('notebook-btn'),
        notebookModal: document.getElementById('notebook-modal'),
        closeModalBtn: document.querySelector('#notebook-modal .close-btn'),
        sceneVisual: document.getElementById('scene-visual'),
        sceneText: document.getElementById('scene-text'),
        choicesContainer: document.getElementById('choices-container'),
        charAvatar: document.getElementById('char-avatar'),
        charName: document.getElementById('char-name'),
        clueCount: document.getElementById('clue-count'),
        trustFill: document.getElementById('trust-fill'),
        cluesList: document.getElementById('clues-list'),
        characterSwitch: document.getElementById('character-switch'),
        endingTitle: document.getElementById('ending-title'),
        endingText: document.getElementById('ending-text'),
        endingClues: document.getElementById('ending-clues'),
        endingTime: document.getElementById('ending-time')
    };
}

// ===== 游戏初始化 =====
function initGame() {
    // 初始化 DOM 元素
    initElements();
    
    // 检查必要元素
    if (!Elements.startBtn) {
        console.error('Start button not found');
        return;
    }
    
    // 绑定事件
    Elements.startBtn.addEventListener('click', showCharacterSelect);
    
    if (Elements.restartBtn) {
        Elements.restartBtn.addEventListener('click', restartGame);
    }
    
    if (Elements.notebookBtn) {
        Elements.notebookBtn.addEventListener('click', showNotebook);
    }
    
    // 关闭按钮事件
    if (Elements.closeModalBtn) {
        Elements.closeModalBtn.addEventListener('click', hideNotebook);
    }
    
    // 点击模态框外部关闭
    if (Elements.notebookModal) {
        Elements.notebookModal.addEventListener('click', (e) => {
            if (e.target === Elements.notebookModal) {
                hideNotebook();
            }
        });
    }
    
    // 角色选择
    document.querySelectorAll('.character-card').forEach(card => {
        card.addEventListener('click', () => selectCharacter(card.dataset.character));
    });
    
    // Netflix 开场动画结束后显示标题
    setTimeout(() => {
        if (Elements.netflixIntro) {
            Elements.netflixIntro.classList.add('hidden');
        }
        if (Elements.titleScreen) {
            Elements.titleScreen.classList.remove('hidden');
        }
        playSynthSound();
    }, 3500);
}

// ===== 音效 =====
function playSynthSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(220, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(880, audioContext.currentTime + 0.5);
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
        console.log('Audio not supported');
    }
}

function playSwitchSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(110, audioContext.currentTime + 0.3);
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.3);
    } catch (e) {
        console.log('Audio not supported');
    }
}

// ===== 场景切换 =====
function showCharacterSelect() {
    if (Elements.titleScreen) {
        Elements.titleScreen.classList.add('hidden');
    }
    if (Elements.characterSelect) {
        Elements.characterSelect.classList.remove('hidden');
    }
    playSynthSound();
}

function selectCharacter(characterId) {
    GameState.currentCharacter = characterId;
    GameState.startTime = Date.now();
    
    // 高亮选中的角色
    document.querySelectorAll('.character-card').forEach(card => {
        card.classList.remove('selected');
    });
    const selectedCard = document.querySelector(`[data-character="${characterId}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    
    // 延迟后进入游戏
    setTimeout(() => {
        startGame();
    }, 500);
}

function startGame() {
    if (Elements.characterSelect) {
        Elements.characterSelect.classList.add('hidden');
    }
    if (Elements.gameScreen) {
        Elements.gameScreen.classList.remove('hidden');
    }
    
    updateCharacterUI();
    loadScene('scene1');
}

function updateCharacterUI() {
    const char = Characters[GameState.currentCharacter];
    if (!char) return;
    
    if (Elements.charAvatar) {
        Elements.charAvatar.textContent = char.avatar;
    }
    if (Elements.charName) {
        Elements.charName.textContent = char.name;
    }
}

// ===== 场景加载 =====
function loadScene(sceneId) {
    const scene = Scenes[sceneId];
    if (!scene) {
        console.error('Scene not found:', sceneId);
        // 如果场景不存在，显示错误并返回主菜单
        showNotification('场景加载错误，请重新开始');
        return;
    }
    
    GameState.currentScene = sceneId;
    
    // 更新视觉
    if (Elements.sceneVisual) {
        Elements.sceneVisual.textContent = scene.visual || '❓';
    }
    if (Elements.sceneText) {
        Elements.sceneText.innerHTML = scene.text || '<p>场景加载中...</p>';
    }
    
    // 清除旧选择
    if (Elements.choicesContainer) {
        Elements.choicesContainer.innerHTML = '';
    }
    
    // 添加新选择
    if (scene.choices && Elements.choicesContainer) {
        scene.choices.forEach((choice, index) => {
            const btn = document.createElement('button');
            btn.className = 'choice-btn';
            btn.textContent = choice.text;
            btn.style.animationDelay = `${index * 0.1}s`;
            btn.addEventListener('click', () => makeChoice(choice));
            Elements.choicesContainer.appendChild(btn);
        });
    }
    
    // 处理特殊效果
    if (scene.addClue) {
        if (Array.isArray(scene.addClue)) {
            scene.addClue.forEach(clueId => addClue(clueId));
        } else {
            addClue(scene.addClue);
        }
    }
    
    if (scene.trustChange) {
        updateTrust(scene.trustChange);
    }
    
    if (scene.unlockCharacter) {
        unlockCharacter(scene.unlockCharacter);
    }
    
    if (scene.characterSwitch) {
        switchCharacter(scene.characterSwitch);
    }
    
    if (scene.autoNext) {
        setTimeout(() => checkEnding(), 1000);
    }
    
    // 滚动到顶部
    window.scrollTo(0, 0);
}

function makeChoice(choice) {
    if (!choice) return;
    
    // 保存选择
    GameState.choices[GameState.currentScene] = choice;
    
    // 处理线索
    if (choice.clue) {
        addClue(choice.clue);
    }
    
    // 处理信任度
    if (choice.trust) {
        updateTrust(choice.trust);
    }
    
    // 加载下一个场景
    if (choice.next) {
        loadScene(choice.next);
    }
}

// ===== 线索系统 =====
function addClue(clueId) {
    if (!clueId || !Clues[clueId]) return;
    
    if (!GameState.clues.includes(clueId)) {
        GameState.clues.push(clueId);
        updateClueUI();
        showNotification(`获得线索: ${Clues[clueId].name}`);
    }
}

function updateClueUI() {
    if (Elements.clueCount) {
        Elements.clueCount.textContent = GameState.clues.length;
    }
}

function showNotebook() {
    if (!Elements.cluesList || !Elements.notebookModal) return;
    
    Elements.cluesList.innerHTML = '';
    
    // 显示已收集的线索
    GameState.clues.forEach(clueId => {
        const clue = Clues[clueId];
        if (clue) {
            const item = document.createElement('div');
            item.className = 'clue-item';
            item.innerHTML = `<h4>${clue.name}</h4><p>${clue.desc}</p>`;
            Elements.cluesList.appendChild(item);
        }
    });
    
    // 显示未解锁的线索槽位
    const totalClues = Object.keys(Clues).length;
    for (let i = GameState.clues.length; i < totalClues; i++) {
        const item = document.createElement('div');
        item.className = 'clue-item locked';
        item.innerHTML = '<h4>???</h4><p>线索尚未发现</p>';
        Elements.cluesList.appendChild(item);
    }
    
    Elements.notebookModal.classList.remove('hidden');
}

function hideNotebook() {
    if (Elements.notebookModal) {
        Elements.notebookModal.classList.add('hidden');
    }
}

// ===== 信任度系统 =====
function updateTrust(change) {
    GameState.trustLevel = Math.max(0, Math.min(100, GameState.trustLevel + change));
    if (Elements.trustFill) {
        Elements.trustFill.style.width = `${GameState.trustLevel}%`;
    }
}

// ===== 角色系统 =====
function unlockCharacter(characterId) {
    if (Characters[characterId] && !Characters[characterId].unlocked) {
        Characters[characterId].unlocked = true;
        showNotification(`解锁角色: ${Characters[characterId].name}`);
    }
}

function switchCharacter(characterId) {
    if (!Characters[characterId]) return;
    
    GameState.currentCharacter = characterId;
    
    // 显示切换动画
    if (Elements.characterSwitch) {
        const char = Characters[characterId];
        const switchChar = Elements.characterSwitch.querySelector('.switch-character');
        const switchName = Elements.characterSwitch.querySelector('.switch-name');
        
        if (switchChar) switchChar.textContent = char.avatar;
        if (switchName) switchName.textContent = char.name;
        
        Elements.characterSwitch.classList.remove('hidden');
        playSwitchSound();
        
        setTimeout(() => {
            Elements.characterSwitch.classList.add('hidden');
            updateCharacterUI();
        }, 2000);
    } else {
        updateCharacterUI();
    }
}

// ===== 结局判定 =====
function checkEnding() {
    let ending = null;
    
    // 按优先级检查结局条件
    for (const [key, endingData] of Object.entries(Endings)) {
        if (endingData.condition(GameState)) {
            ending = endingData;
            break;
        }
    }
    
    if (ending) {
        showEnding(ending);
    }
}

function showEnding(ending) {
    if (!ending) return;
    
    if (Elements.gameScreen) {
        Elements.gameScreen.classList.add('hidden');
    }
    if (Elements.endingScreen) {
        Elements.endingScreen.classList.remove('hidden');
    }
    
    if (Elements.endingTitle) {
        Elements.endingTitle.textContent = ending.title || '结局';
    }
    if (Elements.endingText) {
        Elements.endingText.textContent = ending.text || '游戏结束';
    }
    if (Elements.endingClues) {
        Elements.endingClues.textContent = GameState.clues.length;
    }
    
    const duration = GameState.startTime ? Math.floor((Date.now() - GameState.startTime) / 1000) : 0;
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;
    if (Elements.endingTime) {
        Elements.endingTime.textContent = `${minutes}分${seconds}秒`;
    }
}

// ===== 重新开始 =====
function restartGame() {
    // 重置游戏状态
    GameState.currentScene = null;
    GameState.currentCharacter = null;
    GameState.clues = [];
    GameState.trustLevel = 50;
    GameState.choices = {};
    GameState.startTime = null;
    
    // 重置角色解锁状态
    Object.keys(Characters).forEach(key => {
        if (key !== 'mike' && key !== 'lucas' && key !== 'dustin') {
            Characters[key].unlocked = false;
        }
    });
    
    // 重置UI
    if (Elements.endingScreen) {
        Elements.endingScreen.classList.add('hidden');
    }
    if (Elements.titleScreen) {
        Elements.titleScreen.classList.remove('hidden');
    }
    
    updateClueUI();
    updateTrust(0);
}

// ===== 通知系统 =====
function showNotification(text) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(145deg, #1a1a1a, #0a0a0a);
        border: 2px solid #E50914;
        border-radius: 10px;
        padding: 1rem 1.5rem;
        color: #fff;
        font-family: 'VT323', monospace;
        font-size: 1.1rem;
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = text;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== 启动游戏 =====
document.addEventListener('DOMContentLoaded', initGame);

// ===== CSS 动画 =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);
