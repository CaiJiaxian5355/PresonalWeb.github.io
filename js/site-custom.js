/* ============================================================
   文章导航侧栏：按分类 / 按时间切换、标题搜索、分组折叠
   数据由模板 #site-nav-data 注入（JSON）
   ============================================================ */
(function () {
  var dataEl = document.getElementById('site-nav-data');
  if (!dataEl) return;

  var posts = [];
  try {
    posts = JSON.parse(dataEl.textContent || '[]');
  } catch (e) {
    posts = [];
  }
  if (!posts.length) return;

  var modeSel = document.getElementById('site-nav-mode');
  var searchInput = document.getElementById('site-nav-search');
  var groupsEl = document.getElementById('site-nav-groups');
  var currentPath = decodeURIComponent(location.pathname);

  function groupByCategory(list) {
    var map = {};
    list.forEach(function (p) {
      var key = p.category || '未分类';
      (map[key] = map[key] || []).push(p);
    });
    return Object.keys(map).sort().map(function (k) {
      return { name: k, items: map[k] };
    });
  }

  function groupByDate(list) {
    var map = {};
    list.forEach(function (p) {
      var key = (p.date || '未知时间').slice(0, 7) || '未知时间';
      (map[key] = map[key] || []).push(p);
    });
    return Object.keys(map).sort().reverse().map(function (k) {
      return { name: k, items: map[k] };
    });
  }

  function render(filterText) {
    var kw = (filterText || '').trim().toLowerCase();
    var filtered = posts.filter(function (p) {
      return !kw || p.title.toLowerCase().indexOf(kw) >= 0;
    });

    var groups = modeSel.value === 'date' ? groupByDate(filtered) : groupByCategory(filtered);
    groupsEl.innerHTML = '';

    if (!groups.length) {
      var empty = document.createElement('div');
      empty.className = 'site-nav-empty';
      empty.textContent = '没有匹配的文章';
      groupsEl.appendChild(empty);
      return;
    }

    groups.forEach(function (g) {
      var group = document.createElement('div');
      group.className = 'site-nav-group' + (kw ? ' expanded' : ' collapsed');

      var title = document.createElement('button');
      title.className = 'site-nav-group-title';
      title.type = 'button';
      var label = document.createElement('span');
      label.textContent = g.name + '（' + g.items.length + '）';
      var arrow = document.createElement('span');
      arrow.className = 'arrow';
      arrow.textContent = '▼';
      title.appendChild(label);
      title.appendChild(arrow);

      var items = document.createElement('div');
      items.className = 'site-nav-items';
      g.items.forEach(function (p) {
        var a = document.createElement('a');
        a.href = p.url;
        a.textContent = p.title;
        if (decodeURIComponent(p.url) === currentPath) a.className = 'current';
        items.appendChild(a);
      });

      title.addEventListener('click', function () {
        var expanded = group.classList.toggle('expanded');
        group.classList.toggle('collapsed', !expanded);
      });

      group.appendChild(title);
      group.appendChild(items);
      groupsEl.appendChild(group);
    });
  }

  modeSel.addEventListener('change', function () { render(searchInput.value); });
  searchInput.addEventListener('input', function () { render(searchInput.value); });

  render('');
})();
