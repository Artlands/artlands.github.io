---
layout: page
permalink: /teaching/
title: Teaching
nav: true
nav_order: 3
---

<div class="cv-page" markdown="1">

## Teaching Experience

{% include cv_entries.liquid entries=site.data.teaching.experience %}

## Teaching Interests

{{ site.data.teaching.interests }}

## Interactive Learning

[Play Cloudtop Lab]({{ '/cloudtop.html' | relative_url }}){:target="_blank" rel="noopener"} to explore high-performance computing and AI infrastructure in a 3D research lab. Run experiments on parallel speedup, GPU memory bandwidth, and inference latency, then use the in-game bookshelf to explore the research behind each challenge.

## Research Mentoring

### Graduate Students

{% include cv_entries.liquid entries=site.data.teaching.graduate_students %}

### Undergraduate Students

{% include cv_entries.liquid entries=site.data.teaching.undergraduate_students %}

</div>
