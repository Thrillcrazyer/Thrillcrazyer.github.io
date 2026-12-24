---
permalink: /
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

<span class='anchor' id='about-me'></span>

# Taekhyun Park (박택현)

I'm a Master's student at [BAELAB](https://pnubaelab.github.io/), Graduate School of Data Science, Pusan National University, Korea.<a href='https://scholar.google.com/citations?user=qQyhAiwAAAAJ'><img src="https://img.shields.io/endpoint?url={{ url | url_encode }}&logo=Google%20Scholar&labelColor=f6f6f6&color=9cf&style=flat&label=citations"></a>

**Open Position:** I am currently seeking Ph.D. opportunities aligned with my research interests.

<small>You can find my CV <a href="/assets/pdf/resume.pdf" target="_blank" rel="noopener">here</a>.</small>


# 📌 Research Interests
- **Novel Architectures**: JEPA, Deep Supervision, State Space Model with Deep Learning , Looped LLM
- **Sequence Modeling**: Time Series, Language, Video, Event Log
- **LLM** : Process Mining with LLM, RLVR , Agent system

# 🔥 News
- *2026.12*: &nbsp;🎉🎉 A new arXiv paper was published: `SunyaWM: Dissolving Platonic Forms into Co-Arising State-Action Flow` [Paper](https://arxiv.org/abs/2612.38982) | [Project Page](https://thrillcrazyer.github.io/SunyaWM) | [Code](https://github.com/Thrillcrazyer/SunyaWM)
- *2026.05*: &nbsp;🎉🎉 `Design and Implementation of an LLM-Based Maritime Risk Scenario Generation System for Vessel Traffic Services` was accepted at [IEEE Case 2026](https://2026.ieeecase.org/).
- *2026.05*: &nbsp;🎉🎉 A new arXiv paper was published: `LoopUS: Recasting Pretrained LLMs into Looped Latent Refinement Models` [Paper](https://arxiv.org/abs/2605.11011)
- *2025.12*: &nbsp;🎉🎉 `JustDense: Just using Dense instead of Sequence Mixer for Time Series Analysis` was accepted as a Regular Paper at [IEEE BigData 2025](https://conferences.cis.um.edu.mo/ieeebigdata2025/detailed_program.html).
- *2025.10*: &nbsp;🎉🎉 A new arXiv paper was published: `Reasoning-Aware GRPO using Process Mining` [Paper](https://huggingface.co/papers/2510.25065)

# 📝 Publications 
<sup>*</sup> indicates first author.

<div class='paper-box'><div class='paper-box-image'><div class="badge">arXiv</div><img src='/images/SunyaWM/concepts.png' alt="sym" width="100%"></div>
<div class='paper-box-text' markdown="1">

[**SunyaWM: Dissolving Platonic Forms into Co-Arising State-Action Flow**](https://arxiv.org/abs/2612.38982)

<span style="color:#645495">**Taekhyun Park**</span><sup>*</sup>, Minseop Kim, Sunghyun Sim and Hyerim Bae

Preprint, arXiv, [Project Page](https://thrillcrazyer.github.io/SunyaWM), [Code](https://github.com/Thrillcrazyer/SunyaWM)
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div class="badge">arXiv</div><img src='/images/Trie.png' alt="sym" width="100%"></div>
<div class='paper-box-text' markdown="1">

[**Trie-Constrained Token Prediction with Hierarchy-Aware Semantic Alignment for HS Code Prediction**](https://arxiv.org/abs/2608.04464)

Minseop Kim<sup>*</sup>, <span style="color:#645495">**Taekhyun Park**</span>, Kikun Park, Hyerim Bae

Paper Submission, arXiv 

<strong><span class='show_paper_citations' data='qQyhAiwAAAAJ:3fE2CSJIrl8C'></span></strong>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div class="badge">arXiv</div><img src='/images/SamsungHeavyIndustry.png' alt="sym" width="100%"></div>
<div class='paper-box-text' markdown="1">

[**Variable-Horizon Workforce Demand Forecasting with an Aggregate Demand Constraint for Construction Workforce Planning**](https://arxiv.org/abs/2608.05551)

Hanbyeol park<sup>*</sup> , Jaehyeon Heo<sup>*</sup>, <span style="color:#645495">**Taekhyun Park**</span>, Minseong Kim and Hyerim Bae

Paper Submission, arXiv

<strong><span class='show_paper_citations' data='qQyhAiwAAAAJ:kNdYIx-mwKoC'></span></strong>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div class="badge">Arxiv</div><img src='/images/LoopUS/RepresentationLearning.png' alt="sym" width="100%"></div>
<div class='paper-box-text' markdown="1">

[**LoopUS: Recasting Pretrained LLMs into Looped Latent Refinement Models**](https://arxiv.org/abs/2605.11011)

<span style="color:#645495">**Taekhyun Park**</span><sup>*</sup>, Yongjae Lee, Dohee Kim and Hyerim Bae

Paper Submission, arXiv, [Project Pages](https://thrillcrazyer.github.io/LoopUS)

<strong><span class='show_paper_citations' data='qQyhAiwAAAAJ:LkGwnXOMwfcC'></span></strong>
</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div class="badge">ICIC</div><img src='/images/LURKER.png' alt="sym" width="100%"></div>
<div class='paper-box-text' markdown="1">

[**LURKER: LANGUAGE MODELS FOR UNVEILING MARITIME RISKS VIA KNOWLEDGE-DRIVEN EVENT FORECASTING AND REASONING**](http://www.icicel.org/ell/contents/2026/5/el-20-05-08.pdf)

Seongmoon Hong<sup>*</sup>, <span style="color:#645495">**Taekhyun Park**</span>, Dohee Kim, Sangmin Jo and Hyerim Bae

ICIC Express Letters & ICICIC 2025

<strong><span class='show_paper_citations' data='qQyhAiwAAAAJ:KlAtU1dfN6UC'></span></strong>

</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div class="badge">ICIC</div><img src='/images/SangminJo.png' alt="sym" width="100%"></div>
<div class='paper-box-text' markdown="1">

[**IDENTIFYING SEVERITY OF MARITIME ACCIDENTS BASED ON WEIGHTED KERNEL DENSITY ESTIMATION**](http://www.icicel.org/ell/contents/2026/4/el-20-04-05.pdf)

Sangmin Jo<sup>*</sup>, Dohee Kim, Seongmoon Hong, <span style="color:#645495">**Taekhyun Park**</span>, and Hyerim Bae

ICIC Express Letters & ICICIC 2025

<strong><span class='show_paper_citations' data='qQyhAiwAAAAJ:Zph67rFs4hoC'></span></strong>

</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div class="badge">CASE</div><img src='/images/framework.png' alt="sym" width="100%"></div>
<div class='paper-box-text' markdown="1">

[**Design and Implementation of an LLM-Based Maritime Risk Scenario Generation System for Vessel Traffic Services**](https://ieeexplore.ieee.org/abstract/document/11704279/)

<span style="color:#645495">**Taekhyun Park**</span><sup>*</sup>, Sangmin Jo, Dohee Kim and Hyerim Bae

IEEE Case 2026, [Project Pages](https://thrillcrazyer.github.io/MaritimeRiskScenarioGen)

<strong><span class='show_paper_citations' data='qQyhAiwAAAAJ:YOwf2qJgpHMC'></span></strong>

</div>
</div>


<div class='paper-box'><div class='paper-box-image'><div class="badge">TR:E</div><img src='images/CDTLLM.png' alt="sym" width="100%"></div>
<div class='paper-box-text' markdown="1">

[**Generative AI and Machine Learning Collaboration for Container Dwell Time Prediction via Data Standardization**](https://www.sciencedirect.com/science/article/pii/S1366554526005090?via%3Dihub)

Minseop Kim<sup>*</sup>, Takhyeong Kim,  <span style="color:#645495">**Taekhyun Park**</span>, Hanbyeol Park and Hyerim Bae

Transportation Research Part E: Logistics and Transportation Review

<strong><span class='show_paper_citations' data='qQyhAiwAAAAJ:eQOLeE2rZwMC'></span></strong>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div class="badge">Arxiv</div><img src='images/TimeLLM.png' alt="sym" width="100%"></div>
<div class='paper-box-text' markdown="1">

[**Application of Large Language Models for Container Throughput Forecasting: Incorporating Contextual Information in Port Logistics**](https://arxiv.org/abs/2602.20489)

Minseop Kim<sup>*</sup>, Jaeeun Kwon, Hanbyeol Park,  Kikun Park, <span style="color:#645495">**Taekhyun Park**</span> and Hyerim Bae

Paper Submission

<strong><span class='show_paper_citations' data='qQyhAiwAAAAJ:YsMSGLbcyi4C'></span></strong>
</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div class="badge">Arxiv</div><img src='images/PM4GRPO.png' alt="sym" width="100%"></div>
<div class='paper-box-text' markdown="1">

[**Rewarding Structural Conformance of Reasoning using Process Mining**](https://arxiv.org/pdf/2510.25065)

Yongjae Lee<sup>*</sup>, <span style="color:#645495">**Taekhyun Park**</span><sup>*</sup> and Hyerim Bae

Paper Submission, arXiv, [code](https://github.com/Thrillcrazyer/THIP)

<strong><span class='show_paper_citations' data='qQyhAiwAAAAJ:MXK_kJrjxJIC'></span></strong>

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div class="badge">IEEE Bigdata 2025</div><img src='images/JustDense.png' alt="sym" width="100%"></div>
<div class='paper-box-text' markdown="1">

[**JustDense: Just using Dense instead of Sequence Mixer for Time Series analysis**](https://ieeexplore.ieee.org/abstract/document/11401854)

<span style="color:#645495">**Taekhyun Park**</span><sup>*</sup>, Yongjae Lee<sup>*</sup>, Daesan Park<sup>*</sup>, Dohee Kim and Hyerim Bae

The 13th IEEE International Conference on Big Data (**IEEE BigData 2025**)(acceptance rate: 18.7%) [code](https://github.com/Thrillcrazyer/JustDense)

<strong><span class='show_paper_citations' data='qQyhAiwAAAAJ:5nxA0vEk-isC'></span></strong>

</div>
</div>

<div class='paper-box'><div class='paper-box-image'><div class="badge">S&M</div><img src='images/LARCS.png' alt="sym" width="100%"></div>
<div class='paper-box-text' markdown="1">

[**LA-RCS: LLM-agent-based Robot Control System**](https://sensors.myu-group.co.jp/sm_pdf/SM4104.pdf)

<span style="color:#645495">**Taekhyun Park**</span><sup>*</sup>,  Young-Jun Choi, Seung-Hoon Shin, Chang-Eun Lee and Kwangil Lee

Sensors and Materials & IMETI2024, [Project Pages](https://la-rcs.github.io/)


<strong><span class='show_paper_citations' data='qQyhAiwAAAAJ:u5HHmVD_uO8C'></span></strong>

</div>
</div>

# 🎖 Honors and Awards
- *2022.11* 블록체인 기술을 활용한 글쓰기 하이퍼 플랫폼, AI.블록체인 아이디어 경진대회, 경남테크노파크원장상 수상
- *2022.12* 이미지 생성 AI 학습을 위한 P2P 기반 데이터셋 구축 및 AI 소유권 가상자산화 플랫폼, KMOU AI 아이디어 챌린지 대회, 대상 수상, [Link](https://www.kmou.ac.kr/cle/na/ntt/selectNttInfo.do?nttSn=10323305&mi=2541&currPage=1)
- *2023.12* RAG 시스템 + 되먹임 AI 시스템 (S2I, AutoCoT... etc)를 활용한 학교 게시판 DB 기반 검색 AI 시스템, KMOU Capstone Design, 레인보우브레인상 수상
- *2025.11* 해양 LLM 시스템, 2025 K-해양 AI 첼린지, 장려(부산테크노파크 원장) 수상

# 📖 Educations
- **M.S. in Data Science**, Pusan National University (2025.03 ~ )
  - Advisor: Prof. [Hyerim Bae](https://pnubaelab.github.io/)
- **B.S. in Control Engineering**, Korea Maritime & Ocean University (2019.03 ~ 2025.02)
  -  Under graduate student (2023.09 ~ 2025.02) Advisor: Prof. [Kwangil Lee](https://www.kmou.ac.kr/ca/ad/tepDept/main1/view.do?mi=5707&teaSn=1039)
  -  I served military service in ROKA. (2020.10 ~ 2022.02)

# 💻 Internships
- *2024.01 - 2024.03*, DeepLogicChain, Seoul.


<span class='anchor' id='blog'></span>

# ✍️ Blog

<div class="blog-preview">
{% assign recent_posts = site.posts | slice: 0, 3 %}
{% assign blog_pages = site.pages | where: 'show_in_blog', true %}
{% assign preview_entries = recent_posts | concat: blog_pages | concat: site.data.blog_links %}
{% assign dated_entries = preview_entries | where_exp: 'entry', 'entry.date != nil' | sort: 'date' | reverse %}
{% assign undated_entries = preview_entries | where_exp: 'entry', 'entry.date == nil' | sort: 'title' %}
{% assign preview_entries = dated_entries | concat: undated_entries %}
{% for post in preview_entries %}
  <a class="blog-preview__item" href="{{ post.url | relative_url }}" target="_self">
    {% if post.date %}
    <time class="blog-preview__meta" datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%Y.%m.%d" }}</time>
    {% else %}
    <span class="blog-preview__meta">Research</span>
    {% endif %}
    <span class="blog-preview__copy">
      <strong>{{ post.title }}</strong>
      {% if post.description %}<small>{{ post.description }}</small>{% endif %}
    </span>
    <span class="blog-preview__arrow" aria-hidden="true">→</span>
  </a>
{% endfor %}
</div>

<p class="blog-preview__more"><a href="{{ '/blog/' | relative_url }}" target="_self">View all posts →</a></p>


<p align="center">
  <a href="https://github.com/TOKENPHAGE">
    <img src="https://thrillcrazyer.github.io/tokenphage-badge-proxy/badges/Thrillcrazyer-grass-claude.svg" alt="TokenPhage" style="width: 100%; height: auto;">
  </a>
</p>