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
    oneflow: "images/logos/oneflow.png"
  },

  // One paragraph per item. Plain HTML is allowed (links, <b>), plus [[logo]] marks.
  bio: {
    en: [
      "I am <b>Zhuobin Huang</b> (Zobin), a PhD student in the [[nus]] <a href=\"https://www.xtra.science/\">Xtra Computing Group, National University of Singapore</a>, advised by <a href=\"https://www.comp.nus.edu.sg/~hebs/\">Prof. Bingsheng He</a>. I work on making large GPU systems observable, so that the people who run them can see what the hardware is actually doing.",
      "Before that I received my M.Eng and B.Eng from [[uestc]] University of Electronic Science and Technology of China, advised by <a href=\"https://www.gla.uestc.edu.cn/info/1308/9282.htm\">Prof. Shizhong Xu</a>, and worked as a research assistant at [[sjtu]] IPADS, Shanghai Jiao Tong University, advised by <a href=\"https://ipads.se.sjtu.edu.cn/pub/members/xingda_wei\">Prof. Xingda Wei</a>. I also interned at [[bytedance]] ByteDance, [[oneflow]] OneFlow and Shanghai AI Lab."
    ],
    zh: [
      "我是<b>黄卓彬</b>（Zobin），[[nus]] <a href=\"https://www.xtra.science/\">新加坡国立大学 Xtra Computing Group</a> 的博士生，导师是<a href=\"https://www.comp.nus.edu.sg/~hebs/\">何炳胜教授</a>。我的研究关注大规模 GPU 系统的可观测性，让运行这些系统的人能看清硬件究竟在做什么。",
      "此前我在 [[uestc]] 电子科技大学获得工学硕士与学士学位，导师是<a href=\"https://www.gla.uestc.edu.cn/info/1308/9282.htm\">徐世中教授</a>；在 [[sjtu]] 上海交通大学 IPADS 实验室担任研究助理，导师是<a href=\"https://ipads.se.sjtu.edu.cn/pub/members/xingda_wei\">魏星达老师</a>。我也曾在 [[bytedance]] 字节跳动、[[oneflow]] 一流科技和上海人工智能实验室实习。"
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

  projectsTitle: { en: "What I am building", zh: "正在构建的项目" },

  // Each project: a title, one paragraph and its links on the left, an image on the right.
  // Put images in images/projects/. If you list several images they stack on the right.
  projects: [
    {
      title: { en: "PhoenixOS", zh: "PhoenixOS" },
      images: ["images/projects/placeholder.svg"],
      text: {
        en: "An OS level system that checkpoints and restores GPU processes while they keep running. It overlaps checkpointing with kernel execution through copy on write and recomputation, and speeds up restore by pooling GPU contexts.",
        zh: "一个操作系统层面的 GPU 进程保存与恢复系统，在程序不停机的情况下完成保存。它通过写时拷贝与恢复时重算，让保存与 GPU Kernel 的执行重叠进行，并通过 GPU 上下文池化加速恢复。"
      },
      links: [
        { label: { en: "Code", zh: "代码" }, href: "https://github.com/SJTU-IPADS/PhoenixOS" },
        { label: { en: "Paper", zh: "论文" }, href: "https://arxiv.org/abs/2405.12079" }
      ]
    },
    {
      title: { en: "Project name", zh: "项目名称" },
      images: ["images/projects/placeholder.svg"],
      text: {
        en: "One paragraph about this project: what it is, why it matters, and where it stands now.",
        zh: "用一段话介绍这个项目：它是什么，为什么重要，现在进展到哪里。"
      },
      links: [
        { label: { en: "Code", zh: "代码" }, href: "#" }
      ]
    }
  ],

  papersTitle: { en: "Papers", zh: "论文" },

  // Your own name is wrapped in <b> so it stands out.
  papers: [
    {
      authors: "Xingda Wei, <b>Zhuobin Huang</b>, et al.",
      title: "PhoenixOS: Concurrent OS level GPU Checkpoint and Restore with Validated Speculation",
      venue: "arXiv, 2024",
      links: [{ label: { en: "Paper", zh: "论文" }, href: "https://arxiv.org/abs/2405.12079" }]
    },
    {
      authors: "Yihan Yang, <b>Zhuobin Huang</b>, Antoine Kaufmann, Jialin Li",
      title: "Protected Data Plane OS Using Memory Protection Keys and Lightweight Activation",
      venue: "arXiv, 2023",
      links: [{ label: { en: "Preprint", zh: "预印本" }, href: "https://arxiv.org/abs/2302.14417" }]
    },
    {
      authors: "Y. Wang, X. Wang, <b>Zhuobin Huang</b>, C. He, Y. Zhang, S. Xu",
      title: "NeuralMon: Graph Neural Network for Flow Measurement Allocation",
      venue: "IEEE GLOBECOM, 2021",
      links: [{ label: { en: "Paper", zh: "论文" }, href: "https://ieeexplore.ieee.org/abstract/document/9685761/" }]
    },
    {
      authors: "Y. Wang, X. Wang, <b>Z. Huang</b>, W. Li, S. Xu",
      title: "Joint Optimization of Dynamic Resource Allocation and Packet Scheduling for Virtual Switches in Cognitive Internet of Vehicles",
      venue: "EURASIP Journal on Advances in Signal Processing, 2022",
      links: [{ label: { en: "Paper", zh: "论文" }, href: "https://asp-eurasipjournals.springeropen.com/articles/10.1186/s13634-022-00862-7" }]
    }
  ],

  legacy: {
    en: "Visit my legacy site from the pre AI era",
    zh: "访问我在前 AI 时代的旧网站"
  }
};
