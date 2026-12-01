(function () {
  const scriptEl =
    document.currentScript ||
    document.querySelector('script[data-feedpulse-site-id]');
  const rootEl = document.querySelector('.visitor-globe');
  const SITE_ID =
    (rootEl && rootEl.dataset.siteId) ||
    (scriptEl && scriptEl.dataset.feedpulseSiteId) ||
    '';
  const DOMAIN =
    (rootEl && rootEl.dataset.domain) ||
    (scriptEl && scriptEl.dataset.feedpulseDomain) ||
    location.hostname;
  const ORIGIN = 'https://feed-pulse.com';
  const SVG_NS = 'http://www.w3.org/2000/svg';

  if (!SITE_ID) return;

  let trackPromise = null;
  let globeFocusByCode = null;
  let centroidsCache = null;

  function trackVisit() {
    if (trackPromise) return trackPromise;
    if (
      location.protocol === 'file:' ||
      /^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/.test(location.hostname)
    ) {
      trackPromise = Promise.resolve();
      return trackPromise;
    }

    let sessionId;
    try {
      sessionId = sessionStorage.getItem('_ltf_sid');
      if (!sessionId) {
        sessionId = Math.random().toString(36).slice(2, 14);
        sessionStorage.setItem('_ltf_sid', sessionId);
      }
    } catch (e) {
      sessionId = Math.random().toString(36).slice(2, 14);
    }

    trackPromise = fetch(`${ORIGIN}/api/track/${SITE_ID}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        referrer: document.referrer || 'direct',
        landing_page: location.pathname || '/',
        title: (document.title || '').slice(0, 160),
        host: location.host,
        session_id: sessionId
      })
    }).catch(function () {});
    return trackPromise;
  }

  function initGlobe() {
    const root = document.querySelector('.visitor-globe');
    if (!root) {
      trackVisit();
      return;
    }

    const stage = root.querySelector('.visitor-globe__stage');
    const hitsValueEl = root.querySelector('.visitor-globe__hits-value');
    const summaryEl = root.querySelector('.visitor-globe__summary');
    const tooltipEl = root.querySelector('.visitor-globe__tooltip');
    const countriesEl = root.querySelector('.visitor-globe__countries');
    const baseUrl = (root.dataset.baseurl || '').replace(/\/$/, '');

    if (!stage || typeof d3 === 'undefined' || !d3.geoOrthographic) {
      trackVisit();
      return;
    }

    const SIZE = 320;
    const PADDING = 10;

    // Initial rotation centered near Korea
    let rotation = [-128, -36, 0];
    let targetRotation = null;
    let isDragging = false;
    let isHoveringPin = false;
    let dragStart = null;
    let rotationStart = null;
    let landData = null;
    let visitorPins = [];
    let rafId = null;
    let lastTime = 0;

    const projection = d3
      .geoOrthographic()
      .rotate(rotation)
      .fitExtent(
        [
          [PADDING, PADDING],
          [SIZE - PADDING, SIZE - PADDING]
        ],
        { type: 'Sphere' }
      )
      .clipAngle(90);

    const pathGen = d3.geoPath(projection);
    const graticule = d3.geoGraticule10();

    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${SIZE} ${SIZE}`);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Interactive 3D visitor globe');
    svg.classList.add('visitor-globe__svg');

    function createSvgEl(tag, attrs, parent) {
      const el = document.createElementNS(SVG_NS, tag);
      if (attrs) {
        Object.keys(attrs).forEach(function (k) {
          el.setAttribute(k, attrs[k]);
        });
      }
      if (parent) parent.appendChild(el);
      return el;
    }

    const spherePath = createSvgEl(
      'path',
      {
        class: 'visitor-globe__ocean',
        fill: 'none',
        stroke: 'rgba(122, 130, 136, 0.35)',
        'stroke-width': '1.25'
      },
      svg
    );

    const graticulePath = createSvgEl(
      'path',
      {
        class: 'visitor-globe__graticule',
        fill: 'none',
        stroke: 'rgba(122, 130, 136, 0.16)',
        'stroke-width': '0.55'
      },
      svg
    );

    const landPath = createSvgEl(
      'path',
      {
        class: 'visitor-globe__land',
        fill: '#3f3b4a',
        stroke: 'none'
      },
      svg
    );

    const pinsGroup = createSvgEl('g', { class: 'visitor-globe__pins' }, svg);

    stage.appendChild(svg);

    function showTooltip(pin, clientX, clientY) {
      if (!tooltipEl) return;
      const flag = pin.flag ? `${pin.flag} ` : '';
      const unit = pin.count === 1 ? 'visit' : 'visits';
      tooltipEl.textContent = `${flag}${pin.name}: ${pin.count.toLocaleString()} ${unit}`;
      tooltipEl.hidden = false;

      const stageRect = stage.getBoundingClientRect();
      const x = clientX - stageRect.left;
      const y = clientY - stageRect.top;
      tooltipEl.style.left = `${x}px`;
      tooltipEl.style.top = `${Math.max(16, y - 12)}px`;
    }

    function hideTooltip() {
      if (!tooltipEl) return;
      tooltipEl.hidden = true;
    }

    function rebuildPinNodes() {
      pinsGroup.replaceChildren();
      visitorPins.forEach(function (pin) {
        const g = createSvgEl('g', { class: 'visitor-globe__pin' }, pinsGroup);
        const halo = createSvgEl(
          'circle',
          {
            class: 'visitor-globe__pin-halo',
            r: (pin.radius * 2.2).toFixed(2),
            fill: '#ef4444'
          },
          g
        );
        const dot = createSvgEl(
          'circle',
          {
            class: 'visitor-globe__pin-dot',
            r: pin.radius.toFixed(2),
            fill: '#e53935',
            stroke: '#ffffff',
            'stroke-width': '1.5',
            tabindex: '0',
            'aria-label': `${pin.name}: ${pin.count.toLocaleString()} ${
              pin.count === 1 ? 'visit' : 'visits'
            }`
          },
          g
        );

        g.addEventListener('pointerenter', function (ev) {
          isHoveringPin = true;
          showTooltip(pin, ev.clientX, ev.clientY);
        });
        g.addEventListener('pointermove', function (ev) {
          showTooltip(pin, ev.clientX, ev.clientY);
        });
        g.addEventListener('pointerleave', function () {
          isHoveringPin = false;
          hideTooltip();
        });
        dot.addEventListener('focus', function () {
          isHoveringPin = true;
          const rect = dot.getBoundingClientRect();
          showTooltip(pin, rect.left + rect.width / 2, rect.top);
        });
        dot.addEventListener('blur', function () {
          isHoveringPin = false;
          hideTooltip();
        });

        pin.el = g;
        pin.halo = halo;
        pin.dot = dot;
      });
    }

    function render() {
      projection.rotate(rotation);
      spherePath.setAttribute('d', pathGen({ type: 'Sphere' }) || '');
      graticulePath.setAttribute('d', pathGen(graticule) || '');
      if (landData) {
        landPath.setAttribute('d', pathGen(landData) || '');
      }

      const center = [-rotation[0], -rotation[1]];
      const halfPi = Math.PI / 2;

      visitorPins.forEach(function (pin) {
        if (!pin.el) return;
        const dist = d3.geoDistance([pin.lon, pin.lat], center);
        if (dist >= halfPi - 0.04) {
          pin.el.style.display = 'none';
          return;
        }
        const xy = projection([pin.lon, pin.lat]);
        if (!xy) {
          pin.el.style.display = 'none';
          return;
        }
        pin.el.style.display = '';
        // Smooth edge fade near the horizon
        const edgeFactor = Math.max(0.25, Math.min(1, (halfPi - dist) / 0.35));
        pin.el.style.opacity = edgeFactor.toFixed(2);
        pin.el.setAttribute(
          'transform',
          `translate(${xy[0].toFixed(2)},${xy[1].toFixed(2)})`
        );
      });
    }

    function animate(ts) {
      if (!lastTime) lastTime = ts;
      const dt = Math.min(50, ts - lastTime);
      lastTime = ts;

      if (targetRotation) {
        const dLon = ((targetRotation[0] - rotation[0] + 540) % 360) - 180;
        const dLat = targetRotation[1] - rotation[1];
        rotation[0] += dLon * 0.12;
        rotation[1] += dLat * 0.12;
        if (Math.abs(dLon) < 0.25 && Math.abs(dLat) < 0.25) {
          rotation[0] = targetRotation[0];
          rotation[1] = targetRotation[1];
          targetRotation = null;
        }
        render();
      } else if (!isDragging && !isHoveringPin) {
        rotation[0] = (rotation[0] + dt * 0.006) % 360;
        render();
      }

      rafId = requestAnimationFrame(animate);
    }

    function focusCountry(lon, lat) {
      targetRotation = [-lon, Math.max(-60, Math.min(60, -lat)), 0];
    }

    globeFocusByCode = function (code) {
      if (!code || !centroidsCache) return;
      const coords = centroidsCache[String(code).toUpperCase()];
      if (coords) {
        focusCountry(coords[0], coords[1]);
      }
    };

    // Pointer drag to rotate the globe
    svg.addEventListener('pointerdown', function (ev) {
      if (ev.button !== 0 && ev.pointerType === 'mouse') return;
      isDragging = true;
      targetRotation = null;
      dragStart = [ev.clientX, ev.clientY];
      rotationStart = [rotation[0], rotation[1]];
      svg.classList.add('is-dragging');
      if (svg.setPointerCapture) {
        try {
          svg.setPointerCapture(ev.pointerId);
        } catch (e) {}
      }
    });

    svg.addEventListener('pointermove', function (ev) {
      if (!isDragging || !dragStart) return;
      const dx = ev.clientX - dragStart[0];
      const dy = ev.clientY - dragStart[1];
      const sensitivity = 0.45;
      rotation[0] = rotationStart[0] + dx * sensitivity;
      rotation[1] = Math.max(
        -70,
        Math.min(70, rotationStart[1] - dy * sensitivity)
      );
      render();
    });

    function endDrag(ev) {
      if (!isDragging) return;
      isDragging = false;
      dragStart = null;
      svg.classList.remove('is-dragging');
      if (svg.releasePointerCapture && ev && ev.pointerId !== undefined) {
        try {
          svg.releasePointerCapture(ev.pointerId);
        } catch (e) {}
      }
    }

    svg.addEventListener('pointerup', endDrag);
    svg.addEventListener('pointercancel', endDrag);

    function renderCountryChips(pins) {
      if (!countriesEl) return;
      countriesEl.replaceChildren();
      if (!pins.length) return;

      pins.slice(0, 4).forEach(function (pin) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'visitor-globe__chip';
        btn.title = `Focus ${pin.name}`;
        btn.textContent = `${pin.flag ? pin.flag + ' ' : ''}${pin.code} · ${pin.count.toLocaleString()}`;
        btn.addEventListener('click', function () {
          focusCountry(pin.lon, pin.lat);
        });
        countriesEl.appendChild(btn);
      });
    }

    async function loadAll() {
      try {
        const [landRes, centroidsRes, statsRes] = await Promise.all([
          fetch(`${baseUrl}/assets/maps/world-land.geojson`),
          fetch(`${baseUrl}/assets/maps/visitor-country-centroids.json`),
          fetch(`${ORIGIN}/api/public/site/${DOMAIN}`, { cache: 'no-store' })
        ]);

        if (landRes.ok) {
          landData = await landRes.json();
        }

        if (centroidsRes.ok && statsRes.ok) {
          const [centroids, stats] = await Promise.all([
            centroidsRes.json(),
            statsRes.json()
          ]);
          centroidsCache = centroids;

          const countries = Array.isArray(stats.countries)
            ? stats.countries
            : [];

          visitorPins = countries
            .map(function (c) {
              const coords = centroids[c.country_code];
              if (!coords) return null;
              const count = Number(c.count) || 0;
              return {
                code: c.country_code,
                name: c.country_name || c.country_code,
                flag: c.country_flag || '',
                count: count,
                lon: coords[0],
                lat: coords[1],
                radius: Math.min(8, 3.6 + Math.sqrt(count) * 0.7)
              };
            })
            .filter(Boolean)
            .sort(function (a, b) {
              return b.count - a.count;
            });

          rebuildPinNodes();
          renderCountryChips(visitorPins);

          const visits = Number(stats.total_visits) || 0;
          const online = Number(stats.online_now) || 0;
          const countryCount = countries.length;

          if (hitsValueEl) {
            hitsValueEl.textContent = visits.toLocaleString();
          }

          if (summaryEl) {
            const parts = [
              `${countryCount} ${countryCount === 1 ? 'country' : 'countries'}`
            ];
            if (online > 0) {
              parts.unshift(`${online} online`);
            }
            summaryEl.textContent = parts.join(' · ');
          }
        } else if (summaryEl) {
          summaryEl.textContent = 'Visit counts are temporarily unavailable.';
        }
      } catch (err) {
        if (summaryEl) {
          summaryEl.textContent = 'Visit counts are temporarily unavailable.';
        }
      }

      render();
      if (!rafId) {
        rafId = requestAnimationFrame(animate);
      }
    }

    // Start rendering and auto-rotation immediately while data fetches
    render();
    rafId = requestAnimationFrame(animate);
    trackVisit().finally(loadAll);
  }

  function initLiveTraffic() {
    const root = document.querySelector('.live-traffic');
    if (!root) return;

    const listEl = root.querySelector('.live-traffic__list');
    if (!listEl) return;

    const siteId = root.dataset.siteId || SITE_ID;
    const domain = root.dataset.domain || DOMAIN;
    const baseUrl = (root.dataset.baseurl || '').replace(/\/$/, '');
    const maxRows = Math.max(1, parseInt(root.dataset.rows || '10', 10) || 10);
    const pollMs = Math.max(3000, parseInt(root.dataset.poll || '5000', 10) || 5000);

    let visits = [];
    let seenIds = null;
    let pollTimer = null;

    function formatRelativeTime(createdAt, fallback) {
      if (createdAt) {
        const ts = Date.parse(createdAt);
        if (!Number.isNaN(ts)) {
          const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
          if (diffSec < 10) return 'now';
          if (diffSec < 60) return `${diffSec}s`;
          const diffMin = Math.floor(diffSec / 60);
          if (diffMin < 60) return `${diffMin}m`;
          const diffHr = Math.floor(diffMin / 60);
          if (diffHr < 24) return `${diffHr}h`;
          const diffDay = Math.floor(diffHr / 24);
          return `${diffDay}d`;
        }
      }
      return fallback || '';
    }

    function formatPath(landingPage) {
      if (!landingPage || landingPage === '/') return 'Home';
      let p = landingPage;
      try {
        p = decodeURIComponent(p);
      } catch (e) {}
      if (p.length > 1 && p.endsWith('/')) {
        p = p.slice(0, -1);
      }
      return p;
    }

    function formatReferrer(ref) {
      if (!ref || ref === 'direct') return 'Direct';
      try {
        const u = new URL(ref);
        return u.hostname.replace(/^www\./, '');
      } catch (e) {
        return String(ref).replace(/^https?:\/\/(www\.)?/, '').split('/')[0] || 'Direct';
      }
    }

    function buildRow(visit, isNew) {
      const li = document.createElement('li');
      li.className = isNew ? 'live-traffic__item is-new' : 'live-traffic__item';
      if (visit.id) li.dataset.visitId = visit.id;

      const countryName = visit.country_name || visit.country_code || 'Unknown';
      const flag = visit.country_flag || '🌐';
      const pathLabel = formatPath(visit.landing_page);
      const refLabel = formatReferrer(visit.referrer);
      const agentParts = [visit.browser, visit.os].filter(Boolean).join(' / ');
      const tooltipParts = [countryName, pathLabel, `via ${refLabel}`];
      if (agentParts) tooltipParts.push(agentParts);
      li.title = tooltipParts.join(' · ');

      const topRow = document.createElement('div');
      topRow.className = 'live-traffic__row-top';

      const countryBtn = document.createElement('button');
      countryBtn.type = 'button';
      countryBtn.className = 'live-traffic__country';
      countryBtn.textContent = `${flag} ${countryName}`;
      if (visit.country_code) {
        countryBtn.addEventListener('click', function () {
          if (globeFocusByCode) globeFocusByCode(visit.country_code);
        });
      }

      const timeEl = document.createElement('span');
      timeEl.className = 'live-traffic__time';
      if (visit.created_at) timeEl.dataset.createdAt = visit.created_at;
      if (visit.relative_time) timeEl.dataset.fallbackTime = visit.relative_time;
      timeEl.textContent = formatRelativeTime(visit.created_at, visit.relative_time);

      topRow.appendChild(countryBtn);
      topRow.appendChild(timeEl);

      const subRow = document.createElement('div');
      subRow.className = 'live-traffic__row-sub';

      const isSameHost =
        !visit.host ||
        visit.host === location.host ||
        visit.host === domain;

      if (
        isSameHost &&
        typeof visit.landing_page === 'string' &&
        visit.landing_page.startsWith('/')
      ) {
        const link = document.createElement('a');
        link.className = 'live-traffic__page';
        link.href = `${baseUrl}${visit.landing_page}`;
        link.textContent = pathLabel;
        subRow.appendChild(link);
      } else {
        const pageSpan = document.createElement('span');
        pageSpan.className = 'live-traffic__page';
        pageSpan.textContent = pathLabel;
        subRow.appendChild(pageSpan);
      }

      const sep = document.createElement('span');
      sep.className = 'live-traffic__sep';
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = '·';

      const refSpan = document.createElement('span');
      refSpan.className = 'live-traffic__ref';
      refSpan.textContent = refLabel;

      subRow.appendChild(sep);
      subRow.appendChild(refSpan);

      li.appendChild(topRow);
      li.appendChild(subRow);
      return li;
    }

    function renderEmpty(message) {
      listEl.replaceChildren();
      const li = document.createElement('li');
      li.className = 'live-traffic__empty';
      li.textContent = message;
      listEl.appendChild(li);
    }

    function renderList(newIdSet) {
      if (!visits.length) {
        renderEmpty('Waiting for visitors…');
        return;
      }
      const frag = document.createDocumentFragment();
      visits.slice(0, maxRows).forEach(function (v) {
        frag.appendChild(buildRow(v, Boolean(newIdSet && v.id && newIdSet.has(v.id))));
      });
      listEl.replaceChildren(frag);
    }

    function prependVisit(visit) {
      if (!visit) return;
      if (visit.id && visits.some(function (v) { return v.id === visit.id; })) {
        return;
      }
      visits.unshift(visit);
      if (visits.length > maxRows) visits.length = maxRows;
      if (seenIds && visit.id) seenIds.add(visit.id);

      const emptyNode = listEl.querySelector('.live-traffic__empty');
      if (emptyNode) emptyNode.remove();

      const row = buildRow(visit, true);
      listEl.insertBefore(row, listEl.firstChild);
      while (listEl.children.length > maxRows) {
        listEl.removeChild(listEl.lastChild);
      }
    }

    function refreshTimestamps() {
      const nodes = listEl.querySelectorAll('.live-traffic__time[data-created-at]');
      nodes.forEach(function (el) {
        el.textContent = formatRelativeTime(
          el.dataset.createdAt,
          el.dataset.fallbackTime
        );
      });
    }

    function fetchSnapshot() {
      return fetch(
        `${ORIGIN}/api/widget/traffic/${siteId}?limit=${maxRows}&include_bots=1`,
        { cache: 'no-store' }
      )
        .then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.json();
        })
        .then(function (d) {
          const arr = Array.isArray(d.visits) ? d.visits : [];
          const newIds = new Set();
          if (seenIds !== null) {
            arr.forEach(function (v) {
              if (v.id && !seenIds.has(v.id)) newIds.add(v.id);
            });
          }
          seenIds = new Set(
            arr.map(function (v) { return v.id; }).filter(Boolean)
          );
          visits = arr;
          renderList(newIds);
        })
        .catch(function () {
          if (!visits.length) {
            renderEmpty('Live feed unavailable.');
          }
        });
    }

    function startPolling() {
      if (pollTimer) return;
      pollTimer = setInterval(function () {
        if (!document.hidden) fetchSnapshot();
      }, pollMs);
    }

    function startSSE() {
      if (typeof EventSource === 'undefined') {
        startPolling();
        return;
      }
      try {
        const es = new EventSource(
          `${ORIGIN}/api/sse/traffic/${siteId}?include_bots=1&limit=${maxRows}`
        );
        es.addEventListener('snapshot', function (ev) {
          try {
            const d = JSON.parse(ev.data);
            const arr = Array.isArray(d.visits) ? d.visits : [];
            seenIds = new Set(
              arr.map(function (v) { return v.id; }).filter(Boolean)
            );
            visits = arr;
            renderList(null);
          } catch (e) {}
        });
        es.addEventListener('visit', function (ev) {
          try {
            const v = JSON.parse(ev.data);
            prependVisit(v);
          } catch (e) {}
        });
        es.onerror = function () {
          try {
            es.close();
          } catch (e) {}
          startPolling();
        };
      } catch (e) {
        startPolling();
      }
    }

    setInterval(refreshTimestamps, 30000);
    trackVisit().finally(function () {
      fetchSnapshot().then(startSSE);
    });
  }

  function initAll() {
    initGlobe();
    initLiveTraffic();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll, { once: true });
  } else {
    initAll();
  }
})();
