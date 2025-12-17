<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html>
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
  <meta http-equiv="Content-Style-Type" content="text/css">
  <title></title>
  <meta name="Generator" content="Cocoa HTML Writer">
  <meta name="CocoaVersion" content="2575.7">
  <style type="text/css">
    p.p1 {margin: 0.0px 0.0px 0.0px 0.0px; font: 12.0px Helvetica}
    p.p2 {margin: 0.0px 0.0px 0.0px 0.0px; font: 12.0px Helvetica; min-height: 14.0px}
  </style>
</head>
<body>
<p class="p1">import React from "react";</p>
<p class="p2"><br></p>
<p class="p1">export default function ReviewWidget({ reviewUrl }) {</p>
<p class="p1"><span class="Apple-converted-space">  </span>if (!reviewUrl) return &lt;div style={{ color: "red" }}&gt;Missing review link&lt;/div&gt;;</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">  </span>return (</p>
<p class="p1"><span class="Apple-converted-space">    </span>&lt;div style={{ border: "1px solid #ddd", borderRadius: 20, padding: 24, textAlign: "center", maxWidth: 400, margin: "auto" }}&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;div style={{ fontSize: 28, color: "#fbbc04" }}&gt;★★★★★&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;div style={{ fontSize: 20, fontWeight: 600, marginTop: 8 }}&gt;Loved your experience?&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;div style={{ color: "#555", marginBottom: 12 }}&gt;Leave us a quick Google review&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;a href={reviewUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", background: "#2563eb", color: "#fff", padding: "12px 24px", borderRadius: 12, textDecoration: "none", fontWeight: 600 }}&gt;Write a Review&lt;/a&gt;</p>
<p class="p1"><span class="Apple-converted-space">    </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">  </span>);</p>
<p class="p1">}</p>
</body>
</html>
