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
<p class="p1">import React, { useState } from "react";</p>
<p class="p1">import ReviewWidget from "./ReviewWidget";</p>
<p class="p2"><br></p>
<p class="p1">export default function WidgetGenerator() {</p>
<p class="p1"><span class="Apple-converted-space">  </span>const [reviewUrl, setReviewUrl] = useState("");</p>
<p class="p1"><span class="Apple-converted-space">  </span>const [embedCode, setEmbedCode] = useState("");</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">  </span>const handleGenerate = () =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">    </span>if (!reviewUrl) return alert("Enter a review URL!");</p>
<p class="p1"><span class="Apple-converted-space">    </span>const widgetUrl = `${window.location.origin}/reviews.html?reviewUrl=${encodeURIComponent(reviewUrl)}`;</p>
<p class="p1"><span class="Apple-converted-space">    </span>const code = `&lt;iframe src="${widgetUrl}" width="100%" height="200" style="border:none;border-radius:20px;"&gt;&lt;/iframe&gt;`;</p>
<p class="p1"><span class="Apple-converted-space">    </span>setEmbedCode(code);</p>
<p class="p1"><span class="Apple-converted-space">  </span>};</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">  </span>return (</p>
<p class="p1"><span class="Apple-converted-space">    </span>&lt;div style={{ padding: 24, fontFamily: "system-ui" }}&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;h1&gt;Review Widget Generator&lt;/h1&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;input</p>
<p class="p1"><span class="Apple-converted-space">        </span>type="url"</p>
<p class="p1"><span class="Apple-converted-space">        </span>placeholder="https://share.google/..."</p>
<p class="p1"><span class="Apple-converted-space">        </span>value={reviewUrl}</p>
<p class="p1"><span class="Apple-converted-space">        </span>onChange={(e) =&gt; setReviewUrl(e.target.value)}</p>
<p class="p1"><span class="Apple-converted-space">        </span>style={{ width: "100%", padding: 12, marginBottom: 12 }}</p>
<p class="p1"><span class="Apple-converted-space">      </span>/&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;button onClick={handleGenerate}&gt;Generate Embed Code&lt;/button&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>{embedCode &amp;&amp; (</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;div style={{ marginTop: 24 }}&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;h2&gt;Embed Code&lt;/h2&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;textarea readOnly value={embedCode} style={{ width: "100%", height: 80 }} /&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;div style={{ marginTop: 12 }}&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;h2&gt;Preview&lt;/h2&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;iframe src={`/reviews.html?reviewUrl=${encodeURIComponent(reviewUrl)}`} width="100%" height="200" style={{ border: "none", borderRadius: 20 }} /&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>)}</p>
<p class="p1"><span class="Apple-converted-space">    </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">  </span>);</p>
<p class="p1">}</p>
</body>
</html>
