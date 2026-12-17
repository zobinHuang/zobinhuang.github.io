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
      "I am <b>Zhuobin Huang</b> (Zobin), a PhD student in the [[nus]] <a href=\"https://www.xtra.science/\">Xtra Computing Group</a> at the National University of Singapore, advised by <a href=\"https://www.comp.nus.edu.sg/~hebs/\">Prof. Bingsheng He</a>. I work on making large GPU systems observable, so that the people who run them can see what the hardware is actually doing.",
      "Before that I received my M.Eng and B.Eng from [[uestc]] University of Electronic Science and Technology of China, advised by <a href=\"https://www.gla.uestc.edu.cn/info/1308/9282.htm\">Prof. Shizhong Xu</a>, and worked as a research assistant at [[sjtu]] IPADS, Shanghai Jiao Tong University, advised by <a href=\"https://ipads.se.sjtu.edu.cn/pub/members/xingda_wei\">Prof. Xingda Wei</a>. I also interned at [[bytedance]] ByteDance and [[oneflow]] OneFlow."
    ],
    zh: [
      "我是<b>黄卓彬</b>（Zobin），[[nus]] 新加坡国立大学 <a href=\"https://www.xtra.science/\">Xtra Computing Group</a> 的博士生，导师是<a href=\"https://www.comp.nus.edu.sg/~hebs/\">何炳胜教授</a>。我的研究关注大规模 GPU 系统的可观测性，让运行这些系统的人能看清硬件究竟在做什么。",
      "此前我在 [[uestc]] 电子科技大学获得工学硕士与学士学位，导师是<a href=\"https://www.gla.uestc.edu.cn/info/1308/9282.htm\">徐世中教授</a>；在 [[sjtu]] 上海交通大学 IPADS 实验室担任研究助理，导师是<a href=\"https://ipads.se.sjtu.edu.cn/pub/members/xingda_wei\">魏星达老师</a>。我也曾在 [[bytedance]] 字节跳动和 [[oneflow]] 一流科技实习。"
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

  // Each project: a title, one paragraph and its links on the left, media on the right.
  // Media go in images/projects/. An entry is a picture path, or
  // { video: "x.mp4", poster: "x.jpg" } for a looping animation.
  projects: [
    {
      title: { en: "Xtrace", zh: "Xtrace" },
      media: [{ video: "images/projects/xtrace.mp4", poster: "images/projects/xtrace-poster.webp" }],
      text: {
        en: "High fidelity tracing inside GPU kernels. Xtrace splices tracing instructions into the kernel binary, so a code agent can see where a kernel actually stalls, instruction by instruction, and fix it. It is part of G-Watch, a toolbox for agentic GPU kernel optimization, and its commercial version is MarsTrace.",
        zh: "高保真的 GPU Kernel 内部追踪。Xtrace 在二进制层面把追踪指令拼接进 Kernel，让代码智能体能逐条指令看清 Kernel 究竟卡在哪里，再动手优化。它是面向智能体 GPU Kernel 优化的工具箱 G-Watch 的一部分，商业版本是 MarsTrace。"
      },
      links: [
        { label: { en: "Website", zh: "网站" }, href: "https://g-watch.github.io/" },
        { label: { en: "Paper", zh: "论文" }, href: "https://arxiv.org/abs/2609.28769" },
        { label: { en: "MarsTrace", zh: "MarsTrace" }, href: "https://marscompute.ai/marstrace" }
      ]
    },
    {
      title: { en: "RollRook", zh: "RollRook" },
      media: ["images/projects/rollrook.jpg"],
      text: {
        en: "A console for directing a fleet of code agents across machines, from one Mac. Agents work in teams, and their playbooks are written in Runa, the only code you write in the agent era.",
        zh: "一个在 Mac 上指挥一整支代码智能体舰队的控制台，智能体分布在多台机器上，以团队协作。它们遵循的流程用 Runa 编写：智能体时代你唯一需要写的代码。"
      },
      links: [
        { label: { en: "Website", zh: "网站" }, href: "https://rollrook.com/" }
      ]
    },
    {
      title: { en: "PhoenixOS", zh: "PhoenixOS" },
      media: [{ video: "images/projects/phoenixos.mp4", poster: "images/projects/phoenixos-poster.jpg" }],
      text: {
        en: "An OS level system that checkpoints and restores GPU processes while they keep running. It overlaps checkpointing with kernel execution through copy on write and recomputation, and speeds up restore by pooling GPU contexts. Published at SOSP 2025.",
        zh: "一个操作系统层面的 GPU 进程保存与恢复系统，在程序不停机的情况下完成保存。它通过写时拷贝与恢复时重算，让保存与 GPU Kernel 的执行重叠进行，并通过 GPU 上下文池化加速恢复。论文发表于 SOSP 2025。"
      },
      links: [
        { label: { en: "Code", zh: "代码" }, href: "https://github.com/SJTU-IPADS/PhoenixOS" },
        { label: { en: "Paper", zh: "论文" }, href: "https://arxiv.org/abs/2405.12079" }
      ]
    }
  ],

  newsTitle: { en: "News", zh: "动态" },

  // Newest first. date is free text; leave it "" to show none.
  // images are optional pictures shown under the line, links optional buttons.
  news: [
    {
      date: { en: "", zh: "" }, // TODO date
      text: {
        en: "Released <a href=\"https://marscompute.ai/marstrace\">MarsTrace</a>, the commercial version of Xtrace. Welcome to try it!",
        zh: "发布了 Xtrace 的商业版本 <a href=\"https://marscompute.ai/marstrace\">MarsTrace</a>，欢迎试用！"
      }
    },
    {
      date: { en: "Jul 2026", zh: "2026 年 7 月" },
      text: {
        en: "Presented Mars Compute to the President of Singapore and the President of the National University of Singapore.",
        zh: "向新加坡总统和新加坡国立大学校长介绍了 Mars Compute。"
      },
      images: ["images/news/present-1.jpg", "images/news/present-2.jpg"],
      links: [{ label: { en: "Press", zh: "媒体报道" }, href: "https://lnkd.in/p/gYpX75ni" }]
    },
    {
      date: { en: "", zh: "" }, // TODO date, pictures to come
      text: { en: "Meet Jeff!!", zh: "见到了 Jeff！！" }
    },
    {
      date: { en: "Jan 2026", zh: "2026 年 1 月" },
      text: {
        en: "Joined <a href=\"https://marscompute.ai/\">Mars Compute</a>.",
        zh: "加入 <a href=\"https://marscompute.ai/\">Mars Compute</a>。"
      }
    },
    {
      date: { en: "Oct 2025", zh: "2025 年 10 月" },
      text: {
        en: "PhoenixOS appeared at SOSP 2025.",
        zh: "PhoenixOS 发表于 SOSP 2025。"
      }
    },
    {
      date: { en: "Apr 2025", zh: "2025 年 4 月" },
      text: {
        en: "Our paper appeared at ICLR 2025.", // TODO which paper
        zh: "我们的论文发表于 ICLR 2025。"
      }
    }
  ],

  papersTitle: { en: "Papers", zh: "论文" },

  // Newest first. Your own name is wrapped in <b> so it stands out.
  papers: [
    {
      authors: "<b>Zhuobin Huang</b>, Kai Zhang, Weihao Cui, Hongshi Tan, Liang Luo, Christopher Dewan, Shen Li, Bingsheng He",
      title: "Xtrace: High-Fidelity GPU Intra-Kernel Tracing via Binary-Level Instruction Splicing",
      venue: "arXiv, 2026",
      links: [{ label: { en: "Paper", zh: "论文" }, href: "https://arxiv.org/abs/2609.28769" }]
    },
    {
      authors: "Yijun Sun, Xudong Liao, <b>Zhuobin Huang</b>, Kai Chen, Nikita Lazarev, Zhizhen Zhong",
      title: "XM-Sparse: High-Throughput Sparse-Attention LLM Serving over Scale-up Memory Pools",
      venue: "arXiv, 2026",
      links: [{ label: { en: "Paper", zh: "论文" }, href: "https://arxiv.org/abs/2611.22280" }]
    },
    {
      authors: "Zou Qingyun, Bin Gao, <b>Zhuobin Huang</b>, Weng-Fai Wong, Tulika Mitra, Bingsheng He",
      title: "ECO: Energy-Oriented Configuration Optimization for Attention FFN Disaggregated LLM Serving",
      venue: "arXiv, 2026",
      links: [{ label: { en: "Paper", zh: "论文" }, href: "https://arxiv.org/abs/2610.08373" }]
    },
    {
      authors: "Xiaoze Fan, Jianhao Wang, Weihao Cui, Han Zhao, <b>Zhuobin Huang</b>, Yangjie Zhou, Yuxian Qiu, Shixuan Sun, Bingsheng He, Quan Chen, Minyi Guo",
      title: "Dissecting How Die Scaling Breaks GPU Fine-grained Scheduling",
      venue: "arXiv, 2026",
      links: [{ label: { en: "Paper", zh: "论文" }, href: "https://arxiv.org/abs/2609.24270" }]
    },
    {
      authors: "Xingda Wei, <b>Zhuobin Huang</b>, Tianle Sun, Yingyi Hao, Rong Chen, Mingcong Han, Jinyu Gu, Haibo Chen",
      title: "PhoenixOS: Concurrent OS-level GPU Checkpoint and Restore with Validated Speculation",
      venue: "SOSP 2025",
      links: [
        { label: { en: "Paper", zh: "论文" }, href: "https://arxiv.org/abs/2405.12079" },
        { label: { en: "Code", zh: "代码" }, href: "https://github.com/SJTU-IPADS/PhoenixOS" }
      ]
    },
    {
      authors: "Xingda Wei, Fangming Lu, <b>Zhuobin Huang</b>, Rong Chen, Mingyu Wu, Haibo Chen",
      title: "Towards Serialization/Deserialization-free State Transfer in Serverless Workflows",
      venue: "ACM Transactions on Computer Systems, 2025",
      links: [{ label: { en: "Paper", zh: "论文" }, href: "https://dl.acm.org/doi/10.1145/3725986" }]
    },
    {
      authors: "Fangming Lu, Xingda Wei, <b>Zhuobin Huang</b>, Rong Chen, Haibo Chen",
      title: "Serialization/Deserialization-free State Transfer in Serverless Workflows",
      venue: "EuroSys 2024, Best Paper Award",
      links: [{ label: { en: "Paper", zh: "论文" }, href: "https://dl.acm.org/doi/abs/10.1145/3627703.3629568" }]
    },
    {
      authors: "Yihan Yang, <b>Zhuobin Huang</b>, Antoine Kaufmann, Jialin Li",
      title: "Protected Data Plane OS Using Memory Protection Keys and Lightweight Activation",
      venue: "arXiv, 2023",
      links: [{ label: { en: "Paper", zh: "论文" }, href: "https://arxiv.org/abs/2302.14417" }]
    },
    {
      authors: "Y. Wang, X. Wang, <b>Z. Huang</b>, W. Li, S. Xu",
      title: "Joint Optimization of Dynamic Resource Allocation and Packet Scheduling for Virtual Switches in Cognitive Internet of Vehicles",
      venue: "EURASIP Journal on Advances in Signal Processing, 2022",
      links: [{ label: { en: "Paper", zh: "论文" }, href: "https://asp-eurasipjournals.springeropen.com/articles/10.1186/s13634-022-00862-7" }]
    },
    {
      authors: "Y. Wang, X. Wang, <b>Zhuobin Huang</b>, C. He, Y. Zhang, S. Xu",
      title: "NeuralMon: Graph Neural Network for Flow Measurement Allocation",
      venue: "IEEE GLOBECOM, 2021",
      links: [{ label: { en: "Paper", zh: "论文" }, href: "https://ieeexplore.ieee.org/abstract/document/9685761/" }]
    }
  ],

  legacy: {
    en: "Visit my legacy site from the pre AI era",
    zh: "访问我在前 AI 时代的旧网站"
  }
};
