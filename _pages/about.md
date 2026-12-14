---
permalink: /
layout: homepage
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<section class="profile" id="about-me" aria-labelledby="profile-name" markdown="1">

{% include homepage-profile.html %}

<div class="biography" markdown="1">
<div class="profile-names"><h1 id="profile-name">{{ site.author.name }}</h1> <span lang="zh-Hans">齐天宇</span></div>

<!-- Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet. Suspendisse condimentum, libero vel tempus mattis, risus risus vulputate libero, elementum fermentum mi neque vel nisl. Maecenas facilisis maximus dignissim. Curabitur mattis vulputate dui, tincidunt varius libero luctus eu. Mauris mauris nulla, scelerisque eget massa id, tincidunt congue felis. Sed convallis tempor ipsum rhoncus viverra. Pellentesque nulla orci, accumsan volutpat fringilla vitae, maximus sit amet tortor. Aliquam ultricies odio ut volutpat scelerisque. Donec nisl nisl, porttitor vitae pharetra quis, fringilla sed mi. Fusce pretium dolor ut aliquam consequat. Cras volutpat, tellus accumsan mattis molestie, nisl lacus tempus massa, nec malesuada tortor leo vel quam. Aliquam vel ex consectetur, vehicula leo nec, efficitur eros. Donec convallis non urna quis feugiat. -->

I’m a Phd student at the School of Cyber Science and Technology, [Sun Yat-sen University](https://www.sysu.edu.cn/) <img src='./images/sysu_logo.png' style='width: 1em;'> , supervised by [Prof. Lei Xue](https://cslxue.github.io/). I have got the bachelor degree in [China University of Geosciences, Wuhan](https://www.cug.edu.cn/) <img src='./images/CUG.png' style='width: 1em;'> . I have got the master degree in [Beijing Institute of Technology](https://www.bit.edu.cn/) <img src='./images/BIT.png' style='width: 1em;'> as a member of the State Key Laboratory of [Intelligent information processing and control](https://ac.bit.edu.cn/index.htm), supervised by [Prof. Yufeng Zhan](https://ray-zhan.github.io/) and [Prof. Yuanqing Xia](https://scholar.google.com.hk/citations?user=HtedN3oAAAAJ&hl=zh-CN). I am now working on federated learning(FL), deep reinforcement learning(DRL) and cloud computing.

<!-- My research interest includes neural machine translation and computer vision. I have published more than 100 papers at the top international AI conferences with total <a href='https://scholar.google.com/citations?user=DhtAFkwAAAAJ'>google scholar citations <strong><span id='total_cit'>260000+</span></strong></a> (You can also use google scholar badge <a href='https://scholar.google.com/citations?user=DhtAFkwAAAAJ'><img src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=citations"></a>). -->

I am active on [![Zhihu](https://img.shields.io/badge/-Zhihu-333333?style=flat&logo=Zhihu&logoColor=FFFFFF&color=0084FF)](https://www.zhihu.com/people/tymiracle) & [![Bilibili](https://img.shields.io/badge/-Bilibili-333333?style=flat&logo=Bilibili&logoColor=FFFFFF&color=FF69B4)](https://space.bilibili.com/515835334?spm_id_from=333.1007.0.0) & [![Github](https://img.shields.io/badge/-GitHub-333333?style=flat&logo=GitHub&logoColor=FFFFFF&color=000000)](https://github.com/QiTianyu-0403) to share my *Blogs & Life & Codes*. ***I love to make friends. So if you want to say hi, I'll be happy to meet you more!***

</div>
</section>

<section class="reading-section" aria-labelledby="-news" markdown="1">

## News
{: id="-news"}

- <time datetime="2026-12-07">2026.12.07</time> <span>🎉 Our paper **"World-to-Wrist: Task-Conditioned Future Wrist Modeling for Fine-Grained Robot Manipulation"** has been accepted by **AAAI 2027**.</span>
- <time datetime="2026-10-22">2026.10.22</time> <span>🎉 Our paper **"Lorica: A Synergistic Fine-Tuning Framework for Advancing Personalized Adversarial Robustness"** has been accepted by **IEEE Transactions on Mobile Computing (TMC)**.</span>
- <time datetime="2026-10-21">2026.10.21</time> <span>🌟 I was selected for the **Young Elite Scientists Sponsorship Program by the China Association for Science and Technology (CAST)**.</span>
- <time datetime="2026-02-28">2026.02.28</time> <span>🎉 Our paper **"Radiant: Large-Scale 3D Gaussian Rendering Based on a Hierarchical Framework"** has been accepted by **IEEE Transactions on Services Computing (TSC)**.</span>
- <time datetime="2026-02-21">2026.02.21</time> <span>🎉 Our paper **"OmniVGGT: Omni-Modality Driven Visual Geometry Grounded Transformer"** has been accepted by **CVPR 2026** and selected as a **Highlight**.</span>
- <time datetime="2025-05-23">2025.05.23</time> <span>🎉 Our paper **"Sylva: Tailoring Personalized Adversarial Defense in Pre-Trained Models via Collaborative Fine-Tuning"** has been accepted by **ACM CCS 2026**.</span>
- <time datetime="2025-05-19">2025.05.19</time> <span>🎉 Our paper **"Robin: An Efficient Hierarchical Federated Learning Framework via a Learning-Based Synchronization Scheme"** has been accepted by **IEEE Transactions on Cloud Computing (TCC)**.</span>
- <time datetime="2024-09-01">2024.09.01</time> <span>🎓 I started my **Ph.D. studies** at **Sun Yat-sen University**.</span>
- <time datetime="2024-02-06">2024.02.06</time> <span>💼 I started my internship at **Kuaishou Technology**.</span>
- <time datetime="2023-12-01">2023.12.01</time> <span>🎉 Our paper **"Tomtit: Hierarchical Federated Fine-Tuning of Giant Models Based on Autonomous Synchronization"** has been accepted by **IEEE INFOCOM 2024**.</span>
- <time datetime="2023-04-10">2023.04.10</time> <span>🎉 Our paper **"Hwamei: A Learning-Based Aggregation Framework for Hierarchical Federated Learning"** has been accepted by **IEEE ICDCS 2023**.</span>
- <time datetime="2021-09-01">2021.09.01</time> <span>🎓 I started my **Master's studies** at **Beijing Institute of Technology**.</span>
{: .updates #news-items}

<div>
  <button class="news-toggle" type="button" aria-expanded="false" aria-controls="news-items" hidden></button>
</div>

</section>

{% capture publication_author %}<strong class="publication-author"><img src="{{ site.author.avatar | escape }}" width="15" height="15" alt="">{{ site.author.name | escape }}</strong>{% endcapture %}

<section class="reading-section" aria-labelledby="-publications" markdown="1">

## Publications
{: id="-publications"}

### Articles
{: id="-articles-denotes-equal-contribution"}

<ul class="paper-key" aria-label="Publication symbols">
  <li><svg viewBox="0 0 24 24" role="img" aria-label="*"><path pathLength="1" d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/></svg> Equal contribution</li>
  <li><svg viewBox="0 0 24 24" role="img" aria-label="†"><path d="M12 3v18M5.5 9h13"/></svg> Corresponding author</li>
</ul>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">AAAI 2027</div><button class="zoom-figure" type="button" aria-label="Enlarge publication figure"><img src='images/fig.010.png' alt="" loading="lazy" decoding="async"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 5h5v5M19 5l-6 6M5 14v5h5M5 19l6-6"/></svg></span></button></div></div>
<div class='paper-box-text' markdown="1">

**[World-to-Wrist: Task-Conditioned Future Wrist Modeling for Fine-Grained Robot Manipulation](https://arxiv.org/abs/2608.05369)**

---

2027 AAAI Conference on Artificial Intelligence

|CCF-A|2026-12|<a href="https://yyyyu120.github.io/W2-VLA/" target="_blank"><b>Demo</b></a>|

---

Yuhao Pan<sup title="Equal contribution">&#42;</sup>, Haosong Peng<sup title="Equal contribution">&#42;</sup>, Zhengyang Yan, Yalun Dai, Fushuo Huo, Chujie Wang, {{ publication_author }}, Xiucheng Wang, Nan Cheng, Zhengshen Zhang<sup title="Corresponding author">†</sup>, Wenchao Xu<sup title="Corresponding author">†</sup>
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">TMC 2026</div><button class="zoom-figure" type="button" aria-label="Enlarge publication figure"><img src='images/fig.008.png' alt="" loading="lazy" decoding="async"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 5h5v5M19 5l-6 6M5 14v5h5M5 19l6-6"/></svg></span></button></div></div>
<div class='paper-box-text' markdown="1">

**[Lorica: A Synergistic Fine-Tuning Framework for Advancing Personalized Adversarial Robustness](https://arxiv.org/abs/2506.05402)**

---

2026 IEEE Transactions on Mobile Computing

|JCR-Q1|2026-10|

---

{{ publication_author }}, Lei Xue, Yufeng Zhan<sup title="Corresponding author">†</sup>, Xiaobo Ma
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CVPR 2026</div><button class="zoom-figure" type="button" aria-label="Enlarge publication figure"><img src='images/fig.009.png' alt="" loading="lazy" decoding="async"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 5h5v5M19 5l-6 6M5 14v5h5M5 19l6-6"/></svg></span></button></div></div>
<div class='paper-box-text' markdown="1">

**[OmniVGGT: Omni-Modality Driven Visual Geometry Grounded Transformer](https://arxiv.org/abs/2511.10560)**

---

2026 IEEE/CVF Conference on Computer Vision and Pattern Recognition

|CCF-A|2026-02|<a href="https://livioni.github.io/OmniVGGT-official/" target="_blank"><b>Demo</b></a>|

---

Haosong Peng<sup title="Equal contribution">&#42;</sup>, Hao Li<sup title="Equal contribution">&#42;</sup>, Yalun Dai, Yushi Lan, Yihang Luo, {{ publication_author }}, Zhengshen Zhang, Yufeng Zhan<sup title="Corresponding author">†</sup>, Junfei Zhang<sup title="Corresponding author">†</sup>, Wenchao Xu<sup title="Corresponding author">†</sup>, Ziwei Liu
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">TSC 2026</div><button class="zoom-figure" type="button" aria-label="Enlarge publication figure"><img src='images/fig.006.png' alt="" loading="lazy" decoding="async"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 5h5v5M19 5l-6 6M5 14v5h5M5 19l6-6"/></svg></span></button></div></div>
<div class='paper-box-text' markdown="1">

**[Radiant: Large-scale 3D Gaussian Rendering based on Hierarchical Framework](https://arxiv.org/abs/2412.05546)**

---

2026 IEEE Transactions on Services Computing

|JCR-Q1|2026-02|

---

Haosong Peng<sup title="Equal contribution">&#42;</sup>, {{ publication_author }}<sup title="Equal contribution">&#42;</sup>, Yufeng Zhan<sup title="Corresponding author">†</sup>, Hao Li, Yalun Dai, Yuanqing Xia
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CCS 2025</div><button class="zoom-figure" type="button" aria-label="Enlarge publication figure"><img src='images/fig.007.png' alt="" loading="lazy" decoding="async"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 5h5v5M19 5l-6 6M5 14v5h5M5 19l6-6"/></svg></span></button></div></div>
<div class='paper-box-text' markdown="1">

**[Sylva: Tailoring Personalized Adversarial Defense in Pre-trained Models via Collaborative Fine-tuning](https://dl.acm.org/doi/abs/10.1145/3719027.3744805)**

---

2025 ACM Conference on Computer and Communications Security   

|CCF-A|2025-10|<a href="https://QiTianyu-0403.github.io/slides/CCS2025.pdf" target="_blank"><b>Slide</b></a>|

{{ publication_author }}, Lei Xue<sup title="Corresponding author">†</sup>, Yufeng Zhan, Xiaobo Ma
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">TCC 2025</div><button class="zoom-figure" type="button" aria-label="Enlarge publication figure"><img src='images/fig.003.png' alt="" loading="lazy" decoding="async"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 5h5v5M19 5l-6 6M5 14v5h5M5 19l6-6"/></svg></span></button></div></div>
<div class='paper-box-text' markdown="1">

**[Robin: An Efficient Hierarchical Federated Learning Framework via a Learning-based Synchronization Scheme](https://ieeexplore.ieee.org/abstract/document/11017685)**

---

2025 IEEE Transactions on Cloud Computing

|JCR-Q1|2025-05|

---

{{ publication_author }}, Yufeng Zhan<sup title="Corresponding author">†</sup>, Peng Li, Yuanqing Xia
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Preprint</div><button class="zoom-figure" type="button" aria-label="Enlarge publication figure"><img src='images/fig.005.png' alt="" loading="lazy" decoding="async"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 5h5v5M19 5l-6 6M5 14v5h5M5 19l6-6"/></svg></span></button></div></div>
<div class='paper-box-text' markdown="1">

**[TSO: Self-Training with Scaled Preference Optimization](https://arxiv.org/pdf/2409.02118)**

---

Arxiv

(coming soon)

---

Kaihui Chen, Hao Yi, Qingyang Li, {{ publication_author }}, Yulan Hu, Fuzheng Zhang<sup title="Corresponding author">†</sup>
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">INFOCOM 2024</div><button class="zoom-figure" type="button" aria-label="Enlarge publication figure"><img src='images/fig.004.png' alt="" loading="lazy" decoding="async"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 5h5v5M19 5l-6 6M5 14v5h5M5 19l6-6"/></svg></span></button></div></div>
<div class='paper-box-text' markdown="1">

**[Tomtit: Hierarchical Federated Fine-Tuning of Giant Models based on Autonomous Synchronization](https://ieeexplore.ieee.org/abstract/document/10621369/)**

---

2023 IEEE International Conference on Computer Communications

|CCF-A|2024-05|<a href="https://QiTianyu-0403.github.io/slides/INFOCOM_2024.pdf" target="_blank"><b>Slide</b></a>|

{{ publication_author }}, Yufeng Zhan<sup title="Corresponding author">†</sup>, Peng Li, Yuanqing Xia
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div><div class="badge">ICDCS 2023</div><button class="zoom-figure" type="button" aria-label="Enlarge publication figure"><img src='images/fig.002.png' alt="" loading="lazy" decoding="async"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 5h5v5M19 5l-6 6M5 14v5h5M5 19l6-6"/></svg></span></button></div></div>
<div class='paper-box-text' markdown="1">

**[Hwamei: A Learning-based Aggregation Framework for Hierarchical Federated Learning](https://ieeexplore.ieee.org/abstract/document/10272466)**

---

2023 IEEE International Conference on Distributed Computing Systems

|CCF-B|2023-07|<a href="https://QiTianyu-0403.github.io/slides/ICDCS2023_slide.pdf" target="_blank"><b>Slide</b></a>|

{{ publication_author }}, Yufeng Zhan<sup title="Corresponding author">†</sup>, Peng Li, Jingcai Guo, Yuanqing Xia
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">CCC 2022</div><button class="zoom-figure" type="button" aria-label="Enlarge publication figure"><img src='images/fig.001.png' alt="" loading="lazy" decoding="async"><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 5h5v5M19 5l-6 6M5 14v5h5M5 19l6-6"/></svg></span></button></div></div>
<div class='paper-box-text' markdown="1">

**[The Research on Approximating the Real Network Degree Distribution Level Based on DCSBM](https://ieeexplore.ieee.org/abstract/document/9902866)**

---

2022 41st Chinese Control Conference (CCC)

|CAA-A|2022-07|<a href="https://QiTianyu-0403.github.io/slides/CCC2022_slide.pdf" target="_blank"><b>Slide</b></a>|

{{ publication_author }}, Hongwei Zhang, Yufeng Zhan<sup title="Corresponding author">†</sup>, Yuanqing Xia
</div>
</div>

### Patents
{: id="-patents"}
- [An edge intelligent optimization method and device](https://pss-system.cponline.cnipa.gov.cn/documents/detail?prevPageTit=changgui)(issued), Yufeng Zhan, Jiasheng Wang, {{ publication_author }}, Dihua Zhai, Yuan Zhang, Chuge Wu, Yuanqing Xia, 2023.01.24, CN115357402B
- [A cloud-edge-device collaborative federated learning intelligent optimization method and device](https://pss-system.cponline.cnipa.gov.cn/documents/detail?prevPageTit=changgui)(filed), Yufeng Zhan, {{ publication_author }}, Dihua Zhai, Yuan Zhang, Chuge Wu, Yuanqing Xia
- [An edge device image classification method, device, storage medium, and product](https://pss-system.cponline.cnipa.gov.cn/documents/detail?prevPageTit=changgui)(filed), Yufeng Zhan, {{ publication_author }}, Weiqing Liu, Chuge Wu, Dihua Zhai, Yuan Zhang, Yuanqing Xia
{: .detail-list}
<!-- - [Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus ornare aliquet ipsum, ac tempus justo dapibus sit amet](https://github.com), A, B, C, **CVPR 2020** -->

{% comment %}
# 🏷 Projects
- *2024.12 - 2026.12*, **Smart Agriculture Management via Computing Continuum: Key Technologies and Applications. (Participate)** Supported by the [National Key Research and Development Program of China](https://zh.wikipedia.org/wiki/%E5%9B%BD%E5%AE%B6%E9%87%8D%E7%82%B9%E7%A0%94%E5%8F%91%E8%AE%A1%E5%88%92). Responsible for adversarial defense design using pre-trained models to secure smart agriculture systems.
- *2022.01 - 2024.12*, **Research on key methods of incentive mechanism for federated learning sustainable training. (Participate)** Supported by the [Young Scientists Fund of the National Natural Science Foundation of China](https://www.nsfc.gov.cn/publish/portal0/xmzn/2020/05/). Responsible for the optimization research of federated learning algorithm based on reinforcement learning.
- *2022.09 - 2022.12*, **Comprehensive Study of Reinforcement Learning Applications in Aviation. (Participate)** Supported by the [China's aviation system engineering research institute](https://baike.baidu.com/item/%E4%B8%AD%E5%9B%BD%E8%88%AA%E7%A9%BA%E7%B3%BB%E7%BB%9F%E5%B7%A5%E7%A8%8B%E7%A0%94%E7%A9%B6%E6%89%80/9865501). Responsible for researching on UAV path planning based on reinforcement learning.
- *2021.03 - 2022.03*, **Cloud-side collaborative software design. (Participate)** Supported by the [China Unicom](http://www.chinaunicom.com.cn/index.html). Responsible for researching on task scheduling algorithm in Cloud-Edge collaborative environment.
- *2018.05 - 2021.12*, **Data-driven cloud data center intelligent management technology and platform. (Participate)** Supported by the [National Key Research and Development Program of China](https://zh.wikipedia.org/wiki/%E5%9B%BD%E5%AE%B6%E9%87%8D%E7%82%B9%E7%A0%94%E5%8F%91%E8%AE%A1%E5%88%92). Responsible for the optimization of the task graph classification algorithm in the scheduling algorithm.

{% endcomment %}

</section>

<section class="reading-section" aria-labelledby="-honors-and-awards" markdown="1">

## Awards
{: id="-honors-and-awards"}
- <time datetime="2026-10">2026.10</time> <span>Young Elite Scientists Sponsorship Program by the China Association for Science and Technology (CAST) (Top 1%).</span>
- <time datetime="2026-09">2026.09</time> <span>Sun Yat-sen University Lin Bin Liu Xiangdong Scholarship, 2025 (Top 1%).</span>
- <time datetime="2026-05">2026.05</time> <span>Outstanding Papers on Cyberspace Security in Guangdong Province, 2025.</span>
- <time datetime="2026-02">2026.02</time> <span>Qi'anxin Scholarship, 2025 (Top 10%).</span>
- <time datetime="2024-06">2024.06</time> <span>Outstanding Graduate of Beijing Institute of Technology, 2024 (Top 10%).</span>
- <time datetime="2023-11">2023.11</time> <span>Bank of China Scholarship for Basic Disciplines, 2023 (Top 10%).</span>
- <time datetime="2022-10">2022.10</time> <span>First Prize in the China Computer Game Competition, 2022 (Top 1%).</span>
- <time datetime="2021-06">2021.06</time> <span>Outstanding Graduate of China University of Geosciences, Wuhan, 2021 (Top 1%).</span>
- <time datetime="2020-10">2020.10</time> <span>Principal's Scholarship of China University of Geosciences, Wuhan, 2020 (Top 3%).</span>
{: .updates}

</section>

<section class="reading-section" aria-labelledby="-educations" markdown="1">

## Educations
{: id="-educations"}
- <span class="date-range"><time datetime="2024-09">2024.09</time> - Now</span> <span>Doctor in Cyber Science and Technology major, Ph.D, Sun Yat-sen University.</span>
- <span class="date-range"><time datetime="2021-09">2021.09</time> - <time datetime="2024-06">2024.06</time></span> <span>Master of Automation major, Postgraduate, Beijing Institute of Technology. **(Grade: 89.71/100)**</span>
- <span class="date-range"><time datetime="2017-09">2017.09</time> - <time datetime="2021-06">2021.06</time></span> <span>Bachelor of Automation major, Undergraduate, China University of Geosciences, Wuhan. **(GPA: 3.97/5)**</span>
{: .updates}

</section>

<section class="reading-section" aria-labelledby="-skills" markdown="1">

## Skills
{: id="-skills"}
- **Software:** Matlab & Simulink, C & C++, Python, Pytorch, Bash, Linux, Docker, Latex, MS Office
- **Language:** English (CET-6, IELTS-6.5), Chinese (Native)
{: .detail-list}

</section>

<section class="reading-section" aria-labelledby="-internships-and-experiences" markdown="1">

## Experiences
{: id="-internships-and-experiences"}

### Internships
- <span class="date-range"><time datetime="2024-02">2024.02</time> - <time datetime="2024-07">2024.07</time></span> <span>[Kuaishou Technology](https://www.kuaishou.com/cn) <img src='./images/Kuaishou.png' style='width: 6em;'> , Large Language Model Interns. *Responsible for the alignment of [KwaiYii](https://github.com/kwai/KwaiYii) using Reinforcement Learning from Human Feedback (RLHF). Optimize the Direct Preference Optimization (DPO) algorithm*</span>
- <span class="date-range"><time datetime="2021-06">2021.06</time> - <time datetime="2021-08">2021.08</time></span> <span>[Taiji Computer Corporation Limited](https://www.taiji.com.cn/) <img src='./images/TAIJI.png' style='width: 5em;'> , IoT technology Interns. *Responsible for the deployment of the back-end environment of the IoT platform and some product prototype design*</span>
{: .updates}

### Academic Service
Reviewer for Conferences and Journals:

- The Web Conference (WWW) 2027.
- IEEE Transactions on Dependable and Secure Computing.
- IEEE Transactions on Wireless Communications.
- IEEE Internet of Things Journal.
- ACM Transactions on Sensor Networks.
- High-Confidence Computing Journal.
{: .detail-list}

</section>

<section class="reading-section" aria-labelledby="-links" markdown="1">

## Links
{: id="-links"}
### Security Lab:

<ul class="links-people">
  <li><span class="links-logo"><img src="images/logos/sysu.png" alt=""></span><span><a href="https://scholar.google.com.hk/citations?user=ABfI_gwAAAAJ&amp;hl=zh-CN&amp;oi=ao">Runze Tan</a> <span class="links-affiliation">(SYSU)</span></span></li>
  <li><span class="links-logo"><img src="images/logos/sysu.png" alt=""></span><span><a href="https://scholar.google.com.hk/citations?user=AuTdp_YAAAAJ&amp;hl=zh-CN&amp;oi=ao">Jican Zhang</a> <span class="links-affiliation">(SYSU)</span></span></li>
</ul>

### Co-authors:

<ul class="links-people">
  <li><span class="links-logo"><img src="images/logos/hkust.png" alt=""></span><span><a href="https://livioni.github.io/">Haosong Peng</a> <span class="links-affiliation">(HKUST)</span></span></li>
  <li><span class="links-logo"><img src="images/logos/ntu.png" alt=""></span><span><a href="https://lifuguan.github.io/">Hao Li</a> <span class="links-affiliation">(NTU)</span></span></li>
  <li><span class="links-logo"><img src="images/logos/ntu.png" alt=""></span><span><a href="https://github.com/dialogueeeeee">Yalun Dai</a> <span class="links-affiliation">(NTU)</span></span></li>
</ul>

</section>
