// 牛车水寻迹 · Chinatown Trails — content
// Every fact below is tied to a source in SOURCES.md. Coordinates are approximate
// (see SOURCES.md) and should be checked on a walk before a learning journey.

export const THEMES = {
  arch: {
    zh: '建筑与历史', en: 'Streets & history', color: '#1f7a68',
    introZh: '1822年，莱佛士的市镇规划把新加坡河西南岸划为“华人甲”（Chinese Campong），华人甲里再按祖籍和方言群分区。店屋、街道和地名，记录了牛车水一步步形成的故事。',
    introEn: 'Raffles’ 1822 town plan set aside the south-west bank of the Singapore River as the Chinese Campong, divided again by home province and dialect group. Shophouses, streets and place names still tell how Chinatown grew.'
  },
  faith: {
    zh: '宗教场所', en: 'Places of worship', color: '#a8541a',
    introZh: '移民平安渡海，第一件事就是到庙里感谢神明。庙宇也是同乡聚会、互相帮助、调解纠纷的地方。在牛车水，华人庙宇、兴都庙和回教堂就在同一条路上。',
    introEn: 'Migrants who survived the sea crossing first went to a temple to give thanks. Temples were also where people from the same hometown met, helped one another and settled disputes. In Chinatown, Chinese temples, a Hindu temple and mosques share the same roads.'
  },
  mural: {
    zh: '叶耀宗壁画', en: 'Yip Yew Chong’s murals', color: '#2b5fa8',
    introZh: '叶耀宗出生在牛车水的硕莪巷。他在大学读会计，在金融界工作了大约25年，2015年成为全职画家。他自学画画，第一幅公共壁画《阿妈》在2015年完成，至今画了70多幅壁画，画的大多是1970、80年代新加坡人的生活。',
    introEn: 'Yip Yew Chong was born on Sago Lane in Chinatown. He studied accountancy, worked in finance for about 25 years and became a full-time artist in 2015. Self-taught, he painted his first public mural, Amah, in 2015 and has since painted more than 70 murals, mostly of Singapore life in the 1970s and 80s.',
    noteZh: '壁画是画家的作品，受版权保护，所以这个应用不放壁画的照片。请到现场看真迹，或到画家的网站欣赏。书名号里的中文题目是画家自己定的；画家只定了英文题目的，我们用中文说明，并附上英文原题。',
    noteEn: 'The murals are the artist’s copyrighted work, so this app shows no pictures of them. See them on the wall, or on the artist’s own website. Chinese titles in 《》 are the artist’s own; where he gave only an English title, we describe it in Chinese and keep his English title.'
  },
  samsui: {
    zh: '红头巾', en: 'Samsui women', color: '#c8242b',
    introZh: '“红头巾”是三水妇女。她们离开广东的家乡，到新加坡的建筑工地做粗活，用双手参与建设了这座城市。',
    introEn: '“Red headscarves” were the Samsui women. They left their hometowns in Guangdong to do hard labour on Singapore’s building sites, and helped build the city with their own hands.'
  }
};

export const ARTIST_SITE = 'https://yipyc.com/blog/category/chinatown/';

export const STOPS = [
  // ───────────── 建筑与历史 ─────────────
  {
    id: 'pagoda', theme: 'arch', also: ['samsui'],
    zh: '宝塔街与“牛车水”', en: 'Pagoda Street and the name “Niu Che Shui”',
    lat: 1.283579, lng: 103.844378, where: '48 Pagoda Street',
    storyZh: [
      '为什么叫“牛车水”？1800年代中叶，牛车在水车路（Kreta Ayer Road）上来来往往，运送安祥山的井水。马来文“Kreta Ayer”就是“水车”的意思。',
      '宝塔街的“宝塔”，其实不是中国的宝塔，而是马里安曼兴都庙门口的门楼塔（gopuram）。',
      '街上的店屋建于1843年。1850至1880年代，这里是招募苦力的地方，也有不少鸦片馆。48号的牛车水原貌馆由三间修复的店屋组成，按照1950年代租户的样子，重现了早期居民狭小的住处。'
    ],
    storyEn: [
      'Why “bullock-cart water”? In the mid-1800s, bullock carts travelled along Kreta Ayer Road carrying well water from Ann Siang Hill. In Malay, “Kreta Ayer” means “water cart”.',
      'The “pagoda” of Pagoda Street is not a Chinese pagoda at all. It is the gopuram, the entrance tower of Sri Mariamman Temple.',
      'The shophouses here were built in 1843. From the 1850s to the 1880s the street was a coolie station, with many opium dens. The Chinatown Heritage Centre at No. 48 fills three restored shophouses and recreates how their tenants lived in the 1950s, in very cramped rooms.'
    ],
    words: [
      { zh: '牛车', py: 'niúchē', en: 'bullock cart' },
      { zh: '井水', py: 'jǐngshuǐ', en: 'well water' },
      { zh: '苦力', py: 'kǔlì', en: 'coolie, manual labourer' },
      { zh: '重现', py: 'chóngxiàn', en: 'to recreate' }
    ],
    look: [
      { zh: '站在街上往桥南路看，找到马里安曼兴都庙的门楼塔。', en: 'Look down the street towards South Bridge Road and find the temple tower that named it.' },
      { zh: '数一数：48号前后几间店屋，外墙有什么不一样？', en: 'Compare the shophouses around No. 48. How do their fronts differ?' }
    ],
    quiz: {
      qZh: '宝塔街的名字来自什么？', qEn: 'Where does Pagoda Street get its name?',
      options: [
        { zh: '一座中国宝塔', en: 'A Chinese pagoda' },
        { zh: '马里安曼兴都庙的门楼塔', en: 'The gopuram of Sri Mariamman Temple' },
        { zh: '一位商人的名字', en: 'A merchant’s name' }
      ],
      answer: 1,
      whyZh: '“宝塔”指的是兴都庙门口五层高的门楼塔。', whyEn: 'The “pagoda” is the five-tier entrance tower of the Hindu temple.'
    },
    think: { zh: '一间小小的店屋里，住着好几户人家。如果你住在那里，生活上会遇到什么困难？', en: 'Several families lived in one small shophouse. What daily problems would you face living there?' },
    sources: ['roots-kreta', 'ura-ktay', 'nlb-pagoda', 'roots-chc'],
    flags: ['heritage-centre-2027']
  },
  {
    id: 'shophouse', theme: 'arch',
    zh: '店屋与五脚基', en: 'Shophouses and the five-foot way',
    lat: 1.283341, lng: 103.844429, where: 'Pagoda Street and Trengganu Street area',
    storyZh: [
      '店屋是牛车水最常见的建筑：楼下做生意，楼上住人。市区重建局把新加坡的店屋分成六种风格，建造年代从1840年代到1960年代：早期、第一过渡期、后期、第二过渡期、装饰艺术（Art Deco）和现代风格。',
      '店屋前面有盖的走廊叫“五脚基”。莱佛士1822年的市镇规划规定，每间屋子前都要有一条随时开放、有遮盖的走廊，让行人避开烈日和大雨。',
      '其实五脚基不一定是五尺宽：最早大约五、六尺，到了1887年，规定要七尺宽。从前，代书先生、理发师傅和磨刀匠就在五脚基上做生意，住不下的人也会睡在那里。'
    ],
    storyEn: [
      'The shophouse is Chinatown’s most common building: a shop downstairs, a home upstairs. The Urban Redevelopment Authority groups Singapore’s shophouses into six styles, built from the 1840s to the 1960s: Early, First Transitional, Late, Second Transitional, Art Deco and Modern.',
      'The covered walkway in front is the “five-foot way”. Raffles’ 1822 town plan required every house to have a verandah open at all times as a covered passage, sheltering people from the sun and heavy rain.',
      'It was not always five feet wide: the first ones were five or six feet, and by 1887 the rule was seven. Letter writers, barbers and knife sharpeners once worked on the five-foot way, and people with no room indoors slept there.'
    ],
    words: [
      { zh: '店屋', py: 'diànwū', en: 'shophouse' },
      { zh: '风格', py: 'fēnggé', en: 'style' },
      { zh: '走廊', py: 'zǒuláng', en: 'walkway, verandah' },
      { zh: '规划', py: 'guīhuà', en: 'plan' },
      { zh: '避开', py: 'bìkāi', en: 'to keep away from' }
    ],
    look: [
      { zh: '数一数楼上的窗户：有三扇窗，多半是“后期”风格（1900–1940）。', en: 'Count the upper-floor windows: three usually means the Late style (1900–1940).' },
      { zh: '找一找外墙上写着年份的牌子，这是“装饰艺术”风格常见的特点。', en: 'Look for a plaque with a year on it, a common Art Deco feature.' },
      { zh: '低头看五脚基的地面和水沟边的花岗石。', en: 'Look down at the five-foot way floor and the granite edging by the drain.' }
    ],
    quiz: {
      qZh: '“后期”风格的店屋，楼上通常有几扇窗？', qEn: 'How many upper-floor windows does a Late-style shophouse usually have?',
      options: [ { zh: '一扇', en: 'One' }, { zh: '两扇', en: 'Two' }, { zh: '三扇', en: 'Three' } ],
      answer: 2,
      whyZh: '“后期”风格（1900–1940）用三扇窗，取代了早期的两扇窗。', whyEn: 'The Late style (1900–1940) has three windows instead of two.'
    },
    think: { zh: '五脚基是大家走路的公共空间，可是从前有人在上面摆摊、睡觉。你觉得公共空间应该怎样用才公平？', en: 'The five-foot way is public space, yet people once worked and slept on it. How should public space be shared fairly?' },
    sources: ['ura-shophouse', 'roots-shophouse', 'biblioasia-ffw', 'ura-ktay']
  },
  {
    id: 'sago', theme: 'arch', also: ['mural'],
    zh: '硕莪巷', en: 'Sago Lane',
    lat: 1.281468, lng: 103.843867, where: 'Sago Lane, beside the Buddha Tooth Relic Temple',
    storyZh: [
      '1840年代，这一带有制作硕莪粉的工厂，硕莪街和硕莪巷因此得名。',
      '后来，硕莪巷以“死人屋”出名：生命垂危的人，包括穷苦无依的人，被送到楼上度过最后的日子，楼下则是殡葬店。街上的店铺卖纸扎、衣服和鲜花，让人在丧礼上焚烧。1961年，政府禁止了死人屋。',
      '1970年代初，部分硕莪巷被拆，改建成牛车水大厦（Kreta Ayer Complex）。今天的佛牙寺龙华院也建在硕莪巷的旧址上。壁画家叶耀宗就出生在这条巷子。'
    ],
    storyEn: [
      'In the 1840s there were factories here making sago flour, which gave Sago Street and Sago Lane their names.',
      'Sago Lane later became known for its death houses. People in their last days, including the destitute, were brought to the upper floors to die, with funeral parlours below. Shops sold paper models, clothes and flowers to be burnt at funerals. The government banned death houses in 1961.',
      'Part of Sago Lane was cleared in the early 1970s to build the Kreta Ayer (Chinatown) Complex, and the Buddha Tooth Relic Temple now stands on the old lane. The muralist Yip Yew Chong was born here.'
    ],
    words: [
      { zh: '硕莪', py: 'shuò’é', en: 'sago' },
      { zh: '殡葬', py: 'bìnzàng', en: 'funeral and burial' },
      { zh: '焚烧', py: 'fénshāo', en: 'to burn' },
      { zh: '禁止', py: 'jìnzhǐ', en: 'to ban' },
      { zh: '旧址', py: 'jiùzhǐ', en: 'former site' }
    ],
    look: [
      { zh: '找一找佛牙寺旁边剩下的一小段硕莪巷。', en: 'Find the short stretch of Sago Lane left beside the Buddha Tooth Relic Temple.' },
      { zh: '附近的班达街（Banda Street）还有卖纸扎祭品的店吗？', en: 'Are there still shops selling paper offerings on nearby Banda Street?' }
    ],
    quiz: {
      qZh: '硕莪巷从前以什么出名？', qEn: 'What was Sago Lane once known for?',
      options: [ { zh: '死人屋和殡葬店', en: 'Death houses and funeral parlours' }, { zh: '粤剧戏院', en: 'Cantonese opera theatres' }, { zh: '鱼市场', en: 'A fish market' } ],
      answer: 0,
      whyZh: '硕莪巷的死人屋到1961年才被禁止。', whyEn: 'Sago Lane’s death houses were banned only in 1961.'
    },
    think: { zh: '为什么一些早期移民在生命的最后，会住进死人屋？这反映了他们怎样的处境？', en: 'Why did some early migrants spend their last days in a death house? What does this say about their lives?' },
    sources: ['nlb-sago', 'btrt-history', 'ntu-yyc']
  },
  {
    id: 'telokayer', theme: 'arch', also: ['faith'],
    zh: '直落亚逸街：从前的海岸线', en: 'Telok Ayer Street: the old shoreline',
    lat: 1.281085, lng: 103.847820, where: 'Telok Ayer Street, by Thian Hock Keng',
    storyZh: [
      '很难想象，直落亚逸街从前就在海边！马来语“Telok Ayer”是“海湾”和“水”的意思。早期的华人移民坐船来到这里上岸，岸边的庙宇是他们感谢一路平安的第一站。',
      '1887年，直落亚逸湾被填平，才有了今天的塞西尔街（Cecil Street）和罗敏申路（Robinson Road）；1900年代初再次填海，又有了珊顿道（Shenton Way）。',
      '同乡移民也在这里成立会馆，照顾会员的生活，办节庆、奖学金和祭祖活动。98号的应和会馆是客家移民在1822年创办的，至今还在原址，这在新加坡的会馆中是唯一的。'
    ],
    storyEn: [
      'Hard to imagine, but Telok Ayer Street was once the beach. In Malay, “Telok Ayer” means “bay” and “water”. Early Chinese migrants landed here by boat, and the temples along the shore were their first stop to give thanks for a safe voyage.',
      'Telok Ayer Bay was reclaimed in 1887, creating the land for today’s Cecil Street and Robinson Road. More reclamation in the early 1900s created Shenton Way.',
      'Migrants from the same hometown also set up clan associations here to look after members, and to hold festivals, give scholarships and honour ancestors. Ying Fo Fui Kun at No. 98, founded by Hakka migrants in 1822, is the only clan association still in its original building.'
    ],
    words: [
      { zh: '海岸线', py: 'hǎi’ànxiàn', en: 'shoreline' },
      { zh: '上岸', py: 'shàng’àn', en: 'to come ashore' },
      { zh: '填海', py: 'tiánhǎi', en: 'land reclamation' },
      { zh: '会馆', py: 'huìguǎn', en: 'clan association' },
      { zh: '同乡', py: 'tóngxiāng', en: 'people from the same hometown' }
    ],
    look: [
      { zh: '沿着街走，找到天福宫、福德祠和阿尔阿布拉回教堂（Al-Abrar Mosque），它们从前都面向大海。', en: 'Walk the street and find Thian Hock Keng, Fuk Tak Chi and Al-Abrar Mosque, which all once faced the sea.' },
      { zh: '往东看高楼的方向，想象那里从前是一片海。', en: 'Look east towards the towers and imagine the sea there.' },
      { zh: '找到98号的应和会馆。', en: 'Find Ying Fo Fui Kun at No. 98.' }
    ],
    quiz: {
      qZh: '为什么直落亚逸街上有好几座很早建成的庙宇？', qEn: 'Why are there several early temples on Telok Ayer Street?',
      options: [ { zh: '这里从前是海边，移民在这里上岸', en: 'It was the shore, where migrants landed' }, { zh: '这里地势最高', en: 'It is the highest ground' }, { zh: '政府规定庙宇只能建在这里', en: 'The government allowed temples only here' } ],
      answer: 0,
      whyZh: '移民上岸后，先到岸边的庙宇感谢神明保佑。', whyEn: 'Migrants went first to the temples on the shore to give thanks.'
    },
    think: { zh: '如果你是刚上岸的移民，人生地不熟，会馆能给你哪些帮助？', en: 'As a newly arrived migrant who knows no one, how could a clan association help you?' },
    sources: ['ura-tkay', 'roots-clans', 'nlb-fuktakchi']
  },

  // ───────────── 宗教场所 ─────────────
  {
    id: 'mariamman', theme: 'faith',
    zh: '马里安曼兴都庙', en: 'Sri Mariamman Temple',
    lat: 1.282676, lng: 103.845155, where: '244 South Bridge Road',
    storyZh: [
      '这是新加坡最古老的兴都庙，1827年由来自槟城的政府文员 Naraina Pillai 创建。最早的庙用木头和亚答叶搭成，现在的砖砌庙宇，最古老的部分建于1843年左右。',
      '门口五层高的门楼塔，满是色彩鲜艳的神像。宝塔街和庙街就是因为它而得名的。每年十月或十一月，这里举行蹈火节，信徒赤脚走过约三米长的火炭。',
      '它也曾是新移民的落脚处、调解纠纷的地方，还是早期兴都教婚姻的登记处。1973年，它被列为国家古迹。'
    ],
    storyEn: [
      'This is Singapore’s oldest Hindu temple, founded in 1827 by Naraina Pillai, a government clerk from Penang. The first temple was built of wood and attap; the oldest parts of today’s brick temple date from about 1843.',
      'The five-tier gopuram over the entrance is covered in brightly painted deities, and it gave Pagoda Street and Temple Street their names. Every October or November, devotees walk barefoot across about three metres of burning charcoal at the Theemithi festival.',
      'The temple was also a first refuge for new migrants, a place to settle disputes and an early registry of Hindu marriages. It became a national monument in 1973.'
    ],
    words: [
      { zh: '兴都庙', py: 'xīngdūmiào', en: 'Hindu temple' },
      { zh: '门楼塔', py: 'ménlóutǎ', en: 'gateway tower (gopuram)' },
      { zh: '信徒', py: 'xìntú', en: 'devotee' },
      { zh: '赤脚', py: 'chìjiǎo', en: 'barefoot' },
      { zh: '国家古迹', py: 'guójiā gǔjì', en: 'national monument' }
    ],
    look: [
      { zh: '门楼塔有几层？塔上的神像是什么颜色？', en: 'How many tiers does the tower have? What colours are the figures?' },
      { zh: '围墙顶上有牛的雕像，找一找。', en: 'Find the cow sculptures on top of the boundary wall.' },
      { zh: '入庙参观前要脱鞋，请尊重礼拜的人。', en: 'Remove your shoes before entering, and respect worshippers.' }
    ],
    quiz: {
      qZh: '每年在这里举行的蹈火节，信徒要做什么？', qEn: 'What do devotees do at the Theemithi festival here?',
      options: [ { zh: '赤脚走过火炭', en: 'Walk barefoot over burning charcoal' }, { zh: '放天灯', en: 'Release sky lanterns' }, { zh: '赛龙舟', en: 'Race dragon boats' } ],
      answer: 0,
      whyZh: '信徒赤脚走过约三米长的火炭。', whyEn: 'Devotees walk across about three metres of burning charcoal.'
    },
    think: { zh: '为什么一座兴都庙会建在“唐人街”里？早年的市镇规划把不同族群分区居住，可是各区从来没有严格分开。这告诉我们早期新加坡是什么样的社会？', en: 'Why is there a Hindu temple in Chinatown? The early town plan gave each community its own area, but the areas were never strictly separate. What does this tell us about early Singapore?' },
    sources: ['nlb-mariamman', 'roots-mariamman', 'roots-60objects']
  },
  {
    id: 'jamae', theme: 'faith',
    zh: '詹美回教堂', en: 'Jamae Mosque',
    lat: 1.283155, lng: 103.845439, where: '218 South Bridge Road',
    storyZh: [
      '詹美回教堂由朱利亚（Chulia）穆斯林兴建。他们是来自南印度科罗曼德尔海岸、说淡米尔语的商人和钱币兑换商。现在的建筑建于1830至1835年。',
      '门口有两座八角形的宣礼塔，每座有七层拱形小龛，中间连着一个像小宫殿的门面。建筑以印度伊斯兰风格为主，也加入了欧洲新古典主义的柱子。',
      '有意思的是，窗户下面还嵌着中国的绿色琉璃通花瓷砖。旁边的摩士街（Mosque Street）据说就是因为这座回教堂而得名。1974年，它被列为国家古迹。'
    ],
    storyEn: [
      'Jamae Mosque was built by Chulia Muslims, Tamil-speaking traders and moneychangers from the Coromandel Coast of South India. The present building dates from 1830–1835.',
      'Twin octagonal minarets flank the gate, each with seven levels of arched niches, joined by a facade like a miniature palace. The design is mainly Indo-Islamic, with European Neoclassical columns.',
      'Look closely and you will find Chinese green-glazed, pierced porcelain tiles beneath the windows. Mosque Street is believed to be named after it. It became a national monument in 1974.'
    ],
    words: [
      { zh: '回教堂', py: 'huíjiàotáng', en: 'mosque' },
      { zh: '宣礼塔', py: 'xuānlǐtǎ', en: 'minaret' },
      { zh: '兑换商', py: 'duìhuànshāng', en: 'moneychanger' },
      { zh: '八角形', py: 'bājiǎoxíng', en: 'octagonal' },
      { zh: '琉璃', py: 'liúli', en: 'glazed (ceramic)' }
    ],
    look: [
      { zh: '数一数宣礼塔上有几层小龛。', en: 'Count the levels of niches on a minaret.' },
      { zh: '找一找窗下的绿色中国瓷砖。', en: 'Find the green Chinese tiles under the windows.' },
      { zh: '参观时衣着要端庄，礼拜时间请不要打扰。', en: 'Dress modestly, and do not disturb prayer times.' }
    ],
    quiz: {
      qZh: '詹美回教堂的窗户下面，可以找到哪一种来自中国的装饰？', qEn: 'Which Chinese decoration can you find beneath the mosque’s windows?',
      options: [ { zh: '绿色琉璃瓷砖', en: 'Green glazed tiles' }, { zh: '石狮子', en: 'Stone lions' }, { zh: '红灯笼', en: 'Red lanterns' } ],
      answer: 0,
      whyZh: '窗下嵌着中国的绿色琉璃通花瓷砖。', whyEn: 'Chinese green-glazed pierced tiles sit beneath the windows.'
    },
    think: { zh: '一座印度穆斯林建的回教堂，用上了欧洲的柱子和中国的瓷砖。这样的“混搭”说明了什么？', en: 'A mosque built by Indian Muslims uses European columns and Chinese tiles. What does this mix tell us?' },
    sources: ['roots-jamae', 'nlb-jamae']
  },
  {
    id: 'buddhatooth', theme: 'faith', also: ['arch'],
    zh: '佛牙寺龙华院', en: 'Buddha Tooth Relic Temple',
    lat: 1.281494, lng: 103.844242, where: '288 South Bridge Road',
    storyZh: [
      '佛牙寺龙华院在2007年开幕，是这一带最年轻的宗教建筑。它的设计结合了佛教的坛城布局和中国唐朝的建筑风格，和附近福建、潮州风格的老庙很不一样。',
      '根据新加坡旅游局的介绍，寺里供奉着佛教徒相信是佛陀左犬齿的佛牙舍利，安放在用320公斤黄金制成的舍利塔里。寺里还有两个博物馆。',
      '这座寺庙就建在从前的硕莪巷上。'
    ],
    storyEn: [
      'Opened in 2007, this is the youngest place of worship in the area. Its design combines a Buddhist mandala layout with Tang-dynasty architecture, quite unlike the Hokkien and Teochew styles of the older temples nearby.',
      'According to the Singapore Tourism Board, it holds what Buddhists regard as the Buddha’s left canine tooth, kept in a stupa made from 320 kg of gold. The temple also has two museums.',
      'It stands on the site of the old Sago Lane.'
    ],
    words: [
      { zh: '唐朝', py: 'Tángcháo', en: 'Tang dynasty' },
      { zh: '供奉', py: 'gòngfèng', en: 'to enshrine' },
      { zh: '舍利', py: 'shèlì', en: 'relic' },
      { zh: '坛城', py: 'tánchéng', en: 'mandala' }
    ],
    look: [
      { zh: '比较它和天福宫的屋顶，有什么不同？', en: 'Compare its roof with Thian Hock Keng’s. What is different?' },
      { zh: '寺里正在礼佛时，请保持安静。', en: 'Keep quiet while people are praying.' }
    ],
    quiz: {
      qZh: '佛牙寺龙华院模仿的是中国哪一个朝代的建筑风格？', qEn: 'Which Chinese dynasty’s architecture does the temple follow?',
      options: [ { zh: '唐朝', en: 'Tang' }, { zh: '明朝', en: 'Ming' }, { zh: '清朝', en: 'Qing' } ],
      answer: 0,
      whyZh: '它采用唐朝的建筑风格。', whyEn: 'It is built in a Tang-dynasty style.'
    },
    think: { zh: '新庙和一百多年的老庙站在同一个街区。你觉得在历史街区里可以盖新的建筑吗？为什么？', en: 'A new temple stands among buildings more than a century old. Should new buildings go up in a historic district? Why?' },
    sources: ['btrt-history', 'stb-btrt']
  },
  {
    id: 'thianhockkeng', theme: 'faith', also: ['arch'],
    zh: '天福宫', en: 'Thian Hock Keng',
    lat: 1.281084, lng: 103.847507, where: '158 Telok Ayer Street',
    storyZh: [
      '天福宫是福建移民的庙宇，供奉海上女神妈祖。早在1821至1822年，这里已有一座小庙；现在的天福宫建于1839至1842年，建材从中国运来，雕刻由福建工匠完成。',
      '当时庙前就是大海。移民一上岸，就来这里感谢妈祖保佑他们平安渡海。1907年，光绪皇帝赐了一块写着“波靖南溟”的牌匾。',
      '天福宫也是新加坡福建会馆最早的会址。1973年，它被列为国家古迹。'
    ],
    storyEn: [
      'Thian Hock Keng is the Hokkien community’s temple to Mazu, goddess of the sea. A small prayer house stood here by 1821–1822; the present temple was built in 1839–1842 with materials brought from China and carvings by artisans from Fujian.',
      'The sea once came right up to its door. Migrants came here as soon as they landed to thank Mazu for a safe crossing. In 1907 the Guangxu Emperor presented a plaque reading 波靖南溟, “gentle waves over the South Seas”.',
      'It was also the first home of the Singapore Hokkien Huay Kuan, and became a national monument in 1973.'
    ],
    words: [
      { zh: '妈祖', py: 'Māzǔ', en: 'Mazu, goddess of the sea' },
      { zh: '保佑', py: 'bǎoyòu', en: 'to protect, bless' },
      { zh: '渡海', py: 'dùhǎi', en: 'to cross the sea' },
      { zh: '牌匾', py: 'páibiǎn', en: 'inscribed plaque' },
      { zh: '工匠', py: 'gōngjiàng', en: 'craftsman' }
    ],
    look: [
      { zh: '屋脊两端像燕子尾巴一样翘起来，上面还有双龙抢珠。', en: 'The roof ridges curve up like swallow tails, with two dragons chasing a pearl.' },
      { zh: '屋顶上的人物和花鸟，是用彩色瓷片剪贴而成的“剪粘”。', en: 'Roof figures, plants and creatures made of cut coloured porcelain (jian nian).' },
      { zh: '在正殿找一找“波靖南溟”牌匾。', en: 'Find the 波靖南溟 plaque in the main hall.' }
    ],
    quiz: {
      qZh: '天福宫供奉的主神是谁？', qEn: 'Which deity is Thian Hock Keng mainly dedicated to?',
      options: [ { zh: '妈祖', en: 'Mazu' }, { zh: '关公', en: 'Guan Gong' }, { zh: '大伯公', en: 'Tua Pek Kong' } ],
      answer: 0,
      whyZh: '妈祖是海上女神，保护航海的人。', whyEn: 'Mazu is the sea goddess who protects seafarers.'
    },
    think: { zh: '早期移民为什么特别感谢妈祖？想一想他们坐船南来时会遇到哪些危险。', en: 'Why were early migrants so grateful to Mazu? Think about the dangers of the voyage south.' },
    sources: ['nlb-thk', 'roots-thk', 'muse-thk', 'nlb-2cities', 'roots-clans']
  },
  {
    id: 'fuktakchi', theme: 'faith',
    zh: '福德祠', en: 'Fuk Tak Chi',
    lat: 1.282922, lng: 103.848735, where: '76 Telok Ayer Street',
    storyZh: [
      '福德祠的前身，是客家和广府移民在1824年设立的小神坛，据说是新加坡第一座华人庙宇。这里供奉大伯公，各个方言群的华人都来拜他，相信他能保佑大家远离疾病和危险。',
      '福德祠也是客家人和广府人聚会、互相帮助、调解纠纷的地方。它原本面向大海，现在被填海得来的土地隔开了。',
      '1994年，它不再作为庙宇使用。1998年重新开放，成为博物馆，展出约200件由牛车水居民捐出的文物。'
    ],
    storyEn: [
      'Fuk Tak Chi began in 1824 as a small shrine set up by Hakka and Cantonese migrants, and is said to be Singapore’s first Chinese temple. It honoured Tua Pek Kong, worshipped by Chinese of every dialect group as a protector against illness and danger.',
      'It was also where the Hakka and Cantonese communities met, helped one another and settled disputes. It once faced the sea, but reclaimed land now separates it from the shore.',
      'It closed as a temple in 1994 and reopened in 1998 as a museum, showing about 200 objects donated by Chinatown residents.'
    ],
    words: [
      { zh: '神坛', py: 'shéntán', en: 'shrine, altar' },
      { zh: '方言群', py: 'fāngyánqún', en: 'dialect group' },
      { zh: '调解', py: 'tiáojiě', en: 'to mediate' },
      { zh: '纠纷', py: 'jiūfēn', en: 'dispute' },
      { zh: '文物', py: 'wénwù', en: 'historical object' }
    ],
    look: [
      { zh: '红白两色的建筑，屋顶是什么形状？', en: 'A red-and-white building: what shape is its roof?' },
      { zh: '入口和门前空地的布局，像古代衙门的公堂。', en: 'The entrance is laid out like a Chinese magistrate’s court.' }
    ],
    quiz: {
      qZh: '福德祠今天是什么地方？', qEn: 'What is Fuk Tak Chi today?',
      options: [ { zh: '博物馆', en: 'A museum' }, { zh: '会馆', en: 'A clan association' }, { zh: '学校', en: 'A school' } ],
      answer: 0,
      whyZh: '1998年起，福德祠成为展出文物的博物馆。', whyEn: 'Since 1998 it has been a museum of donated objects.'
    },
    think: { zh: '大伯公受到不同方言群的华人拜祭。在异乡，为什么大家需要一位“共同”的神明？', en: 'Chinese of every dialect group worshipped Tua Pek Kong. Why might people far from home need a shared deity?' },
    sources: ['roots-fuktakchi', 'nlb-fuktakchi']
  },
  {
    id: 'yuehhaiching', theme: 'faith',
    zh: '粤海清庙', en: 'Yueh Hai Ching Temple',
    lat: 1.284567, lng: 103.849267, where: '30B Phillip Street',
    storyZh: [
      '粤海清庙由潮州先辈创建。据说林泮在1826年在这里建了一座正式的庙宇，1852至1855年重建。1845年起，由潮州人的义安公司管理。',
      '庙里有两座殿：天后宫供奉妈祖，上帝宫供奉潮州人的守护神玄天上帝。1899年，光绪皇帝赐它御匾；在新加坡，只有它和天福宫得过这样的荣誉。',
      '2011至2014年修复后，它获得2014年联合国教科文组织亚太地区文化遗产保护奖的优异奖。1996年，它被列为国家古迹。'
    ],
    storyEn: [
      'Yueh Hai Ching was founded by Teochew pioneers. Lin Pan is believed to have built a proper temple here in 1826; it was rebuilt in 1852–1855. The Teochew association Ngee Ann Kongsi has managed it since 1845.',
      'It has two halls: Tian Hou Gong for Mazu, and Shang Di Gong for Xuan Tian Shang Di, the Teochew patron deity. In 1899 the Guangxu Emperor gave it an imperial signboard, an honour shared in Singapore only with Thian Hock Keng.',
      'After restoration from 2011 to 2014 it won an Award of Merit in the 2014 UNESCO Asia-Pacific Heritage Awards. It became a national monument in 1996.'
    ],
    words: [
      { zh: '潮州', py: 'Cháozhōu', en: 'Teochew (Chaozhou)' },
      { zh: '守护神', py: 'shǒuhùshén', en: 'patron deity' },
      { zh: '御匾', py: 'yùbiǎn', en: 'imperial signboard' },
      { zh: '修复', py: 'xiūfù', en: 'to restore' }
    ],
    look: [
      { zh: '屋顶上挤满了立体的人物、城镇和花鸟走兽。', en: 'The roofs are crowded with 3-D figures, little towns, plants and animals.' },
      { zh: '两座殿并排，各有自己的入口。', en: 'Two halls side by side, each with its own entrance.' }
    ],
    quiz: {
      qZh: '粤海清庙的两座殿，分别供奉谁？', qEn: 'Who are the temple’s two halls dedicated to?',
      options: [ { zh: '妈祖和玄天上帝', en: 'Mazu and Xuan Tian Shang Di' }, { zh: '大伯公和观音', en: 'Tua Pek Kong and Guanyin' }, { zh: '关公和孔子', en: 'Guan Gong and Confucius' } ],
      answer: 0,
      whyZh: '天后宫供奉妈祖，上帝宫供奉玄天上帝。', whyEn: 'Tian Hou Gong honours Mazu; Shang Di Gong honours Xuan Tian Shang Di.'
    },
    think: { zh: '福建人有天福宫，潮州人有粤海清庙。不同方言群各自建庙，对他们有什么意义？', en: 'Hokkiens built Thian Hock Keng and Teochews built Yueh Hai Ching. What did having their own temple mean to each group?' },
    sources: ['roots-yhc', 'nlb-yhc']
  },

  // ───────────── 叶耀宗壁画 ─────────────
  {
    id: 'm-thk', theme: 'mural', also: ['samsui'],
    zh: '《天福宫壁画》', en: 'Thian Hock Keng Mural',
    lat: 1.281257, lng: 103.847228, where: 'Rear wall of Thian Hock Keng, seen from Amoy Street',
    year: '2017',
    storyZh: [
      '在天福宫的后墙上，叶耀宗用中国画卷的方式，画了一幅44米长的壁画，讲述福建先辈南来的故事。这幅画是为2017年新加坡福建节而画的。',
      '画里有离乡的年轻人、在新加坡河边搬运货物的苦力、运水的牛车和甘榜生活。故事一直讲到为新加坡建造第一批组屋的三水妇女，前后跨越一百五十多年。'
    ],
    storyEn: [
      'On the back wall of Thian Hock Keng, Yip Yew Chong painted a mural 44 metres long in the manner of a Chinese scroll, telling the story of the early Hokkien migrants. It was made for the 2017 Singapore Hokkien Festival.',
      'It shows young men leaving home, coolies loading and unloading goods on the Singapore River, bullock carts carrying water and kampong life, and ends with the Samsui women who built the first HDB flats: more than 150 years of migration.'
    ],
    words: [
      { zh: '画卷', py: 'huàjuàn', en: 'painted scroll' },
      { zh: '南来', py: 'nánlái', en: 'to come south (to Nanyang)' },
      { zh: '搬运', py: 'bānyùn', en: 'to carry, haul' },
      { zh: '组屋', py: 'zǔwū', en: 'HDB flat' }
    ],
    look: [
      { zh: '这幅画应该从左边还是右边开始看？说说你的理由。', en: 'Should you read it from the left or the right? Why?' },
      { zh: '找一找：运水的牛车、搬货的苦力、戴红头巾的三水妇女。', en: 'Find the water-carrying bullock cart, the coolies hauling goods and the Samsui women in red headscarves.' }
    ],
    quiz: {
      qZh: '这幅壁画的故事讲到哪一群人为新加坡建造第一批组屋？', qEn: 'Which group does the mural show building the first HDB flats?',
      options: [ { zh: '三水妇女', en: 'Samsui women' }, { zh: '英国士兵', en: 'British soldiers' }, { zh: '印度商人', en: 'Indian traders' } ],
      answer: 0,
      whyZh: '故事以建造组屋的三水妇女作结。', whyEn: 'The story ends with the Samsui women who built HDB flats.'
    },
    think: { zh: '如果要你在这幅壁画后面再加一幕，画今天的新加坡，你会画什么？为什么？', en: 'If you added one more scene showing Singapore today, what would you paint, and why?' },
    sources: ['yc-list', 'yc-thk', 'cts-thkmural', 'hd-yyc', 'wochinese-murals', 'lp-thkmural'],
    flags: ['mural']
  },
  {
    id: 'm-midautumn', theme: 'mural',
    zh: '《庆中秋》', en: 'Mid-Autumn Festival',
    lat: 1.283684, lng: 103.843464, where: 'Back lane of 83 Pagoda Street, behind Lucky Chinatown',
    year: '2018',
    storyZh: [
      '这幅壁画画的是中秋节。2018年9月，叶耀宗在幸运商业中心（Lucky Chinatown）后巷完成这幅画，路过的人可以站在旁边看他作画。',
      '它是叶耀宗在2016年构想的“牛车水昔日情怀”（Dreams of Chinatown）六幅壁画之一。六幅都画完了：最早一幅是2018年的《写信佬·妙手挥春》，最后一幅是2023年的《木屐与缸瓦铺》。中秋节在农历八月十五，人们赏月、吃月饼、提灯笼。'
    ],
    storyEn: [
      'This mural shows the Mid-Autumn Festival. Yip finished it in September 2018 in the back lane behind Lucky Chinatown, while passers-by watched him paint.',
      'It is one of six scenes he planned in 2016 for a series he calls Dreams of Chinatown. All six are now painted, from the Letter Writer in 2018 to the Clog Maker in 2023. The festival falls on the 15th day of the eighth lunar month, when people admire the moon, eat mooncakes and carry lanterns.'
    ],
    words: [
      { zh: '月饼', py: 'yuèbing', en: 'mooncake' },
      { zh: '灯笼', py: 'dēnglong', en: 'lantern' },
      { zh: '农历', py: 'nónglì', en: 'lunar calendar' },
      { zh: '后巷', py: 'hòuxiàng', en: 'back lane' }
    ],
    look: [
      { zh: '画里有哪些中秋节的应节食物？', en: 'Which festival foods can you spot?' },
      { zh: '画里的灯笼是用什么做的？和你小时候玩的一样吗？', en: 'What are the lanterns made of? Are they like the ones you played with?' }
    ],
    quiz: {
      qZh: '中秋节是农历几月几日？', qEn: 'When is the Mid-Autumn Festival in the lunar calendar?',
      options: [ { zh: '八月十五', en: '15th day, 8th month' }, { zh: '五月初五', en: '5th day, 5th month' }, { zh: '正月十五', en: '15th day, 1st month' } ],
      answer: 0,
      whyZh: '五月初五是端午节，正月十五是元宵节。', whyEn: 'The 5th of the 5th month is Duanwu; the 15th of the 1st month is Yuanxiao.'
    },
    think: { zh: '你家怎么过中秋节？和画里几十年前的中秋节相比，有什么不同？', en: 'How does your family celebrate Mid-Autumn? How is it different from the festival in the mural?' },
    sources: ['yc-list', 'yc-midautumn', 'indep-midautumn', 'ms-2021'],
    flags: ['mural']
  },
  {
    id: 'm-market', theme: 'mural',
    zh: '牛车水巴刹与《木屐与缸瓦铺》', short: '巴刹与木屐店', en: 'Chinatown Market and Clog Maker & Kitchenware Shop',
    lat: 1.282887, lng: 103.844394, where: '30 Temple Street, and the side alley of 25 Temple Street across the road',
    year: '2021, 2023',
    storyZh: [
      '庙街30号的山墙上，有一幅三层楼高的巴刹壁画（画家只给了英文题目 Chinatown Market）。2021年，叶耀宗在雨季里画了24天，没有打草稿。楼下是咖啡店、海味酱油店、理发摊和卖菜卖鱼的巴刹，三楼有一位阿伯往下倒茶。画里热闹的咖啡店招牌“顺成茶室”，是为了纪念他的父亲；他的母亲在画里出现了两次，经营一个小吃摊。',
      '对面庙街25号的侧巷里是《木屐与缸瓦铺》，画的是1948年开业的老店“劉再成”（Lau Choy Seng）。从前店里一半做木屐、卖木屐，一半卖锅碗瓢盆。到了1980年代橡胶拖鞋流行，木屐生意就停了，缸瓦生意传到第二、第三代，今天还在。'
    ],
    storyEn: [
      'On the gable wall of 30 Temple Street is a market scene three storeys high (the artist titled it only in English, Chinatown Market). In 2021 Yip painted it over 24 wet days, without a sketch. Below are a coffee shop, a dried-seafood and soy-sauce shop, a hairdresser and wet-market stalls; on the third storey an uncle pours tea. The coffee shop sign 順成茶室 honours his father, and his mother appears twice, running a food stall.',
      'Across the road, in the side alley of 25 Temple Street, Clog Maker & Kitchenware Shop shows Lau Choy Seng, opened in 1948. Half the shop made and sold wooden clogs and half sold kitchenware. Clogs gave way to rubber sandals in the 1980s, but the kitchenware business passed to the second and third generations and is still there.'
    ],
    words: [
      { zh: '巴刹', py: 'bāshā', en: 'market (from Malay pasar)' },
      { zh: '草稿', py: 'cǎogǎo', en: 'draft, sketch' },
      { zh: '纪念', py: 'jìniàn', en: 'to commemorate' },
      { zh: '木屐', py: 'mùjī', en: 'wooden clogs' },
      { zh: '手艺', py: 'shǒuyì', en: 'craft, skill' }
    ],
    look: [
      { zh: '找一找：从三楼倒下来的茶。', en: 'Find the tea being poured from the third storey.' },
      { zh: '找一找：一只壁虎，还有挂在墙上的橡皮圈。', en: 'Find a lizard, and rubber bands hanging on the wall.' },
      { zh: '一个男孩张大嘴巴，等什么跳进去？', en: 'A boy opens his mouth wide. What is about to jump in?' },
      { zh: '找一找：卖蛇和四脚蛇的摊子。', en: 'Find the stall selling snakes and monitor lizards.' },
      { zh: '过马路，到25号侧巷看做木屐的师傅。', en: 'Cross to the side alley of No. 25 to see the clog maker.' }
    ],
    quiz: {
      qZh: '为什么木屐店后来不再做木屐？', qEn: 'Why did the shop stop making clogs?',
      options: [ { zh: '橡胶拖鞋流行了', en: 'Rubber sandals became popular' }, { zh: '政府禁止', en: 'The government banned them' }, { zh: '木头太贵', en: 'Wood became too expensive' } ],
      answer: 0,
      whyZh: '1980年代橡胶拖鞋流行，木屐生意就停了。', whyEn: 'Clog-making ended when rubber sandals became popular in the 1980s.'
    },
    think: { zh: '画家把父母画进了壁画里。如果你要为家人画一幅画，你会画什么场景？为什么？', en: 'Yip painted his parents into the mural. If you painted your family, what scene would you choose, and why?' },
    sources: ['yc-list', 'yc-market', 'yc-clog', 'ms-2021', 'timeout-market', 'mccy-kaya'],
    flags: ['mural']
  },
  {
    id: 'm-home', theme: 'mural',
    zh: '《我家牛车水》', en: 'My Chinatown Home',
    lat: 1.282404, lng: 103.844251, where: '30 Smith Street',
    year: '2019',
    storyZh: [
      '这幅壁画像把店屋切开一样，让我们看见里面的生活：客厅、几家人一起睡的长木床、饭厅和厨房。当裁缝的祖母在缝百衲被，孩子们在床上下飞行棋，妈妈在厨房煎年糕。',
      '画的是叶耀宗的第一个家，在硕莪巷一间店屋的二楼，楼下是殡仪馆。他家向屋主租下整层，再分租给另外四户人家。1983年整条街要拆，他们搬进组屋。那块地空了二十多年，2007年在旁边建起了佛牙寺。'
    ],
    storyEn: [
      'Like a shophouse cut open, this mural shows the life inside: the living room, the long wooden bed several families slept on, the dining area and the kitchen. His grandmother, a seamstress, sews a patchwork blanket, the children play aeroplane chess, and his mother fries New Year cake.',
      'It is Yip’s first home, on the second storey of a Sago Lane shophouse above a funeral parlour. His family rented the floor and sublet rooms to four other families. They moved out in 1983 when the street was cleared; the plot stayed empty for over twenty years, and the Buddha Tooth Relic Temple was built beside it in 2007.'
    ],
    words: [
      { zh: '剖面', py: 'pōumiàn', en: 'cross-section' },
      { zh: '裁缝', py: 'cáifeng', en: 'seamstress, tailor' },
      { zh: '分租', py: 'fēnzū', en: 'to sublet' },
      { zh: '租', py: 'zū', en: 'to rent' },
      { zh: '用品', py: 'yòngpǐn', en: 'household items' }
    ],
    look: [
      { zh: '数一数画里分成几个房间。', en: 'How many rooms are shown?' },
      { zh: '找一找：藤条、蚊香、录音机、壁虎和老鼠夹。', en: 'Find the cane, the mosquito coil, the cassette player, the gecko and the rat trap.' },
      { zh: '为什么有一个柜子挂在天花板下？猜猜看。', en: 'Why is one cabinet hanging from the ceiling? Make a guess.' }
    ],
    quiz: {
      qZh: '叶耀宗小时候住的那层楼，最多住了几户人家？', qEn: 'Up to how many families shared the floor Yip grew up on?',
      options: [ { zh: '五户', en: 'Five' }, { zh: '一户', en: 'One' }, { zh: '二十户', en: 'Twenty' } ],
      answer: 0,
      whyZh: '他家加上分租的四户，一共五户人家。', whyEn: 'As many as five families lived on one floor.'
    },
    think: { zh: '画里的家具和用品，哪一样今天已经消失了？它的消失说明生活有了什么改变？', en: 'Which item in the mural has disappeared from homes today? What change in daily life does that show?' },
    sources: ['yc-list', 'yc-home', 'cts-home', 'scmp-murals', 'biblioasia-yyc'],
    flags: ['mural']
  },
  {
    id: 'm-opera', theme: 'mural',
    zh: '《做大戏》', en: 'Cantonese Opera',
    lat: 1.282296, lng: 103.845147, where: 'Temple Street, on the gable wall of 252 South Bridge Road',
    year: '2019',
    storyZh: [
      '在庙街和桥南路的交界，叶耀宗画了一台街头粤剧。1960年代，看戏是牛车水人喜爱的娱乐；到了1970、80年代，简陋的木戏台上还常有画着脸谱、穿着鲜艳戏服的演员在演出。',
      '叶耀宗小时候常跟着姑妈到处看大戏。他从2015年就想画这幅画，花了三年才取得各方同意，2019年4月用十天画完，还借这幅画为公益金筹款。画里有台上的演员、正在准备的后台、看得入迷的大人小孩，还有来做生意的流动小贩。'
    ],
    storyEn: [
      'At the corner of Temple Street and South Bridge Road, Yip painted a street opera. Opera was a favourite entertainment in Chinatown in the 1960s, and through the 1970s and 80s actors in painted faces and bright costumes still performed on rickety wooden stages.',
      'As a boy, Yip followed his aunt to opera performances all over Chinatown. He dreamt of this mural from 2015, spent three years winning the approvals, painted it over ten days in April 2019, and used it to raise funds for the Community Chest. It shows performers on stage, the backstage area, children and adults watching, and the mobile food stalls that came for the crowd.'
    ],
    words: [
      { zh: '粤剧', py: 'yuèjù', en: 'Cantonese opera' },
      { zh: '戏台', py: 'xìtái', en: 'opera stage' },
      { zh: '脸谱', py: 'liǎnpǔ', en: 'painted opera face' },
      { zh: '戏服', py: 'xìfú', en: 'opera costume' }
    ],
    look: [
      { zh: '后台的演员在做什么？', en: 'What are the actors doing backstage?' },
      { zh: '台下的观众里，谁看得最入迷？', en: 'Who in the audience looks most absorbed?' }
    ],
    quiz: {
      qZh: '粤剧用哪一种方言演唱？', qEn: 'Which dialect is Cantonese opera sung in?',
      options: [ { zh: '广东话', en: 'Cantonese' }, { zh: '福建话', en: 'Hokkien' }, { zh: '潮州话', en: 'Teochew' } ],
      answer: 0,
      whyZh: '粤剧就是用广东话（粤语）演唱的戏曲。', whyEn: 'Cantonese opera is sung in Cantonese.'
    },
    think: { zh: '从前的人在街上一起看戏，今天的人各自在手机上看视频。娱乐方式改变了，社区生活有什么不同？', en: 'People once watched opera together in the street; today we watch videos alone on our phones. How has this changed community life?' },
    sources: ['yc-list', 'yc-opera', 'mccy-kaya', 'scmp-murals', 'cts-opera'],
    flags: ['mural']
  },
  {
    id: 'm-letter', theme: 'mural', also: ['samsui'],
    zh: '《写信佬·妙手挥春》', en: 'Letter Writer',
    lat: 1.282942, lng: 103.842920, where: 'New Bridge Centre, 336 Smith Street',
    year: '2018',
    storyZh: [
      '很多早期移民不会读写，要寄信回家，就请“代书先生”帮忙写信、读信。代书先生让离乡的人和家人保持联系。',
      '他们也替人写春联和神台上的字，所以叫“妙手挥春”。三水妇女也常请他们写家书。1983年牛车水大厦落成以前，街上常见这样的摊子。叶耀宗在史密斯街靠新桥路的一面墙上画了这幅画，这是他和两个孩子一起画的第一幅壁画。'
    ],
    storyEn: [
      'Many early migrants could not read or write, so they paid a letter writer to write and read their letters home. Letter writers kept migrants in touch with their families.',
      'They also wrote New Year couplets and calligraphy for family altars, hence the second half of the title. Samsui women, too, hired them to write home. Such stalls were a common sight until traders moved into Chinatown Complex in 1983. Yip painted this one at the New Bridge Road end of Smith Street, the first mural he painted with his two children.'
    ],
    words: [
      { zh: '代书', py: 'dàishū', en: 'to write for someone' },
      { zh: '挥春', py: 'huīchūn', en: 'New Year calligraphy' },
      { zh: '家书', py: 'jiāshū', en: 'letter home' },
      { zh: '离乡', py: 'líxiāng', en: 'to leave one’s hometown' }
    ],
    look: [
      { zh: '代书先生桌上有哪些工具？', en: 'What tools are on the letter writer’s table?' },
      { zh: '想象你是他的客人，你会请他写什么？', en: 'Imagine you are his customer. What would you ask him to write?' }
    ],
    quiz: {
      qZh: '代书先生主要帮移民做什么？', qEn: 'What did letter writers mainly do for migrants?',
      options: [ { zh: '写信、读信', en: 'Write and read letters' }, { zh: '看病', en: 'Treat illnesses' }, { zh: '剪头发', en: 'Cut hair' } ],
      answer: 0,
      whyZh: '代书先生替不会读写的人写信和读信。', whyEn: 'They wrote and read letters for people who could not.'
    },
    think: { zh: '今天我们一秒钟就能把信息传回家。一封要寄好几个星期的家书，对移民和家人有什么意义？', en: 'Today a message reaches home in a second. What did a letter that took weeks to arrive mean to migrants and their families?' },
    sources: ['yc-list', 'yc-letter', 'cts-letter', 'nlb-samsui'],
    flags: ['mural']
  },
  {
    id: 'm-oldtrades', theme: 'mural', also: ['samsui'],
    zh: 'Mohamed Ali Lane 的四幅壁画', short: '旧行业四幅壁画', en: 'Four murals on Mohamed Ali Lane',
    lat: 1.282686, lng: 103.845801, where: 'Mohamed Ali Lane, on the side wall of 227 South Bridge Road',
    year: '2018',
    storyZh: [
      '桥南路227号的侧墙上，有叶耀宗2018年画的四幅壁画（画家只给了英文题目）：纸面具与玩偶小贩（Paper Mask & Puppet Seller）、嘛嘛店（Mamak Store）、舞狮头师傅（Lion Dance Head Maker）和窗（The Window）。',
      '嘛嘛店画的是他小时候在硕莪巷常去的 Abdul Kadir 杂货店；“窗”这幅画让我们看见 Kadir 一家和做狮头的李家，不同种族、语言和宗教的人家，从前住在同一间店屋里。',
      '舞狮头师傅是根据1980年代安祥山3号一家真实的店画的；纸面具小贩画的是1980年代在街头做买卖的杨万国（Yeo Ban Kok）。人行道上，还坐着戴红头巾的三水妇女。'
    ],
    storyEn: [
      'On the side wall of 227 South Bridge Road are four murals Yip painted in 2018, titled only in English: Paper Mask & Puppet Seller, Mamak Store, Lion Dance Head Maker and The Window.',
      'The mamak store is Abdul Kadir’s shop in Sago Lane, which Yip knew as a boy. The Window shows the Kadir family and the Lee family of lion-head makers: families of different races, languages and religions once lived in the same shophouse.',
      'The lion-dance workshop is based on a real shop at No. 3 Ann Siang Hill in the 1980s, and the mask seller is Yeo Ban Kok, who plied his trade in the 1980s. Samsui women in red headscarves watch from the pavement.'
    ],
    words: [
      { zh: '行业', py: 'hángyè', en: 'trade, line of work' },
      { zh: '零食', py: 'língshí', en: 'snacks' },
      { zh: '舞狮', py: 'wǔshī', en: 'lion dance' },
      { zh: '人行道', py: 'rénxíngdào', en: 'pavement' }
    ],
    look: [
      { zh: '找一找舞狮头师傅工作台上的狮头。', en: 'Find the lion head on the craftsman’s bench.' },
      { zh: '嘛嘛店里有哪些你吃过的零食？', en: 'Which snacks in the mamak store have you eaten?' },
      { zh: '戴红头巾的三水妇女坐在哪里？', en: 'Where are the Samsui women sitting?' },
      { zh: '看“窗”这幅画：哪些细节告诉你，住在里面的是不同种族的人家？', en: 'Look at The Window: which details tell you families of different races lived there?' }
    ],
    quiz: {
      qZh: '画里的舞狮头师傅，是根据哪里的一家真实店铺画的？', qEn: 'The lion-dance head maker is based on a real shop where?',
      options: [ { zh: '安祥山', en: 'Ann Siang Hill' }, { zh: '乌节路', en: 'Orchard Road' }, { zh: '樟宜', en: 'Changi' } ],
      answer: 0,
      whyZh: '那家店在1980年代的安祥山3号。', whyEn: 'The shop was at No. 3 Ann Siang Hill in the 1980s.'
    },
    think: { zh: '画里的旧行业，今天大多消失了。你觉得哪一种值得保存？可以怎样保存？', en: 'Most of these trades have disappeared. Which one is worth keeping alive, and how?' },
    sources: ['yc-list', 'yc-window', 'yc-mamak', 'yc-lion', 'yc-mask', 'cts-oldtrades', 'scmp-murals', 'ms-2021'],
    flags: ['mural']
  },

  // ───────────── 红头巾 ─────────────
  {
    id: 'samsui', theme: 'samsui',
    zh: '红头巾：从三水到牛车水', en: 'Red headscarves: from Sanshui to Chinatown',
    lat: 1.281238, lng: 103.845026, where: '297 South Bridge Road',
    storyZh: [
      '“红头巾”指的是三水妇女。她们大多来自中国广东的三水，1930年代中期大批南来。1933年的法令限制男性移民入境，却没有限制女性。',
      '估计约有2000名三水妇女在新加坡的建筑工地工作：搬运建材、清理废料，1930年代一天的工钱只有五六角钱。她们戴着折成帽子的红头巾：红色醒目，可以减少工地意外；头巾还能遮阳，也能放钱和火柴。',
      '她们住在牛车水店屋楼上的小房间，一个房间至少住四个人。很多人一辈子没有在新加坡结婚，辛苦工作来养家。这栋店屋的墙上，有艺术家 Sean Dunston 画的《休息中的三水妇女》。'
    ],
    storyEn: [
      '“Red headscarves” were the Samsui women, mostly from Sanshui in Guangdong, China. They came in large numbers from the mid-1930s: a 1933 law limited male immigrants but not women.',
      'About 2,000 Samsui women are thought to have worked on Singapore’s building sites, carrying materials and clearing debris for 50–60 cents a day in the 1930s. Their starched red headscarves, folded into hats, were easy to see and helped prevent accidents; they also gave shade and held money and matches.',
      'They lived in small rooms above Chinatown shophouses, at least four to a room. Many never married in Singapore and worked hard to support their families. This shophouse carries Sean Dunston’s mural of a Samsui woman at rest.'
    ],
    words: [
      { zh: '头巾', py: 'tóujīn', en: 'headscarf' },
      { zh: '工地', py: 'gōngdì', en: 'building site' },
      { zh: '醒目', py: 'xǐngmù', en: 'eye-catching' },
      { zh: '工钱', py: 'gōngqián', en: 'wages' },
      { zh: '养家', py: 'yǎngjiā', en: 'to support a family' }
    ],
    look: [
      { zh: '画里的三水妇女在做什么？她的头巾和衣服是什么颜色？', en: 'What is the woman in the mural doing? What colour are her headscarf and clothes?' },
      { zh: '想一想：为什么这幅画在2024年引起讨论？', en: 'Why do you think this mural sparked debate in 2024?' }
    ],
    quiz: {
      qZh: '三水妇女的头巾为什么用红色？（选最有根据的答案）', qEn: 'Why were the headscarves red? (Choose the best-supported answer.)',
      options: [ { zh: '颜色醒目，可以减少工地意外', en: 'They stood out and helped prevent accidents' }, { zh: '法律规定', en: 'The law required it' }, { zh: '为了庆祝新年', en: 'To celebrate the New Year' } ],
      answer: 0,
      whyZh: '国家图书馆的资料这样解释；不过红头巾真正的由来，至今还有不同说法。', whyEn: 'That is the National Library’s explanation, though the true origin of the red headscarf is still debated.'
    },
    think: { zh: '2024年，这幅壁画里三水妇女抽烟的样子引起争论。市建局一度要求修改，后来和卫生部决定保留原画，作为艺术作品。你认为公共壁画应该如实呈现历史，还是应该避免不好的示范？说说理由。', en: 'In 2024 the mural’s smoking Samsui woman sparked debate. URA first asked for a change, then it and MOH decided to keep the mural as an art piece. Should public murals show history as it was, or avoid setting a bad example? Give reasons.' },
    sources: ['nlb-samsui', 'biblioasia-samsui', 'roots-samsui', 'sfcca-samsui', 'ura-2024', 'ann-2024']
  },
  {
    id: 'samsui-sculpture', theme: 'samsui',
    zh: '三水妇女雕塑', en: 'Samsui Women sculpture',
    lat: 1.279891, lng: 103.844995, where: 'URA Centre, 45 Maxwell Road',
    storyZh: [
      '市区重建局大厦外，有一座1999年完成的花岗岩雕塑，雕塑家是 Liu Jilin。三位三水妇女戴着头巾、背着重物，一眼就能认出来。',
      '雕塑放在负责城市规划的市建局门前，提醒人们她们在建设新加坡中所做的贡献。三水妇女在工地上一直做到1980年代，后来被机器取代。到2014年，已知仍住在新加坡的只剩两位。'
    ],
    storyEn: [
      'Outside the URA Centre stands a granite sculpture from 1999 by Liu Jilin: three Samsui women, recognisable by their headscarves and the loads on their backs.',
      'Placing it outside the agency that plans the city honours their part in building Singapore. Samsui women worked on building sites until machines replaced them in the 1980s; by 2014 only two were known to be living in Singapore.'
    ],
    words: [
      { zh: '雕塑', py: 'diāosù', en: 'sculpture' },
      { zh: '花岗岩', py: 'huāgāngyán', en: 'granite' },
      { zh: '贡献', py: 'gòngxiàn', en: 'contribution' },
      { zh: '取代', py: 'qǔdài', en: 'to replace' }
    ],
    look: [
      { zh: '三位妇女背着什么？她们的表情是怎样的？', en: 'What are the three women carrying? What are their expressions?' }
    ],
    quiz: {
      qZh: '这座雕塑为什么放在市区重建局大厦外？', qEn: 'Why does the sculpture stand outside the URA Centre?',
      options: [ { zh: '纪念她们参与建设新加坡', en: 'To honour their part in building Singapore' }, { zh: '那里从前是她们的宿舍', en: 'Their dormitory once stood there' }, { zh: '没有特别的原因', en: 'For no particular reason' } ],
      answer: 0,
      whyZh: '国家艺术理事会指出，雕塑的位置反映了她们建设新加坡的角色。', whyEn: 'The National Arts Council notes that its site reflects their role in building Singapore.'
    },
    think: { zh: '很多大楼背后都有无名的建筑工人。我们应该怎样记住他们？今天在新加坡工地工作的客工呢？', en: 'Behind many buildings are workers whose names we never learn. How should we remember them, and today’s migrant workers on our building sites?' },
    sources: ['roots-sculpture', 'nac-sculpture', 'nlb-samsui']
  }
];

export const REFLECTION = [
  { zh: '今天你最难忘的一站是哪里？为什么？', en: 'Which stop stayed with you most today, and why?' },
  { zh: '早期移民在牛车水遇到了哪些困难？他们怎样互相帮助？请举两个例子。', en: 'What hardships did early migrants face in Chinatown, and how did they help one another? Give two examples.' },
  { zh: '华人庙宇、兴都庙和回教堂就在同一条路上。这对今天的新加坡有什么启发？', en: 'Chinese temples, a Hindu temple and mosques share one road. What can Singapore today learn from this?' },
  { zh: '叶耀宗用壁画保存记忆。你会用什么方式，保存你所住社区的故事？', en: 'Yip Yew Chong keeps memories alive in murals. How would you keep your own neighbourhood’s stories?' }
];

// Real photos on the 3D landmark fronts (textures/<id>.jpg, cut-out mask textures/<id>-a.jpg).
// All from Wikimedia Commons under open licences; each was cropped, cut out along the building and resized.
const BY_SA_4 = ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'];
export const PHOTOS = {
  thianhockkeng: { mask: true, title: '2016 Singapur, Chinatown, Ulica Telok Ayer, Thian Hock Keng (01)', author: 'Marcin Konsek', lic: BY_SA_4,
    page: 'https://commons.wikimedia.org/wiki/File:2016_Singapur,_Chinatown,_Ulica_Telok_Ayer,_Thian_Hock_Keng_(01).jpg' },
  buddhatooth: { mask: true, title: '2016 Singapur, Chinatown, Świątynia i Muzeum Relikwi Zęba Buddy (04)', author: 'Marcin Konsek', lic: BY_SA_4, night: true,
    page: 'https://commons.wikimedia.org/wiki/File:2016_Singapur,_Chinatown,_%C5%9Awi%C4%85tynia_i_Muzeum_Relikwi_Z%C4%99ba_Buddy_(04).jpg' },
  mariamman: { mask: true, title: 'Gopuram of Sri Mariamman Temple, Singapore, 20240122 0842 2942', author: 'Jakub Hałun', lic: ['CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/'],
    page: 'https://commons.wikimedia.org/wiki/File:Gopuram_of_Sri_Mariamman_Temple,_Singapore,_20240122_0842_2942.jpg' },
  jamae: { mask: true, title: 'MasjidJamae-Singapore-20070219', author: 'LilMudPie (Flickr)', lic: ['CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0/'],
    page: 'https://commons.wikimedia.org/wiki/File:MasjidJamae-Singapore-20070219.jpg' },
  fuktakchi: { mask: true, title: 'Fuk Tak Chi Museum', author: 'Terence Ong', lic: ['CC BY 2.5', 'https://creativecommons.org/licenses/by/2.5/'],
    page: 'https://commons.wikimedia.org/wiki/File:Fuk_Tak_Chi_Museum.JPG' },
  yuehhaiching: { mask: false, title: '20221203 Yueh Hai Ching', author: 'Earthkingfather', lic: BY_SA_4,
    page: 'https://commons.wikimedia.org/wiki/File:20221203_Yueh_Hai_Ching.jpg' },
  shophouse: { mask: false, title: 'Shophouses in Temple Street, Chinatown, Singapore', author: 'Nicolas Lannuzel', lic: ['CC BY-SA 2.0', 'https://creativecommons.org/licenses/by-sa/2.0/'],
    page: 'https://commons.wikimedia.org/wiki/File:Shophouses_in_Temple_Street,_Chinatown,_Singapore_(15046353490).jpg' }
};

export const SOURCES = {
  'yc-list': ['Yip Yew Chong: list of murals and locations', 'https://yipyc.com/ycs-bypictures/'],
  'yc-thk': ['Yip Yew Chong: Thian Hock Keng Mural 天福宫壁画', 'https://yipyc.com/blog/2016/11/11/thian-hock-keng-mural-%e5%a4%a9%e7%a6%8f%e5%ae%ab%e5%a3%81%e7%94%bb/'],
  'yc-midautumn': ['Yip Yew Chong: Mid-Autumn Festival 庆中秋', 'https://yipyc.com/blog/2019/04/22/lantern-festival/'],
  'yc-market': ['Yip Yew Chong: Chinatown Market', 'https://yipyc.com/blog/2022/03/03/chinatown-market/'],
  'yc-clog': ['Yip Yew Chong: Clog Maker & Kitchenware Shop 木屐与缸瓦铺', 'https://yipyc.com/blog/2023/06/10/clog-maker-kitchenware-shop-%e6%9c%a8%e5%b1%90%e4%b8%8e%e7%bc%b8%e7%93%a6%e9%93%ba/'],
  'yc-home': ['Yip Yew Chong: My Chinatown Home 我家牛车水', 'https://yipyc.com/blog/2019/04/26/my-chinatown-home-%e6%88%91%e5%ae%b6%e7%89%9b%e8%bd%a6%e6%b0%b4/'],
  'yc-opera': ['Yip Yew Chong: Cantonese Opera 做大戏', 'https://yipyc.com/blog/2019/04/26/cantonese-opera-%e5%81%9a%e5%a4%a7%e6%88%8f/'],
  'yc-letter': ['Yip Yew Chong: Letter Writer 写信佬·妙手挥春', 'https://yipyc.com/blog/2019/04/26/letter-writer-%e5%af%ab%e4%bf%a1%e4%bd%ac-%e5%a6%99%e6%89%8b%e6%8f%ae%e6%98%a5/'],
  'yc-window': ['Yip Yew Chong: The Window', 'https://yipyc.com/blog/2018/11/02/the-window/'],
  'yc-mamak': ['Yip Yew Chong: Mamak Store', 'https://yipyc.com/blog/2018/10/09/mamak-store/'],
  'yc-lion': ['Yip Yew Chong: Lion Dance Head Maker', 'https://yipyc.com/blog/2018/10/09/lion-dance-head-maker/'],
  'yc-mask': ['Yip Yew Chong: Paper Mask & Puppet Seller', 'https://yipyc.com/blog/2019/04/22/paper-mask-puppet-seller/'],
  'roots-kreta': ['NHB Roots: Kreta Ayer Heritage Gallery', 'https://www.roots.gov.sg/en/stories-landing/stories/Kreta-Ayer-Heritage-Gallery'],
  'ura-ktay': ['URA Conservation Portal: Kreta Ayer', 'https://www.ura.gov.sg/conservation/find-a-building/conservation-portal/ktay/'],
  'nlb-pagoda': ['NLB Infopedia: Pagoda Street', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_321_2005-01-11.html'],
  'roots-chc': ['NHB Roots: Chinatown Heritage Centre', 'https://www.roots.gov.sg/places/places-landing/places/museums/chinatown-heritage-centre'],
  'ura-shophouse': ['URA: Understanding the shophouse', 'https://www.ura.gov.sg/conservation/conservation-resources/understanding-the-shophouse/'],
  'roots-shophouse': ['NHB Roots: Singapore shophouses', 'https://www.roots.gov.sg/en/stories-landing/stories/singapore-shophouses/story'],
  'biblioasia-ffw': ['BiblioAsia: Give me shelter (five-foot ways)', 'https://biblioasia.nlb.gov.sg/vol-15/issue-3/oct-dec-2019/give-me-shelter-stry/'],
  'nlb-sago': ['NLB Infopedia: Sago Lane', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_299_2005-01-11.html'],
  'btrt-history': ['Buddha Tooth Relic Temple: History', 'https://buddhatoothrelictemple.org.sg/history-of-btrtm'],
  'stb-btrt': ['Visit Singapore: Buddha Tooth Relic Temple', 'https://www.visitsingapore.com/see-do-singapore/culture-heritage/places-of-worship/buddha-tooth-relic-temple/'],
  'ntu-yyc': ['NTU Alumni: The king of wall paintings', 'https://www.ntu.edu.sg/alumni/alumni-stories-news/detail/the-king-of-wall-paintings'],
  'ura-tkay': ['URA Conservation Portal: Telok Ayer', 'https://www.ura.gov.sg/conservation/find-a-building/conservation-portal/tkay/'],
  'roots-clans': ['URA/NHB: Chinatown Clans and Associations Trail', 'https://www.roots.gov.sg/-/media/Roots/Files/ura-chinatown-clans-and-associations-trail/ura-chinatown-clans-and-associations-trail.pdf'],
  'nlb-fuktakchi': ['NLB Infopedia: Fuk Tak Chi', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_232_2004-12-10.html'],
  'roots-fuktakchi': ['NHB Roots: Fuk Tak Chi', 'https://www.roots.gov.sg/places/places-landing/Places/historic-sites/fuk-tak-chi'],
  'nlb-mariamman': ['NLB Infopedia: Sri Mariamman Temple', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_778_2004-12-23.html'],
  'roots-mariamman': ['NHB Roots: Sri Mariamman Temple', 'https://www.roots.gov.sg/places/places-landing/places/national-monuments/sri-mariamman-temple'],
  'roots-60objects': ['NHB Roots: The Singapore Story through 60 Objects (town plan)', 'https://www.roots.gov.sg/stories-landing/stories/the-singapore-story-through-60-objects/'],
  'roots-jamae': ['NHB Roots: Jamae Mosque', 'https://www.roots.gov.sg/places/places-landing/places/national-monuments/jamae-mosque'],
  'nlb-jamae': ['NLB Infopedia: Jamae Mosque', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_520_2004-12-16.html'],
  'nlb-thk': ['NLB Infopedia: Thian Hock Keng', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_793_2005-01-10.html'],
  'roots-thk': ['NHB Roots: Thian Hock Keng', 'https://www.roots.gov.sg/places/places-landing/places/national-monuments/thian-hock-keng'],
  'muse-thk': ['NHB Muse: Monuments in focus, Thian Hock Keng', 'https://www.roots.gov.sg/muse/articles/monuments-focus-thian-hock-keng'],
  'nlb-2cities': ['NLB Memories of Two Cities: Places of worship', 'https://memoriesoftwocities.nlb.gov.sg/memories-of-two-cities-singapore/places-of-power-and-worship/places-of-worship/'],
  'roots-yhc': ['NHB Roots: Yueh Hai Ching Temple', 'https://www.roots.gov.sg/places/places-landing/places/national-monuments/yueh-hai-ching-temple'],
  'nlb-yhc': ['NLB Infopedia: Yueh Hai Ching Temple', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_327_2005-01-18.html'],
  'cts-thkmural': ['Chinatown.sg: Thian Hock Keng Mural', 'https://chinatown.sg/visit/thian-hock-keng-mural/'],
  'hd-yyc': ['Home & Decor: Yip Yew Chong (part 1)', 'https://www.homeanddecor.com.sg/design/news/yip-yew-chong-singapore-mural-artist-part-1-of-2/'],
  'wochinese-murals': ['The World of Chinese: Migrant murals', 'https://theworldofchinese.com/post/migrant-murals'],
  'lp-thkmural': ['Lonely Planet: Thian Hock Keng Mural', 'https://www.lonelyplanet.com/pois/1573210'],
  'indep-midautumn': ['The Independent SG: Mid-Autumn mural', 'https://theindependent.sg/local-artist-draws-crowds-with-mid-autumn-festival-murals-in-chinatown/'],
  'ms-2021': ['Mothership: Chinatown mural, Dec 2021', 'https://mothership.sg/2021/12/mural-art-chinatown-singapore/'],
  'timeout-market': ['Time Out Singapore: Yip Yew Chong’s Chinatown market mural', 'https://www.timeout.com/singapore/news/yip-yew-chongs-latest-wall-mural-in-chinatown-is-a-nostalgic-ode-to-old-singapore-120321'],
  'mccy-kaya': ['MCCY: What makes local art Singaporean?', 'https://mccy.gov.sg/KAYA/Arts/What-makes-local-art-Singaporean'],
  'cts-home': ['Chinatown.sg: My Chinatown Home', 'https://chinatown.sg/visit/my-chinatown-home-mural/'],
  'scmp-murals': ['South China Morning Post: street art in Singapore’s Chinatown (Jan 2020)', 'https://www.scmp.com/'],
  'biblioasia-yyc': ['BiblioAsia: Yip Yew Chong, I paint my Singapore', 'https://biblioasia.nlb.gov.sg/vol-20/issue-1/apr-jun-2024/yip-yew-chong-i-paint-my-singapore/'],
  'cts-opera': ['Chinatown.sg: Cantonese Opera mural', 'https://chinatown.sg/visit/cantonese-opera-mural/'],
  'cts-letter': ['Chinatown.sg: Letter Writer mural', 'https://chinatown.sg/?p=2472'],
  'cts-oldtrades': ['Chinatown.sg: Old trades mural', 'https://chinatown.sg/visit/old-trades-mural/'],
  'nlb-samsui': ['NLB Infopedia: Samsui women', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_795_2005-01-18.html'],
  'biblioasia-samsui': ['BiblioAsia: Samsui women in media and construction', 'https://biblioasia.nlb.gov.sg/vol-5/issue-3/oct-2009/samsui-women-media-construction/'],
  'roots-samsui': ['NHB Roots: Trading stories, Samsui woman', 'https://www.roots.gov.sg/en/stories-landing/stories/Trading-Stories---Samsui-Woman/story'],
  'sfcca-samsui': ['SFCCA: Builders of Singapore heritage trail', 'https://sfcca.sg/en/2019/10/12/unsung-heroes-series-builders-of-singapore-heritage-trail-samsui-women/'],
  'ura-2024': ['URA media release, 10 July 2024', 'https://www.ura.gov.sg/Corporate/Media-Room/Media-Releases/ps24-35'],
  'ann-2024': ['Asia News Network: Samsui woman mural debate', 'https://asianews.network/debate-on-samsui-woman-mural-heats-up-with-mural-artist-aware-weighing-options/'],
  'roots-sculpture': ['NHB Roots: Public art walking trail, Samsui Women', 'https://www.roots.gov.sg/places/places-landing/Places/landmarks/public-art-walking-trail/samsui-women'],
  'nac-sculpture': ['National Arts Council: Public Art Trust, Samsui Women', 'https://www.nac.gov.sg/singapore-arts-scene/art-forms/visual-arts/public-art-trust/public-art-directory/samsui-women']
};

// Suggested walking order for a learning journey (about 2 km), from Pagoda Street
// (near Chinatown MRT Exit A) to Telok Ayer Street. Numbers on the map follow this order.
export const ROUTE = [
  'pagoda', 'shophouse', 'm-midautumn', 'm-letter', 'm-home', 'm-market', 'm-opera',
  'mariamman', 'm-oldtrades', 'jamae', 'buddhatooth', 'sago', 'samsui', 'samsui-sculpture',
  'm-thk', 'thianhockkeng', 'telokayer', 'fuktakchi', 'yuehhaiching'
];
