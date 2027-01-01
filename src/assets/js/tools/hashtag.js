(function () {
  'use strict';

  var nicheTags = {
    general: ['love','instagood','photooftheday','beautiful','happy','cute','tbt','like4like','followme','picoftheday','follow','me','selfie','summer','art','instadaily','friends','repost','nature','girl','fun','style','smile','food','instalike','family','travel','fitness','beauty','design','photography'],
    fashion: ['fashion','style','ootd','fashionista','streetstyle','instafashion','fashionblogger','wiwt','lookoftheday','trendy','outfit','fashionstyle','clothing','stylish','model','fashiongram','fashionaddict','whatiwore','fashiondiaries','streetfashion'],
    travel: ['travel','instatravel','travelgram','tourism','wanderlust','travelphotography','traveling','travelblogger','vacation','trip','explore','adventure','traveler','traveltheworld','instapassport','traveladdict','travelling','traveler','getaway','travelphoto'],
    food: ['food','foodporn','foodie','instafood','yummy','delicious','foodstagram','foodphotography','foodblogger','homemade','cooking','foodlover','tasty','eat','dinner','lunch','breakfast','recipe','foodgasm','instagood'],
    fitness: ['fitness','gym','workout','fit','fitnessmotivation','training','bodybuilding','fitfam','health','gymlife','fitlife','muscle','exercise','fitspo','crossfit','strong','cardio','healthylifestyle','fitgirl','fitboy'],
    tech: ['tech','technology','gadget','innovation','coding','programming','developer','software','startup','ai','digital','engineering','computer','science','data','machinelearning','robotics','cybersecurity','cloud','devlife'],
    beauty: ['beauty','makeup','skincare','cosmetics','makeupartist','beautycare','glam','lipstick','fashion','instabeauty','beautyblogger','makeuptutorial','skincareroutine','naturalbeauty','beautyaddict','makeuplover','beautygram','beautytips','glowup','selfcare'],
    photography: ['photography','photo','photographer','photooftheday','picoftheday','instaphoto','canon','nikon','lightroom','portrait','landscape','streetphotography','naturephotography','travelphotography','art','creative','shotoniphone','photographylovers','photographyislife','photoart']
  };

  var CT = window.CT || {};

  function cleanKeyword(v) {
    return String(v || '').trim().toLowerCase().replace(/^#+/, '').replace(/\s+/g, '');
  }

  function makeTag(base) {
    var t = base.toLowerCase().replace(/[^a-z0-9]/g, '');
    return t ? '#' + t : '';
  }

  function generate() {
    var kw = document.getElementById('keywordInput').value;
    var niche = document.getElementById('nicheSelect').value;
    var count = parseInt(document.getElementById('countRange').value, 10) || 20;
    var key = cleanKeyword(kw);
    if (!key) {
      if (CT.toast) CT.toast('Enter a keyword first.', 'error');
      return;
    }
    var set = new Set();
    // core keyword variants
    set.add(makeTag(key));
    set.add(makeTag(key + 'tips'));
    set.add(makeTag(key + 'life'));
    set.add(makeTag(key + 'daily'));
    set.add(makeTag(key + 'lover'));
    set.add(makeTag(key + 'gram'));
    set.add(makeTag('insta' + key));
    set.add(makeTag(key + 'photography'));
    // niche tags
    var bank = nicheTags[niche] || nicheTags.general;
    bank.forEach(function (t) { set.add(makeTag(t)); });
    // combos
    bank.slice(0, 8).forEach(function (t) { set.add(makeTag(key + t)); });
    // remove empty
    var arr = Array.from(set).filter(Boolean);
    // shuffle
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    var picked = arr.slice(0, Math.min(count, arr.length));
    render(picked);
  }

  function render(tags) {
    var cloud = document.getElementById('tagCloud');
    var empty = document.getElementById('tagEmpty');
    var count = document.getElementById('tagCount');
    var out = document.getElementById('outputText');
    var copyBtn = document.getElementById('copyAllBtn');
    cloud.innerHTML = '';
    tags.forEach(function (t) {
      var span = document.createElement('span');
      span.className = 'tag-chip';
      span.textContent = t;
      cloud.appendChild(span);
    });
    if (tags.length) {
      empty.style.display = 'none';
      count.textContent = tags.length + ' tags';
      out.value = tags.join(' ');
      copyBtn.disabled = false;
    } else {
      empty.style.display = '';
      count.textContent = '0 tags';
      out.value = '';
      copyBtn.disabled = true;
    }
  }

  function clearAll() {
    document.getElementById('keywordInput').value = '';
    document.getElementById('tagCloud').innerHTML = '';
    document.getElementById('tagEmpty').style.display = '';
    document.getElementById('tagCount').textContent = '0 tags';
    document.getElementById('outputText').value = '';
    document.getElementById('copyAllBtn').disabled = true;
  }

  function copyAll() {
    var text = document.getElementById('outputText').value;
    if (!text) return;
    if (CT.copy) {
      Promise.resolve(CT.copy(text)).then(function (ok) {
        if (CT.toast) CT.toast(ok === false ? 'Copy was blocked.' : 'Copied all hashtags.', ok === false ? 'error' : '');
      });
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(function () { if (CT.toast) CT.toast('Copied all hashtags.'); });
    }
  }

  function init() {
    var genBtn = document.getElementById('generateBtn');
    var clearBtn = document.getElementById('clearBtn');
    var copyBtn = document.getElementById('copyAllBtn');
    var range = document.getElementById('countRange');
    var label = document.getElementById('countLabel');
    if (genBtn) genBtn.addEventListener('click', generate);
    if (clearBtn) clearBtn.addEventListener('click', clearAll);
    if (copyBtn) copyBtn.addEventListener('click', copyAll);
    if (range && label) {
      range.addEventListener('input', function () { label.textContent = range.value; });
    }
    var input = document.getElementById('keywordInput');
    if (input) input.addEventListener('keydown', function (e) { if (e.key === 'Enter') generate(); });

    /* Prefill from a chained handoff. */
    try {
      var p = new URLSearchParams(location.search);
      var kw = p.get('keyword') || p.get('text');
      if (kw && input) {
        input.value = kw;
        generate();
      }
    } catch (e) { /* ignore */ }

    /* Handoff button. */
    var actionsRow = genBtn && genBtn.parentElement;
    if (actionsRow) {
      var hb = document.createElement('button');
      hb.type = 'button';
      hb.className = 'btn btn-ghost btn-sm';
      hb.textContent = 'Send to Character Counter';
      hb.addEventListener('click', function () {
        var text = document.getElementById('outputText').value;
        if (!text) { if (CT.toast) CT.toast('Generate hashtags first.', 'error'); return; }
        location.href = CT.handoffUrl('character-counter', text);
      });
      actionsRow.appendChild(hb);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });
  else setTimeout(init, 0);
})();
