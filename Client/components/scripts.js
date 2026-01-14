// Mock Data Store
let MOCK_ALERTS = [
    { id: '1', ip: '192.168.1.105', type: 'Brute Force', hits: 42, severity: 'CRITICAL' },
    { id: '2', ip: '45.122.3.14', type: 'Port Scanning', hits: 12, severity: 'WARNING' },
    { id: '3', ip: '103.4.22.189', type: 'Malicious Host', hits: 5, severity: 'CRITICAL' },
    { id: '4', ip: '172.16.254.1', type: 'Geo-Anomaly', hits: 1, severity: 'LOW' },
    { id: '5', ip: '8.8.4.4', type: 'DNS Tunneling', hits: 88, severity: 'WARNING' },
];

// Navigation Logic
function navigateTo(pageId) {
    // Toggle Pages
    document.querySelectorAll('.page-content').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + pageId).classList.add('active');

    // Toggle Nav Links
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.getElementById('nav-' + pageId).classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Rendering Logic
function renderAlerts() {
    const tbody = document.getElementById('alerts-body');
    if (!tbody) return;
    tbody.innerHTML = MOCK_ALERTS.map(alert => {
        let dotColor = 'bg-gray-300';
        let badgeStyle = 'text-gray-600 border-gray-100 bg-gray-50';

        if (alert.severity === 'CRITICAL') {
            dotColor = 'bg-red-600';
            badgeStyle = 'text-red-600 border-red-100 bg-red-50';
        } else if (alert.severity === 'WARNING') {
            dotColor = 'bg-yellow-400';
            badgeStyle = 'text-yellow-600 border-yellow-100 bg-yellow-50';
        }

        return `
      <tr class="hover:bg-gray-50 transition-colors group">
        <td class="px-6 py-4 text-sm font-medium text-gray-900 font-mono">${alert.ip}</td>
        <td class="px-6 py-4 text-sm text-gray-600">${alert.type}</td>
        <td class="px-6 py-4 text-sm text-gray-600 text-center">${alert.hits}</td>
        <td class="px-6 py-4 text-sm font-medium">
          <div class="flex items-center">
            <span class="status-dot ${dotColor}"></span>
            <span class="text-[10px] px-2 py-0.5 rounded-full border ${badgeStyle}">
              ${alert.severity}
            </span>
          </div>
        </td>
        <td class="px-6 py-4 text-sm text-right">
          <button onclick="viewDetails('${alert.id}', '${alert.ip}')" class="text-blue-600 hover:text-blue-800 font-medium text-xs underline underline-offset-4 decoration-blue-200 hover:decoration-blue-800 transition-all active:scale-95">
            View Details
          </button>
        </td>
      </tr>
    `;
    }).join('');
}

// Action Handlers
function viewDetails(id, ip) {
    // Simulation of a details view
    const modalHtml = `
    <div id="temp-modal" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm">
      <div class="bg-white max-w-md w-full p-8 rounded-2xl shadow-2xl animate-fadeIn">
        <h3 class="text-lg font-bold mb-4">Inspection: ${ip}</h3>
        <div class="space-y-3 text-sm text-gray-600 mb-6">
          <div class="flex justify-between"><span>Origin:</span> <span class="font-medium text-black">Sofia, Bulgaria</span></div>
          <div class="flex justify-between"><span>ASN:</span> <span class="font-medium text-black">AS12345 (SecureNet)</span></div>
          <div class="flex justify-between"><span>First Seen:</span> <span class="font-medium text-black">2025-01-12</span></div>
          <div class="flex justify-between"><span>Threat Score:</span> <span class="font-bold text-red-600">92/100</span></div>
        </div>
        <button onclick="document.getElementById('temp-modal').remove()" class="w-full bg-black text-white py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-gray-800 transition-all">Close Entry</button>
      </div>
    </div>
  `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

function handleExport() {
    const btn = document.getElementById('export-btn');
    if (!btn) return;
    const originalText = btn.innerText;
    btn.innerText = 'PREPARING...';
    btn.disabled = true;
    btn.classList.add('opacity-50');

    setTimeout(() => {
        btn.innerText = 'DOWNLOADING...';
        setTimeout(() => {
            btn.innerText = 'SUCCESS';
            btn.classList.remove('bg-black');
            btn.classList.add('bg-green-600');
            setTimeout(() => {
                btn.innerText = originalText;
                btn.disabled = false;
                btn.classList.remove('opacity-50', 'bg-green-600');
                btn.classList.add('bg-black');
            }, 2000);
        }, 1000);
    }, 1000);
}

function loadMore() {
    const btn = document.getElementById('load-more-btn');
    if (!btn) return;
    btn.innerHTML = '<span>Processing...</span>';

    setTimeout(() => {
        const extraData = [
            { id: '6', ip: '185.22.14.9', type: 'DDoS Participant', hits: 1402, severity: 'CRITICAL' },
            { id: '7', ip: '92.10.44.2', type: 'Suspicious User Agent', hits: 3, severity: 'LOW' }
        ];
        MOCK_ALERTS = [...MOCK_ALERTS, ...extraData];
        renderAlerts();
        btn.innerHTML = '<span>No more records</span>';
        btn.disabled = true;
    }, 800);
}

// Initialize
window.onload = renderAlerts;
