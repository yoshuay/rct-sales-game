# ADAPTS-SV Scale Migration — Next Steps

## Summary
Replace the pre/post **Sales Competency Test (MCQ, Q11–17)** with the validated **ADAPTS-SV 5-item Likert scale** (Robinson et al., 2002). This is the single-factor shortened version of the ADAPTS adaptive selling scale.

## ADAPTS-SV Items (7-point Likert: 1=Strongly Disagree, 7=Strongly Agree)

| Item | Text |
|------|------|
| **ad2** | When I feel that my sales approach is not working, I can easily change to another approach. |
| **ad3** | I like to experiment with different sales approaches. |
| **ad4** | I am very flexible in the selling approach I use. |
| **ad7** | I can easily use a wide variety of selling approaches. |
| **ad14** | I try to understand how one customer differs from another. |

**Scoring:** Mean of 5 items (1–7 scale). Normalize to 0–100 as: `(mean - 1) / 6 * 100`

---

## Files to Update

### 1. **js/shared.js**
**Current state schema:**
```javascript
pre_comp: {q1_ok, q2_ok, ..., q7_ok}
post_comp: {q1_ok, ..., q7_ok}
```

**Change to:**
```javascript
pre_adapts: {ad2, ad3, ad4, ad7, ad14}  // 1–7 scores
post_adapts: {ad2, ad3, ad4, ad7, ad14} // 1–7 scores
```

**Update `createState()`:**
- Replace `pre_comp: {}` with `pre_adapts: {}`
- Replace `post_comp: {}` with `post_adapts: {}`

**Replace `computeADAPTS()` function** with new ADAPTS-SV scorer:
```javascript
function computeADAPTS_SV(state) {
  const pre = state.pre_adapts;
  const post = state.post_adapts;

  function score(adapts) {
    if (!adapts || !Object.keys(adapts).length) return null;
    const mean = Object.values(adapts).reduce((s,v)=>s+v,0) / 5;
    return Math.round((mean - 1) / 6 * 100);
  }

  return {
    preScore: score(pre),
    postScore: score(post),
    gain: (score(pre) !== null && score(post) !== null) ? score(post) - score(pre) : null
  };
}
```

---

### 2. **pretest.html**
**Find section C (Sales Competency Test, Q11–17) and replace with:**

```html
<h3>C: Adaptive Selling (ADAPTS-SV)</h3>
<p>Scale: 1 = Strongly Disagree, 7 = Strongly Agree</p>
<!-- 5 ADAPTS-SV items as radio buttons or range sliders -->
<div id="pre-adapts-items">
  <!-- ad2, ad3, ad4, ad7, ad14 each with 7-point scale -->
</div>
```

**On submit (`qSub()`):**
- Collect the 5 item responses into `S.pre_adapts = {ad2: x, ad3: y, ...}`
- Save state

---

### 3. **posttest.html**
Same structure as pretest.html, but:
- Save to `S.post_adapts` instead of `S.pre_adapts`

---

### 4. **thankyou.html**
**Replace the "Knowledge Growth (Pre → Post)" section with "ADAPTS-SV Score":**

Update the report to:
1. Call `computeADAPTS_SV(S)` instead of `computeADAPTS(S)`
2. Display pre/post ADAPTS-SV score (0–100) with gain
3. Example format:
   - Pre: 45 / Post: 72 / Gain: +27 points
   - Or a gauge showing pre vs post

**Remove the fake 6-dimension radar chart** (no longer needed).

---

### 5. **stats.html**
**Update metrics:**
- Replace any references to pre/post competency test score with ADAPTS-SV
- Update group comparison to show ADAPTS-SV pre/post by group
- Update participant table to include `pre_adapts`, `post_adapts`, `adapts_gain`

---

### 6. **training-control.html** (Optional)
- The control group quiz (Q1–Q5) was based on the MCQ — it can remain as training content (teaches funnel stages)
- But it's no longer part of the outcome measurement
- The `ctrl_quiz_results` array can be kept for engagement tracking, but won't feed into the main outcome score

---

## Implementation Order

1. ✅ **shared.js** — Update state schema + scoring function
2. ⏳ **pretest.html** — Add 5 ADAPTS-SV items
3. ⏳ **posttest.html** — Add 5 ADAPTS-SV items
4. ⏳ **thankyou.html** — Replace knowledge section with ADAPTS-SV visualization
5. ⏳ **stats.html** — Update dashboard metrics
6. ⏳ **Test all pages** — Verify pre/post flow end-to-end

---

## Reference
Robinson, L.M., Marshall, G.W., Moncrief, W.C., & Lassk, F.G. (2002). "Toward a Shortened Measure of Adaptive Selling." *Journal of Personal Selling & Sales Management*, 22(2), 111–119. Table 4.
