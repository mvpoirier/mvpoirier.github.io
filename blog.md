---
layout: page
title: Blog
permalink: /blog/
published: true
intro: "My rarely updated blog: things on education, physics, coding projects and other geeky stuff."
---
<ul class="postlist">
{%- for post in site.posts %}
  <li>
    <a href="{{ post.url }}">
      <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%-d %b %Y" }}</time>
      <span class="t">{{ post.title | escape }}{% if post.topic %} <span class="flag">{{ post.topic | escape }}</span>{% endif %}</span>
      <span class="s">{{ post.excerpt | strip_html | normalize_whitespace | truncatewords: 24, "…" }}</span>
    </a>
  </li>
{%- endfor %}
</ul>
