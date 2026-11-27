const r = $request.url;
try {
  const o = JSON.parse($response.body);
  const d = o && o.data;
  if (d) {
    d.max_time = 0;
    d.min_interval = 315360000;
    d.pull_interval = 315360000;
    if (Array.isArray(d.list)) d.list.forEach(a => {
      a.duration = 0; a.begin_time = 1915027200; a.end_time = 1924272000;
    });
    if (Array.isArray(d.show)) d.show.forEach(a => {
      a.duration = 0; a.begin_time = 1915027200; a.end_time = 1924272000;
    });
    $done({ body: JSON.stringify(o) });
  } else $done({});
} catch (e) { $done({}); }
