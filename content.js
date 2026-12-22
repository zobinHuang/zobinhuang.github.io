// All text on the site lives here. Edit this file to change the content.
// Each piece of text has an English (en) and a Chinese (zh) version.
// House rules for the text: no dashes, no small print, no ALL CAPS styling.

const SITE = {
  name: { en: "Zhuobin Huang", zh: "黄卓彬" },

  // Logos of places I have been. Write [[nus]] in the bio to put the NUS logo there.
  logos: {
    nus: "images/logos/nus.jpg",
    uestc: "images/logos/uestc.png",
    sjtu: "images/logos/sjtu.png",
    bytedance: "images/logos/bytedance.jpg",
    oneflow: "images/logos/oneflow.png",
    marscompute: "images/logos/marscompute.png"
  },

  // One paragraph per item. Plain HTML is allowed (links, <b>), plus [[logo]] marks.
  bio: {
    en: [
      "I am <b>Zhuobin Huang</b> (Zobin), a PhD candidate in the [[nus]] <a href=\"https://www.xtra.science/\">Xtra Computing Group</a> at the National University of Singapore, advised by <a href=\"https://www.comp.nus.edu.sg/~hebs/\">Prof. Bingsheng He</a>. I work on making large GPU systems observable, so that the people who run them can see what the hardware is actually doing.",
      "Before that I received my M.Eng and B.Eng from [[uestc]] University of Electronic Science and Technology of China, advised by <a href=\"https://www.gla.uestc.edu.cn/info/1308/9282.htm\">Prof. Shizhong Xu</a>, and worked as a research assistant at [[sjtu]] IPADS, Shanghai Jiao Tong University, advised by <a href=\"https://ipads.se.sjtu.edu.cn/pub/members/xingda_wei\">Prof. Xingda Wei</a>. I also interned at [[bytedance]] ByteDance and [[oneflow]] OneFlow (now SiliconFlow)."
    ],
    zh: [
      "我是<b>黄卓彬</b>（Zobin），[[nus]] 新加坡国立大学 <a href=\"https://www.xtra.science/\">Xtra Computing Group</a> 的博士候选人，导师是<a href=\"https://www.comp.nus.edu.sg/~hebs/\">何丙胜教授</a>。我的研究关注大规模 GPU 系统的可观测性，让运行这些系统的人能看清硬件究竟在做什么。",
      "此前我在 [[uestc]] 电子科技大学获得工学硕士与学士学位，导师是<a href=\"https://www.gla.uestc.edu.cn/info/1308/9282.htm\">徐世中教授</a>；在 [[sjtu]] 上海交通大学 IPADS 实验室担任研究助理，导师是<a href=\"https://ipads.se.sjtu.edu.cn/pub/members/xingda_wei\">魏星达老师</a>。我也曾在 [[bytedance]] 字节跳动和 [[oneflow]] 一流科技（现硅基流动）实习。"
    ]
  },

  // Contact links, each drawn with its logo (icon: email, github, linkedin, x).
  // The email address is kept in two parts and only joined when clicked,
  // so it never sits in the page for scrapers to harvest.
  contact: [
    { icon: "email", label: { en: "Email", zh: "邮箱" }, email: { user: "zobin1999", domain: "gmail.com" } },
    { icon: "github", label: { en: "GitHub", zh: "GitHub" }, href: "https://github.com/zobinHuang" },
    { icon: "linkedin", label: { en: "LinkedIn", zh: "LinkedIn" }, href: "https://www.linkedin.com/in/zhuobin-huang-a91522214/" },
    { icon: "x", label: { en: "X", zh: "X" }, href: "https://x.com/HuangZobin" }
  ],

  buildingTitle: { en: "What I am building", zh: "正在构建的项目" },

  // Shown one at a time in a strip that turns on its own; keep each paragraph short.
  // media is one picture path, or { video, poster }.
  building: [
    {
      title: { en: "Xtrace", zh: "Xtrace" },
      media: { video: "images/projects/xtrace.mp4", poster: "images/projects/xtrace-poster.webp" },
      text: {
        en: "High fidelity tracing inside GPU kernels. Xtrace splices tracing instructions into the kernel binary, so a code agent can see where a kernel actually stalls, instruction by instruction, and fix it.",
        zh: "高保真的 GPU Kernel 内部追踪。Xtrace 在二进制层面把追踪指令拼接进 Kernel，让代码智能体能逐条指令看清 Kernel 究竟卡在哪里，再动手优化。"
      },
      links: [
        { label: { en: "Website", zh: "网站" }, href: "https://g-watch.github.io/" },
        { label: { en: "Paper", zh: "论文" }, href: "https://arxiv.org/abs/2609.28769" }
      ]
    },
    {
      title: { en: "Mars Compute", zh: "Mars Compute" },
      logo: "images/logos/marscompute.png",
      media: "images/projects/nvl72.svg",
      text: {
        en: "AI native infrastructure that improves itself, from silicon to API to applications. We serve open models through one API, build the tools that trace and tune GPU kernels, such as MarsTrace, and ship AI products on top.",
        zh: "能自我改进的 AI 原生基础设施，从芯片到 API 再到应用。我们通过一个 API 提供开源模型服务，构建追踪与调优 GPU Kernel 的工具（如 MarsTrace），并在其上打造 AI 产品。"
      },
      links: [
        { label: { en: "Website", zh: "网站" }, href: "https://marscompute.ai/" },
        { label: { en: "MarsTrace", zh: "MarsTrace" }, href: "https://marscompute.ai/marstrace" }
      ]
    },
    {
      title: { en: "RollRook", zh: "RollRook" },
      logo: "images/logos/rollrook.svg",
      media: "images/projects/rollrook.svg",
      text: {
        en: "A console for a fleet of code agents, scripted in Runa, the only code you write in the agent era. Debug an agent like a program: trace its control flow through each decision, and its data flow through its context.",
        zh: "指挥代码智能体舰队的控制台，流程用 Runa 编写：智能体时代你唯一需要写的代码。像调试程序一样调试智能体：沿控制流看清每个决策，沿数据流看清它上下文里的每一步。"
      },
      links: [{ label: { en: "Website", zh: "网站" }, href: "https://rollrook.com/" }]
    }
  ],

  projectsTitle: { en: "What I built before", zh: "以前构建的项目" },

  // Each project: a title, one paragraph and its links on the left, media on the right.
  // Media go in images/projects/. An entry is a picture path, or
  // { video: "x.mp4", poster: "x.jpg" } for a looping animation.
  projects: [
    {
      title: { en: "PhoenixOS", zh: "PhoenixOS" },
      date: { en: "May 2023 to Jul 2025", zh: "2023 年 5 月至 2025 年 7 月" },
      media: [{ video: "images/projects/phoenixos.mp4", poster: "images/projects/phoenixos-poster.jpg" }],
      text: {
        en: "An OS level system that checkpoints and restores GPU processes while they keep running. It overlaps checkpointing with kernel execution through copy on write and recomputation, and speeds up restore by pooling GPU contexts. Published at SOSP 2025.",
        zh: "一个操作系统层面的 GPU 进程保存与恢复系统，在程序不停机的情况下完成保存。它通过写时拷贝与恢复时重算，让保存与 GPU Kernel 的执行重叠进行，并通过 GPU 上下文池化加速恢复。论文发表于 SOSP 2025。"
      },
      links: [
        { label: { en: "Code", zh: "代码" }, href: "https://github.com/SJTU-IPADS/PhoenixOS" },
        { label: { en: "Paper", zh: "论文" }, href: "https://doi.org/10.1145/3731569.3764813" }
      ]
    },
    {
      title: { en: "OpenRaaS", zh: "OpenRaaS" },
      date: { en: "Oct 2021 to Jul 2022", zh: "2021 年 10 月至 2022 年 7 月" },
      media: [{ video: "images/projects/openraas.mp4", poster: "images/projects/openraas-poster.jpg" }],
      text: {
        en: "An open Resource as a Service platform that runs desktop applications, such as games and IDEs, in the browser. It splits an application into its runtime, its files and its rendering, and places each on machines near the user for low latency and fast startup.",
        zh: "一个开放的资源即服务（Resource as a Service）平台，让游戏、IDE 等桌面应用直接在浏览器中运行。它把应用拆分为运行环境、运行文件与渲染三部分，分别部署在靠近用户的机器上，带来低延迟与快速启动。"
      },
      links: [
        { label: { en: "Code", zh: "代码" }, href: "https://github.com/zobinHuang/OpenRaaS" }
      ]
    },
    {
      title: { en: "RL-Arm", zh: "RL-Arm" },
      date: { en: "Mar 2022 to Aug 2022", zh: "2022 年 3 月至 2022 年 8 月" },
      media: ["images/projects/rl-arm.jpg"],
      text: {
        en: "A robotic arm trained with reinforcement learning to track the user's face. It finds the face with YOLOv2 and moves the arm with a DDPG policy, running on HiSilicon boards with OpenHarmony. It won the National First Prize in the National College Student Embedded Chip and System Design Competition.",
        zh: "一个基于强化学习训练、能追踪用户人脸的机械臂装置。它用 YOLOv2 识别人脸，用 DDPG 策略控制机械臂，运行在搭载 OpenHarmony 的海思芯片平台上，获得全国大学生嵌入式芯片与系统设计竞赛全国一等奖。"
      },
      links: [
        { label: { en: "Report", zh: "报告" }, href: "images/projects/rl-arm-report.pdf" }
      ]
    }
  ],

  newsTitle: { en: "News", zh: "动态" },
  pinned: { en: "Pinned", zh: "置顶" },
  // The tag on the news timeline names where I was studying at that time.
  // A month between two stages counts toward the later one.
  // My avatar of each year, shown beside the tag on the news timeline. A year
  // without one uses the closest earlier year.
  avatars: {
    2021: "images/avatars/2021.jpg",
    2022: "images/avatars/2022.jpg",
    2023: "images/avatars/2023.jpg",
    2024: "images/avatars/2024.jpg",
    2025: "images/avatars/2025.jpg",
    2026: "images/avatars/2026.jpg?v=2"
  },
  stages: [
    { label: { en: "PhD Candidate", zh: "博士在读" }, from: "2024-08" },
    { label: { en: "Master", zh: "硕士" }, from: "2021-09", to: "2024-06" },
    { label: { en: "Bachelor", zh: "本科" }, from: "2017-09", to: "2021-06" }
  ],

  // Newest first. date is free text; leave it "" to show none.
  // links are buttons shown right after the text. images are optional pictures
  // under it: a path, or { src, caption } for a picture with a title under it.
  // In a caption, \n starts a new line.
  news: [
    {
      date: { en: "Nov 2026", zh: "2026 年 11 月" },
      pinned: true,
      text: {
        en: "Released <a href=\"https://marscompute.ai/marstrace\">MarsTrace</a>, the commercial version of Xtrace. Welcome to try it!",
        zh: "发布了 Xtrace 的商业版本 <a href=\"https://marscompute.ai/marstrace\">MarsTrace</a>，欢迎试用！"
      },
      partnersTitle: { en: "Partners we are talking with", zh: "正在洽谈的合作伙伴" },
      partners: [
        { name: "Meta", logo: "images/partners/meta.svg" },
        { name: "Together AI", logo: "images/partners/together.png" },
        { name: "AMD", logo: "images/partners/amd.svg", wordmark: true },
        { name: "NVIDIA", logo: "images/partners/nvidia.svg" },
        { name: "Intel", logo: "images/partners/intel.svg", wordmark: true }
      ]
    },
    {
      date: { en: "Jul 2026", zh: "2026 年 7 月" },
      text: {
        en: "Presented [[marscompute]] Mars Compute to the <b>President of Singapore</b> and the <b>President of the National University of Singapore</b> at Capella Singapore, Sentosa.",
        zh: "在圣淘沙嘉佩乐酒店向<b>新加坡总统</b>和<b>新加坡国立大学校长</b>介绍了 [[marscompute]] Mars Compute。"
      },
      images: [
        { src: "images/news/present-1.jpg", caption: { en: "Presenting to Mr Tharman Shanmugaratnam,\nPresident of Singapore", zh: "向新加坡总统\n尚达曼先生介绍" } },
        { src: "images/news/present-2.jpg", caption: { en: "Presenting to Prof. Tan Eng Chye,\nPresident of NUS", zh: "向新加坡国立大学校长\n陈永财教授介绍" } }
      ],
      links: [{ label: { en: "Press Coverage", zh: "媒体报道" }, href: "https://lnkd.in/p/gYpX75ni" }]
    },
    {
      date: { en: "Jan 2026", zh: "2026 年 1 月" },
      text: {
        en: "Joined [[marscompute]] <a href=\"https://marscompute.ai/\">Mars Compute</a>.",
        zh: "加入 [[marscompute]] <a href=\"https://marscompute.ai/\">Mars Compute</a>。"
      }
    },
    {
      date: { en: "Oct 2025", zh: "2025 年 10 月" },
      images: [{ src: "images/news/sosp-2025-2.jpg", caption: { en: "Presented PhoenixOS at SOSP 2025\nin Seoul, Korea", zh: "在韩国首尔举办的 SOSP 2025\n上介绍了 PhoenixOS" } }]
    },
    {
      date: { en: "Sep 2025", zh: "2025 年 9 月" },
      images: [{ src: "images/news/jeff-2025.jpg", caption: { en: "Met Jeff!!", zh: "见到了 Jeff！！" } }]
    },
    {
      date: { en: "Apr 2025", zh: "2025 年 4 月" },
      images: [{ src: "images/news/lecun-2025.jpg", caption: { en: "Met Yann LeCun at ICLR 2025\nin Singapore", zh: "在新加坡举办的 ICLR 2025\n上见到了 Yann LeCun" } }]
    },
    {
      date: { en: "Dec 2024", zh: "2024 年 12 月" },
      text: {
        en: "Presented PhoenixOS at the 27th ChinaSys Workshop at Tianjin University.",
        zh: "在天津大学举办的第 27 届中国计算机系统研讨会（ChinaSys）上介绍了 PhoenixOS。"
      },
      images: ["images/news/chinasys-2024.jpg"]
    },
    {
      date: { en: "Jul 2024", zh: "2024 年 7 月" },
      text: {
        en: "Joined the [[nus]] <a href=\"https://www.xtra.science/\">Xtra Computing Group</a> at the National University of Singapore as a PhD student, under the supervision of <a href=\"https://www.comp.nus.edu.sg/~hebs/\">Prof. Bingsheng He</a>.",
        zh: "加入 [[nus]] 新加坡国立大学 <a href=\"https://www.xtra.science/\">Xtra Computing Group</a> 攻读博士学位，导师是<a href=\"https://www.comp.nus.edu.sg/~hebs/\">何丙胜教授</a>。"
      }
    },
    {
      date: { en: "Jun 2024", zh: "2024 年 6 月" },
      text: {
        en: "Graduated from my master's program. Congrats to all my friends on the journey!",
        zh: "硕士毕业。祝贺一路同行的朋友们！"
      },
      images: ["images/news/graduate-2024.jpg"]
    },
    {
      date: { en: "Feb 2023", zh: "2023 年 2 月" },
      text: {
        en: "Joined [[sjtu]] IPADS at Shanghai Jiao Tong University as a research assistant, under the supervision of <a href=\"https://ipads.se.sjtu.edu.cn/pub/members/xingda_wei\">Prof. Xingda Wei</a>.",
        zh: "加入 [[sjtu]] 上海交通大学 IPADS 实验室担任研究助理，导师是<a href=\"https://ipads.se.sjtu.edu.cn/pub/members/xingda_wei\">魏星达老师</a>。"
      }
    },
    {
      date: { en: "Oct 2022", zh: "2022 年 10 月" },
      text: {
        en: "Joined [[oneflow]] <a href=\"https://github.com/Oneflow-Inc/oneflow\">OneFlow</a> in Beijing as a research and development intern in the Framework Development Group, optimizing CUDA operators for the deep learning framework.",
        zh: "加入北京 [[oneflow]] <a href=\"https://github.com/Oneflow-Inc/oneflow\">一流科技（OneFlow）</a>框架开发组担任研发实习生，为深度学习框架优化 CUDA 算子。"
      }
    },
    {
      date: { en: "Aug 2022", zh: "2022 年 8 月" },
      text: {
        en: "Led a team that won the National First Prize with RL-Arm, a robotic arm trained with reinforcement learning to track the user's face.",
        zh: "带领团队凭借 RL-Arm 获得全国一等奖，这是一个基于强化学习训练、能追踪用户人脸的机械臂装置。"
      },
      images: ["images/news/socchina-2022.jpg"]
    },
    {
      date: { en: "Mar 2021", zh: "2021 年 3 月" },
      text: {
        en: "Joined [[bytedance]] ByteDance in Chengdu as a research and development intern in the IaaS Group.",
        zh: "加入成都 [[bytedance]] 字节跳动 IaaS 团队担任研发实习生。"
      }
    }
  ],

  papersTitle: { en: "Papers", zh: "论文" },
  papersNote: {
    en: "<b>*</b> Co-first author. <b>&dagger;</b> Corresponding author.",
    zh: "<b>*</b> 共同第一作者。<b>&dagger;</b> 通讯作者。"
  },

  // Newest first. Your own name is wrapped in <b>; * marks co-first authors,
  // &dagger; (written as &dagger;) the corresponding author.
  // The first button names the venue and links to the paper (leave out href if there is no link yet). note is optional (an award).
  papers: [
    {
      authors: "<b>Zhuobin Huang</b>, Kai Zhang, Weihao Cui, Hongshi Tan, Liang Luo, Christopher Dewan, Shen Li, Bingsheng He",
      title: "Xtrace: High-Fidelity GPU Intra-Kernel Tracing via Binary-Level Instruction Splicing",
      links: [
        { label: { en: "ASPLOS'27", zh: "ASPLOS'27" } },
        { label: { en: "arXiv'26", zh: "arXiv'26" }, href: "https://arxiv.org/abs/2609.28769" },
        { label: { en: "Commercialized as MarsTrace", zh: "已商业化为 MarsTrace" }, href: "https://marscompute.ai/marstrace" }
      ]
    },
    {
      authors: "Xinyang Huang*, <b>Zhuobin Huang*</b>, Qijing Li, Junxue Zhang, Zhenghang Ren, Mengyu Ma, Han Tian, Bowen Liu, Kai Chen",
      title: "PipeTune: An Efficient Performance Tuning Framework for Host Datapaths",
      links: [{ label: { en: "NSDI'27", zh: "NSDI'27" } }] // TODO add the paper link once it is out
    },
    {
      authors: "Xiaoze Fan, Jianhao Wang, Weihao Cui, Han Zhao, <b>Zhuobin Huang</b>, Yangjie Zhou, Yuxian Qiu, Shixuan Sun, Bingsheng He, Quan Chen, Minyi Guo",
      title: "Dissecting How Die Scaling Breaks GPU Fine-grained Scheduling",
      links: [
        { label: { en: "ASPLOS'27", zh: "ASPLOS'27" } },
        { label: { en: "arXiv'26", zh: "arXiv'26" }, href: "https://arxiv.org/abs/2609.24270" }
      ]
    },
    {
      authors: "Xingda Wei*, <b>Zhuobin Huang*</b>, Tianle Sun, Yingyi Hao, Rong Chen, Mingcong Han, Jinyu Gu, Haibo Chen",
      title: "PhoenixOS: Concurrent OS-level GPU Checkpoint and Restore with Validated Speculation",
      links: [
        { label: { en: "SOSP'25", zh: "SOSP'25" }, href: "https://doi.org/10.1145/3731569.3764813" },
        { label: { en: "Code", zh: "代码" }, href: "https://github.com/SJTU-IPADS/PhoenixOS" }
      ]
    },
    {
      authors: "Bowen Liu, Xinyang Huang, Qijing Li, <b>Zhuobin Huang</b>, Yijun Sun, Wenxue Li, Junxue Zhang, Ping Yin, Kai Chen",
      title: "CEIO: A Cache-Efficient Network I/O Architecture for NIC-CPU Data Paths",
      links: [{ label: { en: "SIGCOMM'25", zh: "SIGCOMM'25" }, href: "https://doi.org/10.1145/3718958.3750488" }]
    },
    {
      authors: "Xingda Wei, Fangming Lu, <b>Zhuobin Huang</b>, Rong Chen, Mingyu Wu, Haibo Chen",
      title: "Towards Serialization/Deserialization-free State Transfer in Serverless Workflows",
      links: [{ label: { en: "TOCS'25", zh: "TOCS'25" }, href: "https://dl.acm.org/doi/10.1145/3725986" }]
    },
    {
      authors: "Fangming Lu, Xingda Wei, <b>Zhuobin Huang</b>, Rong Chen, Haibo Chen",
      title: "Serialization/Deserialization-free State Transfer in Serverless Workflows",
      note: { en: "Best Paper Award", zh: "最佳论文奖" },
      links: [{ label: { en: "EuroSys'24", zh: "EuroSys'24" }, href: "https://dl.acm.org/doi/abs/10.1145/3627703.3629568" }]
    },
    {
      authors: "Y. Wang, X. Wang, <b>Z. Huang</b>, W. Li, S. Xu",
      title: "Joint Optimization of Dynamic Resource Allocation and Packet Scheduling for Virtual Switches in Cognitive Internet of Vehicles",
      links: [{ label: { en: "EURASIP JASP'22", zh: "EURASIP JASP'22" }, href: "https://asp-eurasipjournals.springeropen.com/articles/10.1186/s13634-022-00862-7" }]
    },
    {
      authors: "Y. Wang, X. Wang, <b>Zhuobin Huang</b>, C. He, Y. Zhang, S. Xu",
      title: "NeuralMon: Graph Neural Network for Flow Measurement Allocation",
      links: [{ label: { en: "GLOBECOM'21", zh: "GLOBECOM'21" }, href: "https://ieeexplore.ieee.org/abstract/document/9685761/" }]
    }
  ],

  address: {
    en: "#02-17, COM3, NUS<br>11 Research Link<br>Singapore 119391",
    zh: "新加坡国立大学<br>COM3 #02-17<br>11 Research Link<br>新加坡 119391"
  },

  legacy: {
    en: "Visit my legacy site from the pre AI era",
    zh: "访问我在前 AI 时代的旧网站"
  }
};
