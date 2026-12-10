/* MamboLab language switcher
 * The site source (HTML + data/*.js) stays in Chinese so the admin backend
 * keeps working. English is the default: this script translates rendered DOM
 * text at runtime. Switching language stores the choice and reloads, so the
 * Chinese version is always the original, untranslated content.
 */
(function () {
  var KEY = 'ml-lang';
  var lang;
  try { lang = localStorage.getItem(KEY) || 'en'; } catch (e) { lang = 'en'; }
  if (lang !== 'en' && lang !== 'zh') lang = 'en';
  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'zh-CN');

  var EXACT = {
  "论文录用": "Paper Accepted",
  "特色活动": "Special Day",
  "学术会议": "Conference",
  "站点动态": "Site Update",
  "查看": "View",
  "查看详情": "View details",
  "管理": "Admin",
  "切换深浅色": "Toggle dark / light mode",
  "展开 Conference 活动列表": "Expand the conference event list",
  "Conference · 系列活动": "Conference · Event Series",
  "国际计算智能团队圣诞会议 · 自 2023 年起每年 12.24": "International Christmas Conference for Computational Intelligence Group · Every Dec 24 since 2023",
  "更多活动筹备中": "More events in preparation",
  "邮箱": "Email",
  "主页": "Homepage",
  "论文": "Paper",
  "代码": "Code",
  "返回站点": "Back to site",
  "关于我们": "About Us",
  "关于课题组 →": "About the group →",
  "了解更多 →": "Learn more →",
  "全部论文 →": "All publications →",
  "查看研究成果": "View our research",
  "课题组成员": "Group members",
  "加入我们": "Join Us",
  "联系方式": "Contact",
  "负责人": "Group Lead",
  "研究方向": "Research Directions",
  "我们怎么做事": "How We Work",
  "名字的由来 · Where the name comes from": "Where the name comes from",
  "MamboLab 人工智能研究组 —— 演化优化、自动机器学习与智慧教育": "MamboLab · An AI research group working on evolutionary optimization, automated machine learning, and intelligent education",
  "演化优化 · 自动机器学习 · 智慧教育": "Evolutionary Optimization · Automated Machine Learning · Intelligent Education",
  "最新动态": "Latest News",
  "代表性成果": "Selected Publications",
  "有意向请把简历与研究兴趣发到": "Interested? Please send your CV and research interests to",
  "MamboLab 课题组主页上线，欢迎关注我们的研究与动态。": "The MamboLab group website is now live — follow our research and news.",
  "本学期第二次 Special Day「甜品日」举办，主题詹记，10:00–12:00 于材料科学大楼A。": "Our second Special Day of the semester, Dessert Day (Zhan Ji), was held 10:00–12:00 at the Materials Science Building A.",
  "第四届国际计算智能团队圣诞会议（ICIG 2026）定档 2026 年 12 月 24 日，场地申报与组委会增选同步开放。": "The 4th International Christmas Conference for Computational Intelligence Group (ICIG 2026) is set for December 24, 2026; venue applications and organizing-committee nominations are now open.",
  "下一次 Special Day「肉食日」定档 12 月 30 日（周三）10:00–12:00，材料科学大楼A，主题：卤味 + 炸货 + 饮料。": "The next Special Day, Meat Day, is scheduled for Wednesday, December 30, 10:00–12:00 at the Materials Science Building A. Theme: braised dishes, fried food and drinks.",
  "课题组论文 \"Evolutionary Multitasking-based Neural Architecture Search for Generalized Cognitive Diagnosis in Intelligent Education\" 被 IEEE Transactions on Artificial Intelligence（TAI）接收。": "Our paper \"Evolutionary Multitasking-based Neural Architecture Search for Generalized Cognitive Diagnosis in Intelligent Education\" has been accepted by IEEE Transactions on Artificial Intelligence (TAI).",
  "课题组论文 \"Improving Knowledge Tracing Robustness: A Noise-Agnostic Hierarchical Fusion Modeling Approach\" 被 IEEE Transactions on Computational Social Systems（TCSS）接收。": "Our paper \"Improving Knowledge Tracing Robustness: A Noise-Agnostic Hierarchical Fusion Modeling Approach\" has been accepted by IEEE Transactions on Computational Social Systems (TCSS).",
  "Shangshang Yang（杨尚尚）": "Shangshang Yang",
  "关于 MamboLab 人工智能研究组：演化优化、自动机器学习、大模型驱动的算法发现与智慧教育": "About MamboLab: evolutionary optimization, automated machine learning, LLM-driven algorithm discovery and intelligent education",
  "名字即研究主线：用机器学习增强元启发式与演化优化，让「优化」本身成为可学习的对象；研究覆盖演化计算、神经架构搜索与可信智能教育，成果开源在 GitHub。此处的英文全称与研究方向说明，与杨尚尚老师个人主页的 Mambo Research Group 条目一致。": "The name is our research agenda: using machine learning to augment metaheuristics and evolutionary optimization, and making \"optimization\" itself a learnable object. Our work spans evolutionary computation, neural architecture search, and trustworthy intelligent education, with results open-sourced on GitHub. This expansion and the description of our research directions follow the Mambo Research Group entry on Shangshang Yang's personal homepage.",
  "MamboLab 研究智能如何被自动设计。我们以演化优化为主线，把自动机器学习、教育数据挖掘、大模型与智能体的技术接进搜索与优化的闭环 —— 从网络结构与算法配置的自动搜索，到在语义空间里直接生成更好的优化算子。": "MamboLab studies how intelligence can itself be designed automatically. We take evolutionary optimization as our main line, bringing automated machine learning, educational data mining, large language models, and agent techniques into a closed loop of search and optimization — from automatically searching network architectures and algorithm configurations to directly generating better optimization operators in semantic space.",
  "我们的主线只有一条：优化 —— 让算法自己变得更好。围绕它展开六条线，分别负责「搜索什么」「用什么搜」「在什么任务上验证」「从什么表示出发」。": "We have a single main line: optimization — making algorithms improve themselves. Around it are six lines, answering \"what to search\", \"how to search\", \"where to validate\", and \"which representation to start from\".",
  "六条线不是并列的：02 和 03 提供搜索的方法，04 和 05 提供真实而高价值的任务，01 和 06 提供优化的引擎与起点。同一个想法常常同时落在两三条线上——这也是我们喜欢在一起做事的原因。": "The six lines are not parallel: 02 and 03 provide the search methods, 04 and 05 provide real, high-value tasks, and 01 and 06 provide the optimization engine and starting point. A single idea often lands on two or three lines at once — which is exactly why we like working together.",
  "演化优化与学习型优化器": "Evolutionary Optimization and Learned Optimizers",
  "把演化算法本身当作可学习的对象：用强化学习为变异、交叉与参数配置学策略，用梯度引导加速深度网络的演化训练，用代理模型把大规模搜索的评估成本压下来。": "We treat evolutionary algorithms themselves as learnable objects: learning policies for mutation, crossover, and parameter configuration with reinforcement learning, accelerating the evolutionary training of deep networks with gradient guidance, and using surrogate models to cut the evaluation cost of large-scale search.",
  "自动机器学习与架构搜索": "Automated Machine Learning and Architecture Search",
  "在给定的搜索空间里自动找结构，而不是靠人一次次试。我们做过多目标进化 NAS、多保真加速评估、鲁棒与量化网络的搜索，也把搜索推进到 Transformer 与图结构模型上。": "We find structures automatically within a given search space rather than by repeated manual trial and error. Our work includes multi-objective evolutionary NAS, multi-fidelity accelerated evaluation, and robust and quantized network search, and we have extended search to Transformers and graph-structured models.",
  "大模型与智能体驱动的优化": "LLM- and Agent-Driven Optimization",
  "把大模型当作搜索算子：让它读懂父代的结构、生成有针对性的候选，把随机的变异换成有语义的构造；再配合智能体的推理—反思—修正循环，在程序与算法的语义空间里做搜索。": "We treat large models as search operators: let them read parent structures, generate targeted candidates, and replace random mutation with semantic construction; combined with an agent's reasoning–reflection–revision loop, search takes place directly in the semantic space of programs and algorithms.",
  "认知诊断与知识追踪": "Cognitive Diagnosis and Knowledge Tracing",
  "从作答记录反推学生掌握了什么。我们在公平性、鲁棒性、可解释性与去偏上做过一系列工作，也把知识追踪里的上下文建模交给搜索算法自动决定。": "We infer what students have mastered from their response logs. Our work covers fairness, robustness, interpretability, and debiasing, and we let search algorithms decide how context is modeled in knowledge tracing.",
  "习题推荐与自适应测试": "Exercise Recommendation and Adaptive Testing",
  "在正确的时间给正确的题。从基于认知诊断的多目标组卷、不确定性下降的检索式选题，到序列优化驱动的学习路径推荐，我们把推荐做成一个可优化的决策过程。": "The right problem at the right time. From multi-objective test-sheet composition based on cognitive diagnosis and uncertainty-reduction retrieval-based item selection to learning-path recommendation driven by sequential optimization, we treat recommendation as an optimizable decision process.",
  "表征学习与知识迁移": "Representation Learning and Knowledge Transfer",
  "好的优化往往始于好的表示。我们用对比学习与解耦图表示分离出可迁移的因子，用知识蒸馏把大模型的能力压到可部署的规模，也把这类方法用到医疗等特征稀缺的数据上。": "Good optimization starts with good representations. We use contrastive learning and disentangled graph representations to isolate transferable factors, distill large-model capabilities into deployable sizes, and apply these methods to data-scarce domains such as healthcare.",
  "课题组常年招收硕士研究生、博士研究生与科研实习生，方向涵盖演化优化、自动机器学习、大模型驱动的算法发现与智慧教育。我们更看重好奇心与动手能力，而不是已有的成果清单。": "The group recruits Master's students, PhD students, and research interns year-round in evolutionary optimization, automated machine learning, LLM-driven algorithm discovery, and intelligent education. We value curiosity and hands-on ability more than an existing list of publications.",
  "课题组规模不大，强调每个人的研究品味和动手能力。我们更在意一个想法是否被真正做透，\n      而不是论文数量。组会以问题和进展为主，鼓励质疑，也鼓励把代码开源出去。": "We are a small group that emphasizes each member's research taste and hands-on ability. We care more about whether an idea has been thoroughly worked through than about the number of papers. Group meetings focus on problems and progress, encourage questioning, and encourage open-sourcing code.",
  "来信请附简历，并说明你感兴趣的问题。我们更看重你做过什么、想过什么，而不是绩点排名。": "Please include your CV and tell us which problems interest you. We care more about what you have built and thought through than about GPA rankings.",
  "多目标优化": "Multi-Objective Optimization",
  "多目标组卷": "Multi-Objective Test Composition",
  "多目标进化": "Multi-Objective Evolution",
  "多保真评估": "Multi-Fidelity Evaluation",
  "强化学习": "Reinforcement Learning",
  "演化算法自动配置": "Automated Configuration of Evolutionary Algorithms",
  "代理模型": "Surrogate Models",
  "生成式算子": "Generative Operators",
  "语义空间搜索": "Semantic-Space Search",
  "神经架构搜索": "Neural Architecture Search",
  "算法发现": "Algorithm Discovery",
  "知识追踪": "Knowledge Tracing",
  "鲁棒性": "Robustness",
  "可解释": "Interpretability",
  "公平性": "Fairness",
  "检索式推荐": "Retrieval-Based Recommendation",
  "学习路径": "Learning Paths",
  "自适应测试": "Adaptive Testing",
  "知识蒸馏": "Knowledge Distillation",
  "对比学习": "Contrastive Learning",
  "解耦表示": "Disentangled Representations",
  "跨域迁移": "Cross-Domain Transfer",
  "鲁棒与量化": "Robustness and Quantization",
  "Agent 框架": "Agent Frameworks",
  "取自": "stands for",
  "MamboLab 发表论文列表": "MamboLab Publications",
  "课题组代表性成果 · 标注": "Selected group publications ·",
  "为组内作者": "is highlighted as a group author",
  "全部": "All",
  "期刊": "Journal",
  "会议": "Conference",
  "MamboLab 课题组成员": "MamboLab Group Members",
  "博士": "PhD Student",
  "硕士": "Master's Student",
  "博士研究生": "PhD Student",
  "硕士研究生": "Master's Student",
  "科研实习生": "Research Intern",
  "已毕业成员": "Alumni",
  "联系邮箱：": "Email: ",
  "演化计算 · 神经架构搜索 · 智能优化": "Evolutionary Computation · Neural Architecture Search · Intelligent Optimization",
  "图学习 · 认知诊断": "Graph Learning · Cognitive Diagnosis",
  "图学习 · 认知诊断 · 联邦学习": "Graph Learning · Cognitive Diagnosis · Federated Learning",
  "神经结构搜索": "Neural Architecture Search",
  "神经结构搜索 · 认知诊断": "Neural Architecture Search · Cognitive Diagnosis",
  "神经结构搜索 · 鲁棒学习": "Neural Architecture Search · Robust Learning",
  "联邦学习 · 认知诊断": "Federated Learning · Cognitive Diagnosis",
  "学习路径推荐": "Learning Path Recommendation",
  "优化算法配置": "Optimization Algorithm Configuration",
  "算法自动配置": "Automated Algorithm Configuration",
  "算法自动设计": "Automated Algorithm Design",
  "认知教育 · 学习推荐": "Cognitive Education · Learning Recommendation",
  "认知教育 · 鲁邦学习 ·  自动机器学习": "Cognitive Education · Robust Learning · Automated Machine Learning",
  "认知驱动的学习优化": "Cognition-Driven Learning Optimization",
  "进化智能优化 · 智能体辅助优化 · LLM": "Evolutionary Intelligent Optimization · Agent-Assisted Optimization · LLMs",
  "问题表征学习 · 算法自动配置": "Problem Representation Learning · Automated Algorithm Configuration",
  "鲁棒学习· 认知诊断": "Robust Learning · Cognitive Diagnosis",
  "MamboLab 每学期六次 Special Day：奶茶日、甜品日、咖啡日、肉食日、坚果日、零食日": "MamboLab holds six Special Days each semester: Milk Tea Day, Dessert Day, Coffee Day, Meat Day, Nut Day, and Snack Day",
  "组里固定的六次「一起吃点什么」——不排议程、不讲论文，只是坐在一起喝杯东西、聊点别的。": "Six regular \"let's eat something together\" gatherings each semester — no agenda, no paper presentations, just sitting down with a drink and talking about something else.",
  "六种 Special Day": "Six Types of Special Days",
  "每个学期办六次，六种类型各一次。先后顺序每学期重新排，不固定；每一次的具体主题也不一样——奶茶日会换品牌，肉食日会换菜单。": "We hold six per semester, one of each type. The order is reshuffled every semester rather than fixed, and the theme changes each time — Milk Tea Day features a different brand, Meat Day a different menu.",
  "全组一起点奶茶。每次换一个牌子，从卡旺卡、霸王茶姬到本地小店，甜度冰量提前在群里接龙。": "The whole group orders milk tea together. Each time we pick a different brand — from Chagee and HeyTea to local shops — and collect everyone's sugar and ice preferences in the group chat beforehand.",
  "蛋糕、蛋挞、布丁、泡芙，甜的按轮来。通常挑在有人过生日或者投完稿的那一周，顺便当庆功。": "Cake, tarts, pudding, cream puffs — the sweet course comes in rounds. We usually pick a week when someone has a birthday or a paper submission has just gone out, so it doubles as a celebration.",
  "手冲、意式、冷萃轮着来，配可颂或贝果。会顺手讲两句豆子产地和处理法，当作最轻的一次组内分享。": "Pour-over, espresso, and cold brew take turns, paired with croissants or bagels. We also say a few words about the beans' origin and processing — the lightest of our group sharing sessions.",
  "把桌子摆满。炸鸡、烤串、卤味、鸡米花，菜单每次都不一样，主食和酱料由当期主理人定。": "We fill the table. Fried chicken, skewers, braised dishes, popcorn chicken — the menu changes every time, with the staple and sauces chosen by that session's host.",
  "最安静的一次。每日坚果、腰果、开心果、果干摊一桌，边剥边聊，通常安排在学期中段缓一缓。": "The quietest one. Mixed nuts, cashews, pistachios, and dried fruit spread across the table; we chat while shelling. Usually scheduled mid-semester as a breather.",
  "薯片、软糖、威化、辣条，基本就是把小时候的零食柜搬来。学期最后一次，顺便收个尾。": "Chips, gummies, wafers, spicy strips — essentially the snack cupboard of our childhood. It is the last one of the semester and doubles as a send-off.",
  "常见配置：奶茶 + 果茶 + 一小份饼干": "Typical spread: milk tea + fruit tea + a small plate of biscuits",
  "常见配置：纸杯蛋糕 + 蛋挞 + 布丁": "Typical spread: cupcakes + egg tarts + pudding",
  "常见配置：拿铁 / 美式 + 可颂 + 黑巧": "Typical spread: latte / americano + croissant + dark chocolate",
  "常见配置：鸡翅 + 卤味 + 鸡米花": "Typical spread: chicken wings + braised dishes + popcorn chicken",
  "常见配置：每日坚果 + 腰果 + 开心果 + 果干": "Typical spread: mixed nuts + cashews + pistachios + dried fruit",
  "常见配置：薯片 + 软糖 + 威化 + 辣条": "Typical spread: chips + gummies + wafers + spicy strips",
  "主题 · 卡旺卡": "Theme · Chagee",
  "主题 · 詹记+喜茶": "Theme · Zhan Ji + HeyTea",
  "主题 · 卤味 + 炸货 + 饮料": "Theme · Braised dishes + fried food + drinks",
  "准备 · 卤味拼盘 + 炸货 + 饮料": "Prep · Braised platter + fried food + drinks",
  "桃酥 + 蛋糕 + 蛋黄酥": "Walnut cookies + cake + egg-yolk pastries",
  "干燥，啥也没有": "Plain and dry, nothing else",
  "材料科学大楼A": "Materials Science Building A",
  "2026 学年": "Academic Year 2026",
  "2026 下学期": "Fall 2026 Semester",
  "2026 · 下学期": "2026 · Fall Semester",
  "学年": "Academic Year",
  "学期": "Semester",
  "已举办": "Held",
  "正在进行 · 12:00 结束": "In progress · ends at 12:00",
  "肉食日 图片 1": "Meat Day photo 1",
  "国际计算智能团队圣诞会议": "International Christmas Conference for Computational Intelligence Group",
  "ICIG 2026（The 4th International Christmas Conference for Computational Intelligence Group）官方页面。第四届起由「BIMK 博士吃喝群平安夜晚会」正式更名为「国际计算智能团队圣诞会议」；含组委会、增选及 2023–2025 历届回顾。": "Official page of ICIG 2026 (The 4th International Christmas Conference for Computational Intelligence Group). From its fourth edition, the \"BIMK PhD Food & Drink Group Christmas Eve Party\" was officially renamed the \"International Christmas Conference for Computational Intelligence Group\"; includes the organizing committee, open nominations, and a retrospective of the 2023–2025 editions.",
  "自 2026 年第四届起，活动正式更名为「国际计算智能团队圣诞会议」（The 4th International Christmas Conference for Computational Intelligence Group, ICIG 2026），以与课题组在计算智能与智能教育方向的研究定位相称。名称变了，规矩没变：不讲论文、不排议程，只负责把一整年没坐在一起吃过的饭补上。": "Starting with the fourth edition in 2026, the event was officially renamed the \"International Christmas Conference for Computational Intelligence Group\" (ICIG 2026), to match the group's research positioning in computational intelligence and intelligent education. The name changed; the rules did not: no paper presentations, no agenda, just making up for all the meals we did not share over the past year.",
  "一场每年平安夜举办的课题组聚餐：不讲论文、不排议程，只负责把一整年没坐在一起吃过的饭补上。自 2023 年首届起，已连续举办三届，2026 年为第四届。": "An annual group dinner on Christmas Eve: no papers, no agenda, just making up for all the meals we did not share over the year. Held every year since the first edition in 2023, with 2026 as the fourth.",
  "2023 年 12 月 24 日，课题组在港澳花园办了第一顿平安夜饭，没有议程、没有 PPT，只有一桌菜和 11 个人。此后 2024、2025 两届沿用「BIMK 博士吃喝群平安夜晚会」之名，分别在港澳花园与龙湖翠湖一号举办，人数从 8 人到 16 人，一次也没断过。": "On December 24, 2023, the group held its first Christmas Eve dinner at Gangao Garden — no agenda, no slides, just one table of food and 11 people. The 2024 and 2025 editions kept the name \"BIMK PhD Food & Drink Group Christmas Eve Party\" and were held at Gangao Garden and Longhu Cuihu No. 1 respectively, growing from 8 to 16 people without a single break.",
  "第四届平安夜晚会定于 2026 年 12 月 24 日（周四） 19:00 开席，由杨尚尚、胡梦岚、张亚杰组织承办，继续选址龙湖翠湖一号。这里毗邻翡翠湖，115 ㎡ 三室两厅，也是第三届的举办地。本届首次增设颁奖仪式与钻石赞助商席位，并同步进行组委会增选。": "The fourth Christmas Eve dinner is set for 19:00 on Thursday, December 24, 2026, organized by Shangshang Yang, Menglan Hu, and Yajie Zhang, and once again held at Longhu Cuihu No. 1. Adjacent to Emerald Lake, this 115 m² three-bedroom apartment was also the venue of the third edition. This year introduces an awards ceremony and diamond sponsor seats for the first time, alongside open nominations to the organizing committee.",
  "现开放组委会增选，组内成员均可报名。入选者参与下一年度晚会的场地、菜单与流程筹备，并在晚会现场走完以下流程。": "Nominations to the organizing committee are now open to all group members. Selected members will help prepare next year's venue, menu, and program, and complete the following process at the dinner.",
  "个人申请 → 一名委员提名推荐 → 现场报名投票": "Individual application → nomination by a committee member → on-site registration and vote",
  "个人申请": "Individual application",
  "一名组委会委员提名推荐": "Nomination by an organizing-committee member",
  "晚会现场报名投票": "On-site registration and vote",
  "申请人介绍 + 现场投票": "Applicant presentation + on-site vote",
  "交接与下一届筹备": "Handover and preparation for next year",
  "下届展望": "Looking Ahead",
  "关于本届": "About This Edition",
  "本届目标": "Goals for This Edition",
  "参会规模不低于上一届（16 人）": "Attendance no lower than last edition (16 people)",
  "引入新式菜肴，菜单不再重复往届": "Introduce new dishes; the menu will not repeat previous editions",
  "增加更多环节（历史回顾、统计发布、现场增选之外）": "Add more segments beyond the retrospective, statistics release, and on-site nominations",
  "其他目标：由组委会在筹备会上补充": "Other goals: to be added by the organizing committee at the planning meeting",
  "本届首次开放赞助，感谢 4 位钻石赞助商与金牌、银牌赞助商的支持。": "Sponsorship is open for the first time this year — our thanks to four diamond sponsors and our gold and silver sponsors.",
  "本届新增环节，奖项设置待定": "New segment this year; award categories to be confirmed",
  "本届场地介绍、食谱统计": "Venue introduction and menu statistics for this edition",
  "平安夜": "Christmas Eve",
  "平安夜当晚，北京时间": "Christmas Eve evening, Beijing time",
  "（北京时间 UTC+8）": " (Beijing time, UTC+8)",
  "2026 年 12 月 24 日（周四） 19:00 开席": "Dinner starts 19:00, Thursday, December 24, 2026",
  "2026.12.24 19:00 · 龙湖翠湖一号": "2026.12.24 19:00 · Longhu Cuihu No. 1",
  "2026.12.24（周四） 19:00": "2026.12.24 (Thu) 19:00",
  "ICIG 2026 · 2026.12.24（周四） 19:00 · 龙湖翠湖一号 · 待统计": "ICIG 2026 · 2026.12.24 (Thu) 19:00 · Longhu Cuihu No. 1 · TBD",
  "2023.12.24 · 港澳花园": "2023.12.24 · Gangao Garden",
  "2023.12.24 · 港澳花园 · 11 人": "2023.12.24 · Gangao Garden · 11 people",
  "2024.12.24 · 港澳花园": "2024.12.24 · Gangao Garden",
  "2024.12.24 · 港澳花园 · 8 人": "2024.12.24 · Gangao Garden · 8 people",
  "2025.12.24 · 龙湖翠湖一号": "2025.12.24 · Longhu Cuihu No. 1",
  "2025.12.24 · 龙湖翠湖一号 · 16 人": "2025.12.24 · Longhu Cuihu No. 1 · 16 people",
  "2023 年 12 月 24 日": "December 24, 2023",
  "BIMK · 博士吃喝群 · 第四届": "BIMK · PhD Food & Drink Group · 4th Edition",
  "11 人": "11 people",
  "16 人": "16 people",
  "8 人": "8 people",
  "115 ㎡ 户型图（第三届场地资料）": "115 m² floor plan (venue of the third edition)",
  "翡翠湖畔 · 115 ㎡ 三室两厅 · 与第三届同一场地": "By Emerald Lake · 115 m², three bedrooms and a living room · same venue as the third edition",
  "翡翠湖畔 · 115 ㎡ 三室两厅，与第三届同一场地": "By Emerald Lake · 115 m², three bedrooms and a living room, the same venue as the third edition",
  "龙湖翠湖一号 · 园区鸟瞰（与第三届同一场地）": "Longhu Cuihu No. 1 · aerial view of the complex (same venue as the third edition)",
  "龙湖翠湖一号": "Longhu Cuihu No. 1",
  "合肥": "Hefei",
  "安徽大学计算机科学与技术学院": "School of Computer Science and Technology, Anhui University",
  "安徽大学计算机科学与技术学院 博士后": "Postdoctoral Researcher, School of Computer Science and Technology, Anhui University",
  "安徽大学计算机科学与技术学院 教授": "Professor, School of Computer Science and Technology, Anhui University",
  "安徽大学计算机科学与技术学院 教授 · IEEE Member": "Professor, School of Computer Science and Technology, Anhui University · IEEE Member",
  "安徽大学计算机科学与技术学院 教授 · 国家级青年人才": "Professor, School of Computer Science and Technology, Anhui University · National Young Talent",
  "教授、博士生导师": "Professor and Doctoral Supervisor",
  "国家优青（B）人才": "National Excellent Young Scientists Fund (Category B)",
  "国家海外青年人才": "National Overseas Young Talent",
  "国家级青年人才": "National Young Talent",
  "合肥市 C 类人才": "Hefei Class C Talent",
  "合肥市 D 类人才（以上都不是）": "Hefei Class D Talent (none of the above)",
  "合肥市 E 类人才（候补）": "Hefei Class E Talent (alternate)",
  "合肥市重点企业法人代表": "Legal representative of a key Hefei enterprise",
  "生物智能与知识发现研究所（BIMK）· 博士吃喝群组委会": "Institute of Biological Intelligence and Knowledge Discovery (BIMK) · PhD Food & Drink Group Organizing Committee",
  "第四届晚会组织与场地承办": "Organization and venue of the fourth dinner",
  "正式开席": "Dinner is served",
  "第四届已经开席 —— 平安夜快乐！": "The fourth edition has begun — Merry Christmas Eve!",
  "即将举办": "Upcoming",
  "第四届 · 即将举办": "4th Edition · Upcoming",
  "第四届 · 龙湖翠湖一号 · 待统计": "4th Edition · Longhu Cuihu No. 1 · TBD",
  "第四届": "4th Edition",
  "第三届": "3rd Edition",
  "第二届": "2nd Edition",
  "首届": "1st Edition",
  "届次": "Edition",
  "选择届次": "Select edition",
  "历届回顾": "Past Editions",
  "历届晚会": "Past Dinners",
  "晚会历史": "History",
  "历史沿革": "History and Evolution",
  "晚会场地": "Venue",
  "场地与菜单": "Venue and Menu",
  "场地信息": "Venue Information",
  "晚会现场": "On-site Photos",
  "晚会议程": "Program",
  "概览": "Overview",
  "浏览": "Views",
  "分": "min",
  "时": "hr",
  "天": "days",
  "秒": " sec",
  "距 第四届开席": "Until the 4th Edition dinner",
  "距开席还有 13 天 21 小时 12 分": "13 days 21 hr 12 min until dinner",
  "目标：不低于上届 16 人": "Goal: at least 16 people, matching last edition",
  "参会": "Attendance",
  "参会统计": "Attendance Statistics",
  "人数、年龄、行业分布": "Headcount, age, and industry distribution",
  "到场、就座": "Arrival and seating",
  "签到入场": "Check-in and seating",
  "颁奖仪式": "Awards Ceremony",
  "组委会": "Organizing Committee",
  "组委会与增选": "Organizing Committee and Nominations",
  "组委会增选": "Committee Nominations",
  "组委会成员": "Committee Members",
  "组委会甄选": "Committee Selection",
  "组织主席": "Local Organizing Chairs",
  "荣誉主席": "Honorary General Chairs",
  "财务主席": "Finance Chair",
  "组织承办": "Organization and Hosting",
  "主办单位": "Host",
  "赞助商": "Sponsors",
  "钻石赞助商": "Diamond Sponsors",
  "金牌赞助商": "Gold Sponsors",
  "银牌赞助商": "Silver Sponsors",
  "查看 →": "View →",
  "待统计": "TBD",
  "2026 级博士生": "2026-cohort PhD student",
  "杨尚尚": "Shangshang Yang",
  "胡梦岚": "Menglan Hu",
  "张亚杰": "Yajie Zhang",
  "杨尚尚、胡梦岚、张亚杰": "Shangshang Yang, Menglan Hu, Yajie Zhang",
  "司朗春": "Langchun Si",
  "张盼盼": "Panpan Zhang",
  "彭媛媛": "Yuanyuan Peng",
  "李真真": "Zhenzhen Li",
  "李静": "Jing Li",
  "江浩": "Hao Jiang",
  "田野": "Ye Tian",
  "盛子默": "Zimo Sheng",
  "著名企业家、智能座舱开发者": "Renowned entrepreneur and intelligent-cockpit developer",
  "著名教育家、美食家、摄影家": "Renowned educator, gastronome, and photographer",
  "知名美妆博主 · 资深买手": "Well-known beauty blogger · senior buyer",
  "旅游达人、维权达人": "Travel enthusiast and consumer-rights advocate",
  "健身达人、哭闹达人": "Fitness enthusiast and professional fuss-maker",
  "内容管理": "Content Management",
  "内容": "Content",
  "分组": "Group",
  "成员": "Members",
  "动态": "News",
  "中文名": "Chinese Name",
  "英文名": "English Name",
  "身份": "Role",
  "年级": "Year",
  "头像": "Avatar",
  "换照片": "Change photo",
  "加照片": "Add photo",
  "移除这张": "Remove this photo",
  "还没有照片": "No photos yet",
  "日期": "Date",
  "时间": "Time",
  "时间建议写成区间": "We recommend entering a time range",
  "地点": "Location",
  "主题（品牌 / 菜单）": "Theme (brand / menu)",
  "小食搭配": "Snack Pairings",
  "链接（可选）": "Link (optional)",
  "保存 Special Day": "Save Special Day",
  "保存动态": "Save News",
  "保存成员": "Save Members",
  "添加成员": "Add member",
  "添加一条": "Add an entry",
  "添加一次": "Add an event",
  "+ 添加成员": "+ Add member",
  "+ 添加一条": "+ Add an entry",
  "+ 添加一次": "+ Add an event",
  "+ 新学年": "+ New academic year",
  "+ 新学期": "+ New semester",
  "新学年": "New academic year",
  "新学期": "New semester",
  "上学期": "Spring semester",
  "下学期": "Fall semester",
  "2026 年": "Year 2026",
  "12 月 30 日 10:00–12:00": "December 30, 10:00–12:00",
  "咖啡日": "Coffee Day",
  "奶茶日": "Milk Tea Day",
  "甜品日": "Dessert Day",
  "肉食日": "Meat Day",
  "坚果日": "Nut Day",
  "零食日": "Snack Day",
  "肉食日 · 卤味 + 炸货 + 饮料": "Meat Day · Braised dishes + fried food + drinks",
  "已举办 2 次": "Held 2 times",
  "已举办 —— 官网列在「已举办」里，可以传照片了": "Held — listed under \"Held\" on the site; you can now upload photos",
  "即将举办 —— 就是官网「The Next Special Day」上的那一张，已开始倒计时（还有 20 天）": "Upcoming — this is the card shown as \"The Next Special Day\" on the site, with the countdown running (20 days left)",
  "日期未定 —— 官网不展示这一条": "Date TBD — this entry is not shown on the site",
  "日期未定 3 次（不展示）": "3 events with no date (not shown)",
  "未来 1 次": "1 upcoming event",
  "官网 The Next Special Day 现在显示的是": "The site's \"The Next Special Day\" currently shows",
  "→ 官网 The Next": "→ to the site's \"The Next\"",
  "还有 20 天 · 材料科学大楼A ｜ 来自 2026 下学期": "20 days left · Materials Science Building A | from Fall 2026",
  "验证": "Verify",
  "清除": "Clear",
  "删除": "Delete",
  "删": "Del",
  "GitHub Token（github_pat_ 开头，只需填一次）": "GitHub Token (starts with github_pat_; enter it only once)",
  "未验证。Token 只保存在你自己的浏览器里，不会上传到任何第三方。": "Not verified. The token is stored only in your own browser and is never uploaded to any third party.",
  "改完点保存，直接提交到 GitHub。构建约 30–60 秒，生效后这里会提示「✅ 已生效」，再刷新网站就能看到": "After editing, click Save to commit directly to GitHub. The build takes about 30–60 seconds; once live you will see a \"✅ Live\" notice here — then refresh the website.",
  "首页\"最新动态\"列表，按日期倒序显示。": "The \"Latest News\" list on the homepage, sorted by date (newest first).",
  "先选学年和学期，下面就是这个学期的全部条目（六种类型每学期各一次，默认已经列好了）。要办哪一次，直接在那一行填": "First choose the academic year and semester; below are all entries for that semester (one of each of the six types, pre-listed). To schedule one, simply fill in that row",
  "，再点底部「保存 Special Day」。": ", then click \"Save Special Day\" at the bottom.",
  "：这样 12:00 一到，官网会自动把这次从「The Next」挪进「已举办」（就算访客一直开着页面也会自己变）。只写一个时间的话，按当天结束（23:59）才算办完。": ": this way, once 12:00 arrives the site automatically moves this event from \"The Next\" to \"Held\" (even if a visitor keeps the page open). If you enter only one time, the event counts as finished at the end of that day (23:59).",
  "——未来的日期 → 官网「The Next Special Day」大卡里按秒倒计时；过去的日期 → 「已举办」；没填日期 → 官网不展示。多个未来活动时，取最早的那个当大卡，其余排在它下面的小列表里。": "— A future date appears as the big countdown card in \"The Next Special Day\" on the site; a past date goes to \"Held\"; an empty date is not shown. If several future events exist, the earliest becomes the big card and the rest appear in the small list below it.",
  "它出现在官网哪里，是由日期自动决定的": "Where it appears on the site is determined automatically by its date",
  "日期 / 时间 / 地点 / 主题": "Date / Time / Location / Theme",
  "每行一位成员。group 决定他出现在哪一组（pi / phd / master / intern / alumni）。点「换照片」上传头像，建议用正方形人像，会自动裁成头像大小。": "One member per row. The group field determines which section they appear in (pi / phd / master / intern / alumni). Click \"Change photo\" to upload an avatar — a square portrait is recommended and will be cropped automatically.",
  "俞": "Yu",
  "刘": "Liu",
  "孙": "Sun",
  "李": "Li",
  "杨": "Yang",
  "段": "Duan",
  "王": "Wang",
  "甄": "Zhen",
  "白": "Bai",
  "肖": "Xiao",
  "袁": "Yuan",
  "谷": "Gu",
  "秦": "Qin",
  "韩": "Han",
  "陈": "Chen",
  "首页背景候选 · MamboLab": "Homepage Background Candidates · MamboLab",
  "内容管理 · MamboLab": "Content Management · MamboLab",
  "首页背景候选": "Homepage Background Candidates",
  "MamboLab 关注智能体如何学习、进化与协同。我们从算法与理论出发，研究神经架构搜索、演化优化、认知诊断与联邦学习，并把方法推进到能够真正落地的智能系统。": "MamboLab studies how agents learn, evolve, and collaborate. Starting from algorithms and theory, we work on neural architecture search, evolutionary optimization, cognitive diagnosis, and federated learning, and push these methods toward intelligent systems that can be deployed in practice.",
  "下面每一块都是真实渲染的首屏效果（含三个按钮），只是背景不同。挑一个编号告诉我就行，我直接换上去。": "Each block below is a real rendering of the hero (including the three buttons); only the background differs. Just tell me a number and I will swap it in.",
  "什么都不加，最干净也最保守": "Nothing added — the cleanest and most conservative option",
  "保持现在的白底": "Keep the current white background",
  "回到主页": "Back to homepage",
  "图源 Unsplash（可免费商用）；深色图配白色文字，浅色图保留黑色文字。": "Images from Unsplash (free for commercial use); dark images use white text, light images keep black text.",
  "地球夜景": "Earth at Night",
  "数据中心": "Data Center",
  "无图": "No Image",
  "极简走廊": "Minimal Corridor",
  "浅色": "Light",
  "浅色 · 干净的空间线条，克制高级，保留黑字": "Light · clean architectural lines, restrained and refined, black text retained",
  "浅色 · 落地窗与自然光，像真实课题组的空间": "Light · floor-to-ceiling windows and natural light, like a real lab space",
  "深色": "Dark",
  "深色 · 城市灯光与地球弧线，科技感最强，白字": "Dark · city lights and the Earth's arc, the most high-tech, white text",
  "深色 · 机柜与线缆，工程气质，白字": "Dark · server racks and cables, an engineering feel, white text",
  "深色 · 满屏公式，学术味最浓，白字": "Dark · equations across the screen, the most academic, white text",
  "深色 · 芯片微距，偏硬件与计算，白字": "Dark · macro shot of a chip, hardware and computing, white text",
  "深蓝网格光晕，零图片加载，永远清晰": "Deep-blue grid glow, no image loading, always crisp",
  "玻璃会议室": "Glass Meeting Room",
  "电路板": "Circuit Board",
  "神经进化 · 强化学习 · 联邦智能": "Neuroevolution · Reinforcement Learning · Federated Intelligence",
  "纯渐变（不用图片）": "Pure gradient (no image)",
  "黑板公式": "Blackboard Equations",
  "俞晓山": "Xiaoshan Yu",
  "王子文": "Ziwen Wang",
  "白慧珍": "Huizhen Bai",
  "杨昊锟": "Haokun Yang",
  "肖凯文": "Kaiwen Xiao",
  "李冰冰": "Bingbing Li",
  "刘泳康": "Yongkang Liu",
  "袁彪": "Biao Yuan",
  "李文彪": "Wenbiao Li",
  "杨真": "Zhen Yang",
  "韩佳霖": "Jialin Han",
  "秦林睿": "Linrui Qin",
  "陈明洋": "Mingyang Chen",
  "段学文": "Xuewen Duan",
  "谷亚坤": "Yakun Gu",
  "甄诚": "Cheng Zhen",
  "孙湘坤": "Xiangkun Sun",
  "尚尚": "SY",
  "晓山": "XY",
  "子文": "ZW",
  "慧珍": "HZ",
  "文彪": "WB",
  "昊锟": "HK",
  "明洋": "MY",
  "冰冰": "BB",
  "泳康": "YK",
  "湘坤": "XK",
  "佳霖": "JL",
  "凯文": "KW",
  "亚坤": "YK",
  "学文": "XW",
  "林睿": "LR",
  "暂无动态": "No news yet",
  "成员信息整理中。": "Member information is being compiled.",
  "成果整理中。": "Publications are being compiled.",
  "暂无成果记录。": "No publications yet.",
  "还没有举办记录。": "No events held yet.",
  "时间待定": "Time TBD",
  "地点待定": "Venue TBD",
  "待定": "TBD",
  "现场照片待补充": "Photos to be added",
  "下一次的日期还在商量": "The date for the next one is still being discussed",
  "日期定下来之后，这里会出现按秒走的倒计时、地点和准备清单。": "Once the date is set, a live countdown, the venue, and a prep list will appear here.",
  "还有 ": "",
  "正在进行": "In progress",
  "天 ": " days ",
  "时 ": " hr ",
  "分 ": " min ",
  "图片 ": " photo ",
  "更多作者": "more authors",
  "点击展开": "click to view",
  "已生效": "Live",
  "保存成功": "Saved",
  "提交中…": "Committing…",
  "加载中…": "Loading…",
  "未登录": "Not signed in",
  "已登录": "Signed in",
  "请先填写 GitHub Token": "Please enter a GitHub Token first",
  "请先验证 Token": "Please verify the Token first",
  "确定删除这一条吗？": "Delete this entry?",
  "确定删除这位成员吗？": "Delete this member?",
  "确定删除这张照片吗？": "Remove this photo?",
  "ptimization 的首字母，中文即「曼波课题组」。": "ptimization — known in Chinese as the \"Mambo Research Group\".",
  "2026.12.30　周三": "2026.12.30 Wed",
  "已举办 2 / 6 次": "Held 2 / 6",
  "，例如": ", e.g.",
  "（周四）": "(Thu)",
  "（周三）": "(Wed)",
  "（周六）": "(Sat)",
  "BIMK · 博士吃喝群 · 第三届": "BIMK · PhD Food & Drink Group · 3rd Edition",
  "博士吃喝群平安夜晚会": "BIMK PhD Food & Drink Group Christmas Eve Party",
  "第三届 · 龙湖翠湖一号 · 16 人": "3rd Edition · Longhu Cuihu No. 1 · 16 people",
  "翡翠湖畔 · 115 ㎡ 三室两厅": "By Emerald Lake · 115 m², three bedrooms and a living room",
  "创历史新高（前两届 11 / 8 人）": "A record high (11 / 8 people in the first two editions)",
  "第三届由组委会常委（候）杨尚尚承办，首次把晚会搬到住宅场地：115 ㎡ 三室两厅、翡翠湖畔，参会人数 16 人，创下历届新高。这一届也确立了晚会的固定环节——历史上的晚会、组织人员、场地与食谱统计、下届展望与组委会增选。": "The third edition was hosted by Shangshang Yang, acting member of the organizing committee standing committee, and was the first to move the dinner into a private residence: a 115 m², three-bedroom apartment by Emerald Lake. With 16 attendees, it set a new record. This edition also established the regular segments of the dinner — a retrospective of past dinners, introductions of the organizing team, venue and menu statistics, and the outlook and committee nominations for the next edition.",
  "晚会时间": "Date",
  "承办": "Hosted by",
  "组委会常委（候）": "Acting standing committee member",
  "参会人数": "Attendance",
  "历届最高": "Highest attendance yet",
  "龙湖翠湖一号 · 园区鸟瞰": "Longhu Cuihu No. 1 · aerial view of the complex",
  "115 ㎡ 户型图": "115 m² floor plan",
  "大合影": "Group photo",
  "举杯": "A toast",
  "餐前准备": "Preparations before dinner",
  "第三人称视角": "A third-person perspective",
  "2023 首届 → 2025 第三届": "2023 inaugural edition → 2025 third edition",
  "晚会组织人员": "Organizing team",
  "常委与组委会介绍": "Introducing the standing committee and organizers",
  "本次晚会场地介绍": "Venue introduction",
  "参会人员统计": "Attendance statistics",
  "16 人，年龄 / 婚恋 / 行业分布": "16 people, by age / relationship status / industry",
  "晚会食谱统计": "Menu statistics",
  "肉类、水果、甜点、主食与饮品": "Meat, fruit, desserts, staples, and drinks",
  "下届晚会展望 & 组委会增选": "Outlook for next year & committee nominations",
  "2026 目标与增选流程": "Goals for 2026 and the nomination process",
  "组委会常委（候）· 第三届承办": "Acting standing committee member · host of the third edition",
  "现场增选申请人": "On-site Nomination Candidates",
  "第三届晚会现场介绍，由组委会讨论投票": "Introduced at the third dinner and voted on by the organizing committee",
  "知名美妆博主、资深买手": "Well-known beauty influencer and seasoned buyer",
  "躺平达人、摸鱼达人": "A master of \"lying flat\" and an expert at slacking off",
  "四通一达重要战略合作伙伴": "Key strategic partner of the major express-delivery companies",
  "年龄结构": "Age distribution",
  "（人）": " (people)",
  "95 后": "Born after 1995",
  "90 后": "Born in the 1990s",
  "80 后": "Born in the 1980s",
  "婚恋状况": "Relationship status",
  "已婚": "Married",
  "未婚": "Unmarried",
  "单身": "Single",
  "行业分布": "Industry distribution",
  "学术界": "Academia",
  "工商界": "Business & commerce",
  "企业界": "Corporate sector",
  "本届菜单": "Menu for This Edition",
  "肉类": "Meat",
  "烤鸡、鸡翅、羊（腿）肉、牛肉": "Roast chicken, chicken wings, lamb (leg), beef",
  "水果": "Fruit",
  "香蕉、草莓、菠萝蜜": "Bananas, strawberries, jackfruit",
  "甜点": "Desserts",
  "蛋挞、蜂蜜蛋糕、泡芙": "Egg tarts, honey cake, cream puffs",
  "主食": "Staples",
  "披萨、薯条": "Pizza, French fries",
  "酒精饮品": "Alcoholic drinks",
  "喜力啤酒、黄河之水、威士忌": "Heineken, \"Yellow River Water\", and whisky",
  "汽水 / 果汁": "Soft drinks / Juice",
  "可乐、雪碧、芬达；NFC 橙汁、青柠汁": "Coca-Cola, Sprite, Fanta; NFC orange juice, lime juice",
  "BIMK · 博士吃喝群 · 第二届": "BIMK · PhD Food & Drink Group · 2nd Edition",
  "港澳花园": "Gangao Garden",
  "第二届 · 港澳花园 · 8 人": "2nd Edition · Gangao Garden · 8 people",
  "与首届同一场地": "Same venue as the inaugural edition",
  "小规模、熟人局": "A small gathering of close friends",
  "第二届平安夜晚会于 2024 年 12 月 24 日仍在港澳花园举办，由田野（教授）与彭媛媛（田彭氏）继续操办。这一届人数不多，8 个人围着一张桌子吃到很晚，也因此定下了「人少也要办」的规矩。": "The second Christmas Eve dinner was again held at Gangao Garden on December 24, 2024, organized once more by Ye Tian (professor) and Yuanyuan Peng (affectionately known as \"Mrs. Tian-Peng\"). Only eight people sat around one table and ate late into the night — and that is how the rule \"hold it anyway, however few of us there are\" was born.",
  "同首届": "Same as the inaugural edition",
  "历届最少，但没断": "Smallest turnout yet, but the streak continued",
  "现场": "On-site Photos",
  "憔悴的田彭氏和开心的大家": "A weary \"Mrs. Tian-Peng\" and everyone in high spirits",
  "正在开花的小甜心": "Our little sweetheart in bloom",
  "创办者 & General Chairs": "Founders & General Chairs",
  "田彭氏": "\"Mrs. Tian-Peng\"",
  "BIMK · 博士吃喝群 · 首届": "BIMK · PhD Food & Drink Group · Inaugural Edition",
  "首届 · 港澳花园 · 11 人": "Inaugural Edition · Gangao Garden · 11 people",
  "首届举办地": "Venue of the inaugural edition",
  "首届规模": "Inaugural turnout",
  "博士吃喝群平安夜晚会首次于 2023 年 12 月 24 日在港澳花园举办，由田野（教授）与彭媛媛（田彭氏）发起。第一届没有议程、没有 PPT，只有一桌菜和 11 个人——后来的「晚会历史」环节，讲的就是这一天。": "The BIMK PhD Food & Drink Group Christmas Eve Party was first held at Gangao Garden on December 24, 2023, initiated by Ye Tian (professor) and Yuanyuan Peng (affectionately known as \"Mrs. Tian-Peng\"). The inaugural edition had no agenda and no slides — just one table of food and 11 people. That is the day the later \"History of the Dinner\" segment is all about.",
  "首届举办": "Inaugural dinner",
  "发起人": "Initiated by",
  "田野、彭媛媛": "Ye Tian, Yuanyuan Peng",
  "起点": "Where it all began",
  "首届现场 · 围桌的一顿": "Inaugural edition · a meal around one table",
  "首届现场 · Merry Christmas": "Inaugural edition · Merry Christmas",
  "点赞这张照片": "Like this photo"
};

  /* A few legacy English labels in data/conference.js disagree with the
     translated headings. Normalize them in English mode only; Chinese mode
     keeps the original data untouched. */
  var EN_FIX = {
    'The 3rd BIMK PhD Student Food & Wine Group Christmas Eve Banquet': 'The 3rd BIMK PhD Food & Drink Group Christmas Eve Party',
    'The 2nd BIMK PhD Student Food & Wine Group Christmas Eve Banquet': 'The 2nd BIMK PhD Food & Drink Group Christmas Eve Party',
    'The 1st BIMK PhD Student Food & Wine Group Christmas Eve Banquet': 'The 1st BIMK PhD Food & Drink Group Christmas Eve Party'
  };

  /* Templated strings whose numbers change over time. */
  var RULES = [
    [/已举办\s*(\d+)\s*\/\s*(\d+)\s*次/g, 'Held $1 / $2'],
    [/已举办\s*(\d+)\s*次/g, 'Held $1 times'],
    [/距开席还有\s*(\d+)\s*天\s*(\d+)\s*小时\s*(\d+)\s*分/g, '$1 days $2 hr $3 min until dinner'],
    [/还有\s*(\d+)\s*天/g, '$1 days left'],
    [/(\d+)\s*天\s*(\d+)\s*小时\s*(\d+)\s*分/g, '$1 days $2 hr $3 min'],
    [/(\d+)\s*人/g, '$1 people'],
    [/(\d+)\s*次/g, '$1 times'],
    [/周([一二三四五六日])/g, function (m, d) {
      return { '一': 'Mon', '二': 'Tue', '三': 'Wed', '四': 'Thu', '五': 'Fri', '六': 'Sat', '日': 'Sun' }[d];
    }],
    [/（周([一二三四五六日])）/g, function (m, d) {
      return '(' + { '一': 'Mon', '二': 'Tue', '三': 'Wed', '四': 'Thu', '五': 'Fri', '六': 'Sat', '日': 'Sun' }[d] + ')';
    }],
    [/(\d{4})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日/g, function (m, y, mo, d) {
      var names = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      return names[+mo - 1] + ' ' + (+d) + ', ' + y;
    }],
    [/(\d{1,2})\s*月\s*(\d{1,2})\s*日/g, function (m, mo, d) {
      var names = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      return names[+mo - 1] + ' ' + (+d);
    }]
  ];

  /* Fallback phrase replacements for text fragments and short labels,
     longest first so compound terms are translated as a unit. */
  var PHRASES = [
  [
    "MamboLab 人工智能研究组",
    "MamboLab AI Research Group"
  ],
  [
    "国际计算智能团队圣诞会议",
    "International Christmas Conference for Computational Intelligence Group"
  ],
  [
    "名字的由来 · ",
    ""
  ],
  [
    "材料科学大楼A",
    "Materials Science Building A"
  ],
  [
    "神经架构搜索",
    "neural architecture search"
  ],
  [
    "自动机器学习",
    "automated machine learning"
  ],
  [
    "龙湖翠湖一号",
    "Longhu Cuihu No. 1"
  ],
  [
    "多目标优化",
    "multi-objective optimization"
  ],
  [
    "主题 · ",
    "Theme · "
  ],
  [
    "准备 · ",
    "Prep · "
  ],
  [
    "常见配置：",
    "Typical spread: "
  ],
  [
    "钻石赞助商",
    "diamond sponsors"
  ],
  [
    "金牌赞助商",
    "gold sponsors"
  ],
  [
    "银牌赞助商",
    "silver sponsors"
  ],
  [
    "代表性成果",
    "Selected Publications"
  ],
  [
    "关于课题组",
    "About the group"
  ],
  [
    "名字的由来",
    "Where the name comes from"
  ],
  [
    "曼波课题组",
    "Mambo Research Group"
  ],
  [
    "研究方向",
    "research directions"
  ],
  [
    "研究成果",
    "research"
  ],
  [
    "演化优化",
    "evolutionary optimization"
  ],
  [
    "智慧教育",
    "intelligent education"
  ],
  [
    "认知诊断",
    "cognitive diagnosis"
  ],
  [
    "知识追踪",
    "knowledge tracing"
  ],
  [
    "联邦学习",
    "federated learning"
  ],
  [
    "强化学习",
    "reinforcement learning"
  ],
  [
    "对比学习",
    "contrastive learning"
  ],
  [
    "知识蒸馏",
    "knowledge distillation"
  ],
  [
    "算法发现",
    "algorithm discovery"
  ],
  [
    "语义空间",
    "semantic space"
  ],
  [
    "代理模型",
    "surrogate model"
  ],
  [
    "可解释性",
    "interpretability"
  ],
  [
    "即将举办",
    "Upcoming"
  ],
  [
    "港澳花园",
    "Gangao Garden"
  ],
  [
    "霸王茶姬",
    "Chagee"
  ],
  [
    "历届回顾",
    "past editions"
  ],
  [
    "历史沿革",
    "history"
  ],
  [
    "晚会议程",
    "program"
  ],
  [
    "场地信息",
    "venue information"
  ],
  [
    "主办单位",
    "host"
  ],
  [
    "组织主席",
    "local organizing chairs"
  ],
  [
    "荣誉主席",
    "honorary general chairs"
  ],
  [
    "财务主席",
    "finance chair"
  ],
  [
    "颁奖仪式",
    "awards ceremony"
  ],
  [
    "签到入场",
    "check-in and seating"
  ],
  [
    "正式开席",
    "dinner is served"
  ],
  [
    "参会统计",
    "attendance statistics"
  ],
  [
    "行业分布",
    "industry distribution"
  ],
  [
    "查看 →",
    "View →"
  ],
  [
    "最新动态",
    "Latest News"
  ],
  [
    "加入我们",
    "Join Us"
  ],
  [
    "关于我们",
    "About Us"
  ],
  [
    "了解更多",
    "Learn more"
  ],
  [
    "全部论文",
    "All publications"
  ],
  [
    "的首字母",
    ""
  ],
  [
    "正在进行",
    "In progress"
  ],
  [
    "（周三）",
    "(Wed)"
  ],
  [
    "（周四）",
    "(Thu)"
  ],
  [
    "（周六）",
    "(Sat)"
  ],
  [
    "（周日）",
    "(Sun)"
  ],
  [
    "课题组",
    "the group"
  ],
  [
    "鲁棒性",
    "robustness"
  ],
  [
    "公平性",
    "fairness"
  ],
  [
    "已举办",
    "Held"
  ],
  [
    "待统计",
    "TBD"
  ],
  [
    "翡翠湖",
    "Emerald Lake"
  ],
  [
    "肉食日",
    "Meat Day"
  ],
  [
    "奶茶日",
    "Milk Tea Day"
  ],
  [
    "甜品日",
    "Dessert Day"
  ],
  [
    "咖啡日",
    "Coffee Day"
  ],
  [
    "坚果日",
    "Nut Day"
  ],
  [
    "零食日",
    "Snack Day"
  ],
  [
    "蛋黄酥",
    "egg-yolk pastries"
  ],
  [
    "鸡米花",
    "popcorn chicken"
  ],
  [
    "开心果",
    "pistachios"
  ],
  [
    "卡旺卡",
    "Chagee"
  ],
  [
    "下学期",
    "fall semester"
  ],
  [
    "上学期",
    "spring semester"
  ],
  [
    "倒计时",
    "countdown"
  ],
  [
    "组委会",
    "organizing committee"
  ],
  [
    "赞助商",
    "sponsors"
  ],
  [
    "平安夜",
    "Christmas Eve"
  ],
  [
    "第四届",
    "4th edition"
  ],
  [
    "第三届",
    "3rd edition"
  ],
  [
    "第二届",
    "2nd edition"
  ],
  [
    "中文名",
    "Chinese name"
  ],
  [
    "英文名",
    "English name"
  ],
  [
    "中文即",
    "known in Chinese as"
  ],
  [
    "合肥",
    "Hefei"
  ],
  [
    "卤味",
    "braised dishes"
  ],
  [
    "炸货",
    "fried food"
  ],
  [
    "饮料",
    "drinks"
  ],
  [
    "桃酥",
    "walnut cookies"
  ],
  [
    "蛋挞",
    "egg tarts"
  ],
  [
    "泡芙",
    "cream puffs"
  ],
  [
    "布丁",
    "pudding"
  ],
  [
    "辣条",
    "spicy strips"
  ],
  [
    "威化",
    "wafers"
  ],
  [
    "软糖",
    "gummies"
  ],
  [
    "薯片",
    "chips"
  ],
  [
    "腰果",
    "cashews"
  ],
  [
    "果干",
    "dried fruit"
  ],
  [
    "詹记",
    "Zhan Ji"
  ],
  [
    "喜茶",
    "HeyTea"
  ],
  [
    "学年",
    "academic year"
  ],
  [
    "学期",
    "semester"
  ],
  [
    "增选",
    "nominations"
  ],
  [
    "人数",
    "headcount"
  ],
  [
    "年龄",
    "age"
  ],
  [
    "目标",
    "goal"
  ],
  [
    "本届",
    "this edition"
  ],
  [
    "首届",
    "1st edition"
  ],
  [
    "届次",
    "edition"
  ],
  [
    "浏览",
    "views"
  ],
  [
    "概览",
    "overview"
  ],
  [
    "查看",
    "View"
  ],
  [
    "保存",
    "Save"
  ],
  [
    "删除",
    "Delete"
  ],
  [
    "验证",
    "Verify"
  ],
  [
    "清除",
    "Clear"
  ],
  [
    "日期",
    "date"
  ],
  [
    "时间",
    "time"
  ],
  [
    "地点",
    "location"
  ],
  [
    "主题",
    "theme"
  ],
  [
    "分组",
    "group"
  ],
  [
    "身份",
    "role"
  ],
  [
    "年级",
    "year"
  ],
  [
    "头像",
    "avatar"
  ],
  [
    "链接",
    "link"
  ],
  [
    "内容",
    "content"
  ],
  [
    "成员",
    "members"
  ],
  [
    "动态",
    "news"
  ],
  [
    "管理",
    "Admin"
  ],
  [
    "邮箱",
    "Email"
  ],
  [
    "主页",
    "Homepage"
  ],
  [
    "论文",
    "Paper"
  ],
  [
    "代码",
    "Code"
  ],
  [
    "期刊",
    "Journal"
  ],
  [
    "会议",
    "Conference"
  ],
  [
    "全部",
    "All"
  ],
  [
    "取自",
    "stands for"
  ],
  [
    "小时",
    " hr"
  ],
  [
    "结束",
    "ends"
  ],
  [
    "还有",
    ""
  ],
  [
    "——",
    " — "
  ],
  [
    "天",
    " days"
  ],
  [
    "分",
    " min"
  ],
  [
    "秒",
    " sec"
  ],
  [
    "人",
    " people"
  ],
  [
    "次",
    " times"
  ],
  [
    "距",
    "Until"
  ],
  [
    "年",
    ""
  ],
  [
    "月",
    ""
  ],
  [
    "日",
    ""
  ],
  [
    "　",
    " "
  ],
  [
    "「",
    "\""
  ],
  [
    "」",
    "\""
  ],
  [
    "（",
    "("
  ],
  [
    "）",
    ")"
  ]
];

  /* Static English chrome -> Chinese, used when the visitor switches to 中文.
     Exact matches only, so paper titles, author names and venues are untouched. */
  var ZH_UI = {
  "About": "关于我们",
  "Members": "课题组成员",
  "Publications": "发表论文",
  "Conference": "系列活动",
  "Special Days": "特色活动",
  "Artificial Intelligence Research Group": "人工智能研究组",
  "About · MamboLab": "关于我们 · MamboLab",
  "Members · MamboLab": "课题组成员 · MamboLab",
  "Publications · MamboLab": "发表论文 · MamboLab",
  "Special Days · MamboLab": "特色活动 · MamboLab",
  "Conference · ICIG 2026 | 国际计算智能团队圣诞会议": "Conference · ICIG 2026 | 国际计算智能团队圣诞会议",
  "Email": "邮箱",
  "Homepage": "主页",
  "Admin": "管理",
  "GitHub": "GitHub",
  "MamboLab": "MamboLab",
  "ICIG 2026": "ICIG 2026",
  "MAMBO": "MAMBO",
  "The Next Special Day": "下一次 Special Day",
  "MamboLab. All rights reserved.": "MamboLab. All rights reserved.",
  "MamboLab · Artificial Intelligence Research Group": "MamboLab · 人工智能研究组",
  "Special Day": "Special Day",
  "About MamboLab": "关于 MamboLab",
  "Shangshang Yang": "Shangshang Yang",
  "yangshang0308@gmail.com": "yangshang0308@gmail.com",
  "github.com/MamboAILab": "github.com/MamboAILab",
  "achine learning": "achine learning",
  "ugmented": "ugmented",
  "etaheuristics:": "etaheuristics:",
  "eyond": "eyond",
  "A": "A",
  "B": "B",
  "M": "M",
  "O": "O"
};

  function translate(s) {
    if (!s || !/[\u4e00-\u9fff]/.test(s)) return s;
    var lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
    var core = s.trim();
    if (EXACT[core] != null) return lead + EXACT[core] + tail;
    var out = core;
    for (var i = 0; i < RULES.length; i++) out = out.replace(RULES[i][0], RULES[i][1]);
    for (var j = 0; j < PHRASES.length; j++) out = out.split(PHRASES[j][0]).join(PHRASES[j][1]);
    return lead + out + tail;
  }
  function zhText(s) {
    if (!s) return s;
    var lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
    var core = s.trim();
    if (ZH_UI[core] != null) return lead + ZH_UI[core] + tail;
    return s;
  }
  function convert(s) { return lang === 'en' ? translate(s) : zhText(s); }

  var ATTRS = ['placeholder', 'title', 'alt', 'aria-label', 'content'];
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1 };

  function doTextNode(n) {
    if (!n.nodeValue) return;
    if (lang === 'en' && !/[\u4e00-\u9fff]/.test(n.nodeValue)) {
      var raw = n.nodeValue, fx = EN_FIX[raw.trim()];
      if (fx != null) n.nodeValue = raw.match(/^\s*/)[0] + fx + raw.match(/\s*$/)[0];
      return;
    }
    var p = n.parentNode;
    if (p && SKIP[p.nodeName]) return;
    if (lang === 'en') {
      /* Section headings use the same word as a card badge; give them a fuller label. */
      if (p && p.nodeName === 'H2' && p.querySelector && p.querySelector('.num') &&
          n.nodeValue.trim() === '已举办') {
        n.nodeValue = n.nodeValue.replace('已举办', 'Past Special Days');
        return;
      }
      /* Member names: the romanized name is already in the sibling <span>. */
      if (p && p.nodeType === 1 && p.matches && p.matches('.person h3')) {
        var en = p.querySelector('span');
        if (en && en.textContent.trim()) { n.nodeValue = ''; return; }
      }
      /* Avatar initials: rebuild them from the romanized name. */
      if (p && p.nodeType === 1 && p.matches && p.matches('.avatar') && !p.querySelector('img')) {
        var person = p.closest ? p.closest('.person') : null;
        var en2 = person && person.querySelector('h3 span');
        if (en2) {
          var parts = en2.textContent.trim().split(/\s+/);
          n.nodeValue = ((parts[0] || '?')[0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
          return;
        }
      }
    }
    var t = convert(n.nodeValue);
    if (t !== n.nodeValue) n.nodeValue = t;
  }

  function doElement(el) {
    if (!el || el.nodeType !== 1 || SKIP[el.nodeName]) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i], v = el.getAttribute(a);
      if (!v) continue;
      if (lang === 'en' && !/[\u4e00-\u9fff]/.test(v)) continue;
      var t = convert(v);
      if (t !== v) el.setAttribute(a, t);
    }
    /* Explicit English override for mixed-content sentences (English mode only). */
    if (lang === 'en') {
      var ov = el.getAttribute('data-i18n-en');
      if (ov != null && !el.dataset.i18nDone) {
        el.dataset.i18nDone = '1';
        el.innerHTML = ov;
      }
    }
  }

  function walk(root) {
    if (root.nodeType === 3) { doTextNode(root); return; }
    if (root.nodeType !== 1) return;
    doElement(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, null);
    var n;
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) doTextNode(n);
      else doElement(n);
    }
  }

  function applyAll() {
    walk(document.body);
    if (document.head) walk(document.head);
    document.title = convert(document.title);
  }

  /* Catch content rendered later (data-loader refresh, countdowns, admin UI).
     A busy flag (rather than disconnect/reconnect) keeps app.js mutations from
     being dropped while we translate. */
  var mo = null, busy = false;
  function observe() {
    if (typeof MutationObserver === 'undefined') return;
    mo = new MutationObserver(function (records) {
      if (busy) return;
      busy = true;
      for (var i = 0; i < records.length; i++) {
        var r = records[i];
        if (r.type === 'characterData') doTextNode(r.target);
        else if (r.addedNodes) {
          for (var j = 0; j < r.addedNodes.length; j++) walk(r.addedNodes[j]);
        }
      }
      addSwitcher();
      busy = false;
    });
    mo.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  }

  function addSwitcher() {
    var nav = document.querySelector('.nav-links');
    if (!nav) return;
    if (document.getElementById('lang-toggle')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.id = 'lang-toggle';
    b.className = 'lang-btn';
    b.textContent = lang === 'en' ? '中文' : 'EN';
    var label = lang === 'en' ? 'Switch to Chinese' : 'Switch to English';
    b.setAttribute('aria-label', label);
    b.setAttribute('title', label);
    b.addEventListener('click', function () {
      var next = lang === 'en' ? 'zh' : 'en';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      location.reload();
    });
    nav.appendChild(b);
  }

  function addStyle() {
    if (document.getElementById('ml-i18n-style')) return;
    var s = document.createElement('style');
    s.id = 'ml-i18n-style';
    s.textContent =
      'html[data-i18n-pending] body{visibility:hidden}' +
      '.lang-btn{margin-left:8px;padding:5px 11px;border:1px solid var(--line);border-radius:999px;' +
      'background:transparent;color:var(--fg-soft);font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;' +
      'letter-spacing:.02em;white-space:nowrap}' +
      '.lang-btn:hover{background:var(--accent-soft);border-color:var(--accent);color:var(--accent)}' +
      /* On the dark hero the nav text turns white; keep the switcher legible too. */
      'body.has-hero .nav.is-top .lang-btn{border-color:rgba(255,255,255,.34);color:var(--nav-fg)}' +
      'body.has-hero .nav.is-top .lang-btn:hover{background:rgba(255,255,255,.16);border-color:#fff;color:#fff}' +
      '.nav-links .lang-btn{align-self:center}' +
      /* The Chinese source shows a Chinese title plus a small English kicker.
         In English mode the translated title already is that English label,
         so hide the now-duplicated kicker instead of printing it twice. */
      'html[data-lang="en"] .type-en,html[data-lang="en"] .nh-en,' +
      'html[data-lang="en"] .spd-en,html[data-lang="en"] .cf-prog-en,' +
      'html[data-lang="en"] .cf-cgroup-head > span,' +
      'html[data-lang="en"] .cf-sp-tier-head > span,' +
      'html[data-lang="en"] .cf-sp-name-en,' +
      'html[data-lang="en"] .cf-comm-t > span{display:none !important}';
    document.head.appendChild(s);
  }

  addStyle();
  if (lang === 'en') {
    document.documentElement.setAttribute('data-i18n-pending', '1');
    setTimeout(function () { document.documentElement.removeAttribute('data-i18n-pending'); }, 2500);
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyAll();
    addSwitcher();
    observe();
    var fresh = window.ML_REFRESH || Promise.resolve(false);
    Promise.resolve(fresh).then(function () {
      applyAll();
      addSwitcher();
      document.documentElement.removeAttribute('data-i18n-pending');
    }).catch(function () {
      document.documentElement.removeAttribute('data-i18n-pending');
    });
  });
})();
