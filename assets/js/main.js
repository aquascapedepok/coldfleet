document.addEventListener('DOMContentLoaded', () => {
  // Mobile Sidebar Toggle
  const toggleBtn = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('coldSidebar');
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('show');
    });
  }

  // Live Clock
  const clockEl = document.getElementById('liveClock');
  if (clockEl) {
    setInterval(() => {
      const now = new Date();
      clockEl.textContent = now.toLocaleTimeString('id-ID', { hour12: false }) + ' WIB';
    }, 1000);
  }

  // 1. Leaflet Interactive Fleet Map
  const mapContainer = document.getElementById('fleetLiveMap');
  if (mapContainer && typeof L !== 'undefined') {
    const map = L.map('fleetLiveMap').setView([-6.2297, 106.8295], 11);
    /* L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
	  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
	  subdomains: 'abcd',
	  maxZoom: 19
	}).addTo(map);
	*/
	L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
	  attribution: '&copy; OpenStreetMap contributors',
	  maxZoom: 19
	}).addTo(map);

    // Reefer Truck Marker
    const trucks = [
      { id: 'TRK-801', name: 'Thermo King V-500 (Vaksin Bio Farma)', lat: -6.2088, lng: 106.8456, temp: '-21.4°C', status: 'Reefer Optimal' },
      { id: 'TRK-802', name: 'Carrier Transicold (Dairy & Meat)', lat: -6.2412, lng: 106.8123, temp: '+2.8°C', status: 'Reefer Optimal' },
      { id: 'TRK-805', name: 'Mitsu Diesel Reefer (Fresh Salmon)', lat: -6.1754, lng: 106.8272, temp: '+6.1°C', status: 'Door Open' }
    ];
    trucks.forEach(t => {
      const marker = L.marker([t.lat, t.lng]).addTo(map);
      marker.bindPopup(`<b>${t.id}</b><br>${t.name}<br><b>Cargo Temperature:</b> <span style="color:#0284c7;font-weight:bold;">${t.temp}</span><br>Status: ${t.status}`);
    });

    // Road-following route for TRK-801 (Marunda → JORR → BSD), drawn as a
    // static polyline that follows the toll-road corridor instead of a
    // straight diagonal across the city blocks.
    const routePoints = [
      [-6.1095, 106.9433], [-6.1240, 106.9390], [-6.1430, 106.9340],
      [-6.1620, 106.9290], [-6.1790, 106.9210], [-6.1930, 106.9080],
      [-6.2070, 106.8930], [-6.2220, 106.8810], [-6.2380, 106.8760],
      [-6.2560, 106.8730], [-6.2730, 106.8640], [-6.2880, 106.8500],
      [-6.2960, 106.8320], [-6.2980, 106.8100], [-6.2940, 106.7880],
      [-6.2900, 106.7640], [-6.2880, 106.7380], [-6.2890, 106.7120],
      [-6.2920, 106.6880], [-6.2960, 106.6650]
    ];
    L.polyline(routePoints, { color: '#0284c7', weight: 4, opacity: 0.85 }).addTo(map);
    L.marker(routePoints[0]).addTo(map).bindPopup('<b>Marunda Warehouse</b><br>Departure hub');
    L.marker(routePoints[routePoints.length - 1]).addTo(map).bindPopup('<b>BSD Retail</b><br>Destination');
  }

  // Kanban badge sync: badge text always equals the number of cards shown.
  document.querySelectorAll('[data-kanban-col]').forEach(col => {
    const badge = col.querySelector('.js-card-count');
    if (badge) badge.textContent = col.querySelectorAll('.shipment-card').length;
  });

  // 2. ApexCharts: Temperature Stability Multi-Zone
  const chartEl = document.querySelector("#tempStabilityChart");
  if (chartEl && typeof ApexCharts !== 'undefined') {
    // Realistic sensor traces: smooth compressor cycles with ±0.5–1.5°C
    // swings instead of near-flat lines. Each zone gets its own axis so the
    // fluctuation stays visible and honestly scaled.
    const frozenData = [-20.6, -21.2, -20.3, -19.6, -20.8, -21.4, -20.9, -19.9, -20.7, -21.1, -20.2, -20.5];
    const chilledData = [2.6, 3.4, 2.9, 3.8, 3.1, 2.4, 3.0, 3.6, 2.8, 3.3, 2.7, 3.0];
    const tempChart = new ApexCharts(chartEl, {
      series: [
        { name: 'Zone 1: Frozen Compartment (-20°C Target)', data: frozenData },
        { name: 'Zone 2: Chilled Compartment (+3°C Target)', data: chilledData }
      ],
      chart: {
        type: 'line',
        height: 290,
        toolbar: { show: false },
        animations: { enabled: true, easing: 'easeinout', speed: 600 }
      },
      stroke: { curve: 'smooth', width: 2.5 },
      markers: { size: 3 },
      colors: ['#0ea5e9', '#f59e0b'],
      xaxis: { categories: ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'] },
      yaxis: [
        {
          min: -23, max: -17, tickAmount: 6,
          title: { text: 'Frozen Zone (°C)' },
          labels: { formatter: val => val.toFixed(0) + '°C' }
        },
        {
          opposite: true, min: 0, max: 6, tickAmount: 6,
          title: { text: 'Chilled Zone (°C)' },
          labels: { formatter: val => val.toFixed(0) + '°C' }
        }
      ],
      tooltip: { theme: 'light', y: { formatter: val => `${val}°C` } }
    });
    tempChart.render();

    // Gentle live drift so the trace behaves like a real sensor feed.
    setInterval(() => {
      const drift = (last, base, spread) => {
        const next = last + (Math.random() - 0.5) * 0.8 + (base - last) * 0.15;
        return Math.round(Math.max(base - spread, Math.min(base + spread, next)) * 10) / 10;
      };
      frozenData.push(drift(frozenData[frozenData.length - 1], -20.5, 1.2)); frozenData.shift();
      chilledData.push(drift(chilledData[chilledData.length - 1], 3.0, 1.0)); chilledData.shift();
      tempChart.updateSeries([
        { name: 'Zone 1: Frozen Compartment (-20°C Target)', data: frozenData },
        { name: 'Zone 2: Chilled Compartment (+3°C Target)', data: chilledData }
      ]);
    }, 4000);
  }
});
