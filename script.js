/**
 * PulseBoard – Vanilla JavaScript Analytics Dashboard
 * Zero external libraries or frameworks. Pure ES6+ DOM APIs, CSS, and SVG.
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. Sample Data Source (JavaScript Arrays & Objects)
  // =========================================================================
  const REFERENCE_DATE = new Date('2026-12-14T12:00:00');

  const initialTransactions = [
    { id: 'TXN-9481', customer: 'Marcus Vance', email: 'm.vance@northstar.io', product: 'Pulse Pro Annual', amount: 1490.00, status: 'Completed', date: '2026-12-14', method: 'Visa •••• 4242', region: 'North America' },
    { id: 'TXN-9480', customer: 'Sora Takahashi', email: 'sora@kurokawa.jp', product: 'Enterprise Seat Pack', amount: 3200.00, status: 'Completed', date: '2026-12-14', method: 'Wire Transfer', region: 'Asia Pacific' },
    { id: 'TXN-9479', customer: 'Clara Lindqvist', email: 'clara@nordicpay.se', product: 'Analytics API Add-on', amount: 480.00, status: 'Pending', date: '2026-12-14', method: 'Mastercard •••• 8819', region: 'Europe' },
    { id: 'TXN-9478', customer: 'Devon Brooks', email: 'dbrooks@harborlabs.co', product: 'Team Workspace Plan', amount: 790.00, status: 'Completed', date: '2026-12-13', method: 'Amex •••• 1004', region: 'North America' },
    { id: 'TXN-9477', customer: 'Amara Okafor', email: 'amara@vervecloud.ng', product: 'Pulse Pro Annual', amount: 1490.00, status: 'Completed', date: '2026-12-12', method: 'Stripe Link', region: 'EMEA' },
    { id: 'TXN-9476', customer: 'Julian Mercer', email: 'j.mercer@apexgrid.com', product: 'Custom Data Export', amount: 295.00, status: 'Cancelled', date: '2026-12-11', method: 'Visa •••• 9102', region: 'North America' },
    { id: 'TXN-9475', customer: 'Nadia Kowalski', email: 'nadia@veloce.pl', product: 'Enterprise Seat Pack', amount: 3200.00, status: 'Completed', date: '2026-12-10', method: 'SEPA Direct', region: 'Europe' },
    { id: 'TXN-9474', customer: 'Liam Gallagher', email: 'liam@celticops.ie', product: 'Team Workspace Plan', amount: 790.00, status: 'Pending', date: '2026-12-09', method: 'Mastercard •••• 3310', region: 'Europe' },
    { id: 'TXN-9473', customer: 'Priya Nair', email: 'priya@solaris.in', product: 'Analytics API Add-on', amount: 480.00, status: 'Completed', date: '2026-12-08', method: 'Visa •••• 5521', region: 'Asia Pacific' },
    { id: 'TXN-9472', customer: 'Mateo Silva', email: 'mateo@andesdata.cl', product: 'Pulse Pro Annual', amount: 1490.00, status: 'Completed', date: '2026-12-04', method: 'Amex •••• 7740', region: 'Latin America' },
    { id: 'TXN-9471', customer: 'Hannah Abbott', email: 'hannah@brightleaf.uk', product: 'Custom Data Export', amount: 295.00, status: 'Completed', date: '2026-11-29', method: 'Visa •••• 2298', region: 'Europe' },
    { id: 'TXN-9470', customer: 'Owen Chen', email: 'owen@pacificscale.sg', product: 'Enterprise Seat Pack', amount: 3200.00, status: 'Completed', date: '2026-11-22', method: 'Wire Transfer', region: 'Asia Pacific' },
    { id: 'TXN-9469', customer: 'Elena Rostova', email: 'elena@balticai.ee', product: 'Team Workspace Plan', amount: 790.00, status: 'Cancelled', date: '2026-11-18', method: 'Mastercard •••• 6140', region: 'Europe' },
    { id: 'TXN-9468', customer: 'Noah Patel', email: 'noah@finchworks.ca', product: 'Pulse Pro Annual', amount: 1490.00, status: 'Completed', date: '2026-11-05', method: 'Visa •••• 1189', region: 'North America' },
    { id: 'TXN-9467', customer: 'Sofia Morales', email: 'sofia@lumina.mx', product: 'Analytics API Add-on', amount: 480.00, status: 'Completed', date: '2026-10-21', method: 'Amex •••• 4401', region: 'Latin America' },
    { id: 'TXN-9466', customer: 'Lucas Meyer', email: 'lucas@rheinwerk.de', product: 'Enterprise Seat Pack', amount: 3200.00, status: 'Pending', date: '2026-10-08', method: 'SEPA Direct', region: 'Europe' }
  ];

  const samplePool = [
    { customer: 'Aria Montgomery', email: 'aria@oakridge.io', product: 'Pulse Pro Annual', amount: 1490.00, status: 'Completed', method: 'Visa •••• 6821', region: 'North America' },
    { customer: 'Kenji Sato', email: 'kenji@tokyoedge.jp', product: 'Enterprise Seat Pack', amount: 3200.00, status: 'Completed', method: 'Wire Transfer', region: 'Asia Pacific' },
    { customer: 'Freya Lindholm', email: 'freya@fjordtech.no', product: 'Team Workspace Plan', amount: 790.00, status: 'Pending', method: 'Mastercard •••• 9043', region: 'Europe' },
    { customer: 'Tariq Al-Mansoor', email: 'tariq@oasiscloud.ae', product: 'Analytics API Add-on', amount: 480.00, status: 'Completed', method: 'Amex •••• 3112', region: 'EMEA' }
  ];

  const jsConcepts = [
    {
      title: 'DOM Manipulation',
      desc: 'Build and update UI fragments dynamically using document.createElement, textContent, and DocumentFragment.',
      code: `const row = document.createElement('tr');
const cell = document.createElement('td');
cell.textContent = txn.customer;
row.appendChild(cell);
tbody.appendChild(row);`
    },
    {
      title: 'Event Listeners',
      desc: 'Respond to user input in real time without page reloads using input, click, and keydown listeners.',
      code: `searchInput.addEventListener('input', (e) => {
  state.search = e.target.value.trim().toLowerCase();
  state.page = 1;
  renderDashboard();
});`
    },
    {
      title: 'Array Methods (filter, map, sort, reduce)',
      desc: 'Transform raw transaction arrays into filtered datasets, sorted tables, and aggregated revenue totals.',
      code: `const completedTotal = transactions
  .filter(t => t.status === 'Completed')
  .reduce((sum, t) => sum + t.amount, 0);`
    },
    {
      title: 'Conditional Rendering',
      desc: 'Render status badges, empty states, and trend indicators based on live application state.',
      code: `const badgeClass = txn.status === 'Completed'
  ? 'status-completed'
  : txn.status === 'Pending' ? 'status-pending' : 'status-cancelled';`
    },
    {
      title: 'Event Delegation',
      desc: 'Attach a single listener to a parent container to handle clicks on dynamically rendered table buttons.',
      code: `tableBody.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action="view"]');
  if (!btn) return;
  openTransactionModal(btn.dataset.id);
});`
    }
  ];

  // =========================================================================
  // 2. Application State
  // =========================================================================
  const state = {
    transactions: [...initialTransactions],
    dateRange: 'all', // 'today' | '7d' | '30d' | 'all'
    statusFilter: 'All', // 'All' | 'Completed' | 'Pending' | 'Cancelled'
    searchQuery: '',
    sortField: 'date', // 'date' | 'amount' | 'customer'
    sortDirection: 'desc', // 'asc' | 'desc'
    currentPage: 1,
    pageSize: 6,
    theme: 'dark',
    activeNav: 'overview',
    sampleIndex: 0
  };

  // =========================================================================
  // 3. DOM References
  // =========================================================================
  const dom = {
    sidebar: document.getElementById('sidebar'),
    sidebarBackdrop: document.getElementById('sidebarBackdrop'),
    sidebarCollapseBtn: document.getElementById('sidebarCollapseBtn'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    navList: document.getElementById('navList'),
    globalSearch: document.getElementById('globalSearch'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeIconMoon: document.getElementById('themeIconMoon'),
    themeIconSun: document.getElementById('themeIconSun'),
    addSampleBtn: document.getElementById('addSampleBtn'),
    dateFilterGroup: document.getElementById('dateFilterGroup'),
    kpiRevenue: document.getElementById('kpiRevenue'),
    kpiOrders: document.getElementById('kpiOrders'),
    kpiCustomers: document.getElementById('kpiCustomers'),
    kpiConversion: document.getElementById('kpiConversion'),
    kpiRevenueTrend: document.getElementById('kpiRevenueTrend'),
    kpiOrdersTrend: document.getElementById('kpiOrdersTrend'),
    kpiCustomersTrend: document.getElementById('kpiCustomersTrend'),
    kpiConversionTrend: document.getElementById('kpiConversionTrend'),
    salesChartSvg: document.getElementById('salesChartSvg'),
    chartTooltip: document.getElementById('chartTooltip'),
    chartSummaryStrip: document.getElementById('chartSummaryStrip'),
    topProductsList: document.getElementById('topProductsList'),
    recentTransactionsList: document.getElementById('recentTransactionsList'),
    categoryFilterGroup: document.getElementById('categoryFilterGroup'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    recordCountLabel: document.getElementById('recordCountLabel'),
    tableHead: document.getElementById('tableHead'),
    transactionsBody: document.getElementById('transactionsBody'),
    emptyState: document.getElementById('emptyState'),
    paginationInfo: document.getElementById('paginationInfo'),
    paginationControls: document.getElementById('paginationControls'),
    conceptsGrid: document.getElementById('conceptsGrid'),
    modalBackdrop: document.getElementById('modalBackdrop'),
    modalBody: document.getElementById('modalBody'),
    modalCloseBtn: document.getElementById('modalCloseBtn'),
    modalDismissBtn: document.getElementById('modalDismissBtn'),
    modalCycleStatusBtn: document.getElementById('modalCycleStatusBtn'),
    toastContainer: document.getElementById('toastContainer'),
    navTxnBadge: document.getElementById('navTxnBadge')
  };

  let activeModalTxnId = null;

  // =========================================================================
  // 4. Utility Helpers
  // =========================================================================
  function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(value);
  }

  function formatCompactCurrency(value) {
    if (value >= 1000) {
      return '$' + (value / 1000).toFixed(1) + 'k';
    }
    return '$' + Math.round(value);
  }

  function daysBetween(dateStr) {
    const target = new Date(dateStr + 'T12:00:00');
    const diffMs = REFERENCE_DATE - target;
    return Math.floor(diffMs / (1000 * 60 * 60 * 24));
  }

  function isWithinDateRange(dateStr, range) {
    const diff = daysBetween(dateStr);
    if (range === 'today') return diff <= 0;
    if (range === '7d') return diff <= 7;
    if (range === '30d') return diff <= 30;
    return true;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, variant = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast is-${variant}`;
    toast.setAttribute('role', 'status');

    const textSpan = document.createElement('span');
    textSpan.textContent = message;

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = '✕';
    closeBtn.setAttribute('aria-label', 'Dismiss notification');
    closeBtn.style.color = 'var(--text-muted)';
    closeBtn.addEventListener('click', () => toast.remove());

    toast.appendChild(textSpan);
    toast.appendChild(closeBtn);
    dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      if (toast.isConnected) toast.remove();
    }, 3400);
  }

  // =========================================================================
  // 5. Data Processing Pipeline (filter, sort, reduce)
  // =========================================================================
  function getDateFilteredTransactions() {
    return state.transactions.filter((txn) => isWithinDateRange(txn.date, state.dateRange));
  }

  function getTableFilteredTransactions() {
    const q = state.searchQuery.trim().toLowerCase();

    return getDateFilteredTransactions()
      .filter((txn) => {
        if (state.statusFilter !== 'All' && txn.status !== state.statusFilter) {
          return false;
        }
        if (!q) return true;
        return (
          txn.id.toLowerCase().includes(q) ||
          txn.customer.toLowerCase().includes(q) ||
          txn.product.toLowerCase().includes(q) ||
          txn.status.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        const dir = state.sortDirection === 'asc' ? 1 : -1;
        if (state.sortField === 'amount') {
          return (a.amount - b.amount) * dir;
        }
        if (state.sortField === 'customer') {
          return a.customer.localeCompare(b.customer) * dir;
        }
        return a.date.localeCompare(b.date) * dir;
      });
  }

  // =========================================================================
  // 6. Render Functions
  // =========================================================================
  function renderKPIs(dateScoped) {
    const completedTxns = dateScoped.filter((t) => t.status === 'Completed');
    const totalRevenue = completedTxns.reduce((sum, t) => sum + t.amount, 0);
    const totalOrders = dateScoped.length;
    const uniqueCustomers = new Set(dateScoped.map((t) => t.customer)).size;
    const conversionRate = totalOrders > 0 ? (completedTxns.length / totalOrders) * 100 : 0;

    dom.kpiRevenue.textContent = formatCurrency(totalRevenue);
    dom.kpiOrders.textContent = totalOrders.toLocaleString('en-US');
    dom.kpiCustomers.textContent = uniqueCustomers.toLocaleString('en-US');
    dom.kpiConversion.textContent = conversionRate.toFixed(1) + '%';

    const rangeTrends = {
      today: ['+14.2%', '+8.4%', '+6.1%', '+2.3%'],
      '7d': ['+18.6%', '+12.0%', '+9.4%', '+3.1%'],
      '30d': ['+24.8%', '+15.7%', '+11.2%', '+1.8%'],
      all: ['+31.4%', '+22.5%', '+19.0%', '+4.2%']
    };
    const [rT, oT, cT, convT] = rangeTrends[state.dateRange] || rangeTrends.all;
    dom.kpiRevenueTrend.textContent = rT;
    dom.kpiOrdersTrend.textContent = oT;
    dom.kpiCustomersTrend.textContent = cT;
    dom.kpiConversionTrend.textContent = convT;

    dom.navTxnBadge.textContent = String(state.transactions.length);
  }

  function renderSalesChart(dateScoped) {
    const svg = dom.salesChartSvg;
    svg.innerHTML = '';
    dom.chartTooltip.hidden = true;

    // Aggregate revenue by date using reduce()
    const grouped = dateScoped.reduce((acc, txn) => {
      const key = txn.date;
      if (!acc[key]) acc[key] = { date: key, revenue: 0, orders: 0 };
      if (txn.status !== 'Cancelled') {
        acc[key].revenue += txn.amount;
      }
      acc[key].orders += 1;
      return acc;
    }, {});

    const series = Object.values(grouped).sort((a, b) => a.date.localeCompare(b.date));

    const width = 680;
    const height = 240;
    const padLeft = 52;
    const padRight = 20;
    const padTop = 18;
    const padBottom = 34;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;

    // SVG Gradient Definition
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const grad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    grad.setAttribute('id', 'barGrad');
    grad.setAttribute('x1', '0');
    grad.setAttribute('y1', '0');
    grad.setAttribute('x2', '0');
    grad.setAttribute('y2', '1');

    const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('stop-color', '#3b82f6');
    const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
    stop2.setAttribute('offset', '100%');
    stop2.setAttribute('stop-color', '#8b5cf6');
    stop2.setAttribute('stop-opacity', '0.75');

    grad.appendChild(stop1);
    grad.appendChild(stop2);
    defs.appendChild(grad);
    svg.appendChild(defs);

    const maxRev = Math.max(...series.map((d) => d.revenue), 1000);
    const steps = 4;

    // Horizontal Grid Lines & Y Labels
    for (let i = 0; i <= steps; i++) {
      const y = padTop + (plotH / steps) * i;
      const val = maxRev - (maxRev / steps) * i;

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', String(padLeft));
      line.setAttribute('x2', String(width - padRight));
      line.setAttribute('y1', String(y));
      line.setAttribute('y2', String(y));
      line.setAttribute('class', 'chart-grid-line');
      svg.appendChild(line);

      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('x', String(padLeft - 8));
      label.setAttribute('y', String(y + 4));
      label.setAttribute('text-anchor', 'end');
      label.setAttribute('class', 'chart-axis-text');
      label.textContent = formatCompactCurrency(val);
      svg.appendChild(label);
    }

    if (series.length === 0) {
      const emptyText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      emptyText.setAttribute('x', String(width / 2));
      emptyText.setAttribute('y', String(height / 2));
      emptyText.setAttribute('text-anchor', 'middle');
      emptyText.setAttribute('class', 'chart-axis-text');
      emptyText.textContent = 'No sales data for selected range';
      svg.appendChild(emptyText);
      dom.chartSummaryStrip.innerHTML = '';
      return;
    }

    const slotW = plotW / series.length;
    const barW = Math.min(38, Math.max(14, slotW * 0.52));
    const linePoints = [];

    series.forEach((point, idx) => {
      const barH = Math.max(4, (point.revenue / maxRev) * plotH);
      const x = padLeft + idx * slotW + (slotW - barW) / 2;
      const y = padTop + plotH - barH;
      const cx = x + barW / 2;
      linePoints.push(`${cx},${y}`);

      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', String(x));
      rect.setAttribute('y', String(y));
      rect.setAttribute('width', String(barW));
      rect.setAttribute('height', String(barH));
      rect.setAttribute('rx', '5');
      rect.setAttribute('fill', 'url(#barGrad)');
      rect.setAttribute('class', 'chart-bar');

      rect.addEventListener('mouseenter', () => {
        const containerRect = svg.parentElement.getBoundingClientRect();
        const targetRect = rect.getBoundingClientRect();
        dom.chartTooltip.hidden = false;
        dom.chartTooltip.style.left = `${targetRect.left - containerRect.left + targetRect.width / 2}px`;
        dom.chartTooltip.style.top = `${targetRect.top - containerRect.top}px`;
        dom.chartTooltip.innerHTML = `
          <div class="chart-tooltip-title">${escapeHtml(point.date)} (${point.orders} ${point.orders === 1 ? 'order' : 'orders'})</div>
          <div class="chart-tooltip-value">${formatCurrency(point.revenue)}</div>
        `;
      });

      rect.addEventListener('mouseleave', () => {
        dom.chartTooltip.hidden = true;
      });

      svg.appendChild(rect);

      // X-axis label (show every label if <= 8, else thin out)
      if (series.length <= 8 || idx % 2 === 0 || idx === series.length - 1) {
        const xLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        xLabel.setAttribute('x', String(cx));
        xLabel.setAttribute('y', String(height - 10));
        xLabel.setAttribute('text-anchor', 'middle');
        xLabel.setAttribute('class', 'chart-axis-text');
        xLabel.textContent = point.date.slice(5); // MM-DD
        svg.appendChild(xLabel);
      }
    });

    // Trendline Overlay
    if (linePoints.length > 1) {
      const polyline = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      polyline.setAttribute('fill', 'none');
      polyline.setAttribute('stroke', '#a78bfa');
      polyline.setAttribute('stroke-width', '2');
      polyline.setAttribute('stroke-linecap', 'round');
      polyline.setAttribute('stroke-linejoin', 'round');
      polyline.setAttribute('points', linePoints.join(' '));
      polyline.style.pointerEvents = 'none';
      svg.appendChild(polyline);
    }

    // Chart Summary Strip
    const totalSeriesRev = series.reduce((sum, s) => sum + s.revenue, 0);
    const avgOrderVal = dateScoped.length ? totalSeriesRev / dateScoped.length : 0;
    const peakDay = series.reduce((best, cur) => (cur.revenue > best.revenue ? cur : best), series[0]);

    dom.chartSummaryStrip.innerHTML = `
      <div>
        <div class="chart-stat-label">Period Gross Volume</div>
        <div class="chart-stat-value tabular-nums">${formatCurrency(totalSeriesRev)}</div>
      </div>
      <div>
        <div class="chart-stat-label">Average Order Value</div>
        <div class="chart-stat-value tabular-nums">${formatCurrency(avgOrderVal)}</div>
      </div>
      <div>
        <div class="chart-stat-label">Peak Day (${escapeHtml(peakDay.date)})</div>
        <div class="chart-stat-value tabular-nums">${formatCurrency(peakDay.revenue)}</div>
      </div>
    `;
  }

  function renderInsights(dateScoped) {
    // Top-Performing Products via reduce()
    const productMap = dateScoped.reduce((acc, txn) => {
      if (txn.status === 'Cancelled') return acc;
      if (!acc[txn.product]) acc[txn.product] = { name: txn.product, revenue: 0, count: 0 };
      acc[txn.product].revenue += txn.amount;
      acc[txn.product].count += 1;
      return acc;
    }, {});

    const topProducts = Object.values(productMap)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 4);

    const maxProdRev = topProducts.length ? topProducts[0].revenue : 1;

    dom.topProductsList.innerHTML = topProducts.length
      ? topProducts
          .map((p) => {
            const pct = Math.round((p.revenue / maxProdRev) * 100);
            return `
              <div class="product-item">
                <div class="product-row">
                  <span class="product-name">${escapeHtml(p.name)}</span>
                  <span class="product-rev tabular-nums">${formatCurrency(p.revenue)}</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width: ${pct}%"></div>
                </div>
              </div>
            `;
          })
          .join('')
      : '<p class="card-subtitle">No active product revenue in this range.</p>';

    // Recent Transactions (top 3 sorted by date desc)
    const recent = [...dateScoped]
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 3);

    dom.recentTransactionsList.innerHTML = recent.length
      ? recent
          .map(
            (t) => `
            <button type="button" class="recent-item" data-action="view-detail" data-id="${escapeHtml(t.id)}">
              <div class="recent-left">
                <div class="recent-customer">${escapeHtml(t.customer)}</div>
                <div class="recent-product">${escapeHtml(t.product)} · ${escapeHtml(t.date)}</div>
              </div>
              <div class="recent-amount tabular-nums">${formatCurrency(t.amount)}</div>
            </button>
          `
          )
          .join('')
      : '<p class="card-subtitle">No recent transactions.</p>';
  }

  function renderTable() {
    const filtered = getTableFilteredTransactions();
    const totalRecords = filtered.length;
    dom.recordCountLabel.textContent = `${totalRecords} matching ${totalRecords === 1 ? 'record' : 'records'}`;

    const totalPages = Math.max(1, Math.ceil(totalRecords / state.pageSize));
    if (state.currentPage > totalPages) state.currentPage = totalPages;

    const startIdx = (state.currentPage - 1) * state.pageSize;
    const pageItems = filtered.slice(startIdx, startIdx + state.pageSize);

    dom.transactionsBody.innerHTML = '';

    if (pageItems.length === 0) {
      dom.emptyState.hidden = false;
    } else {
      dom.emptyState.hidden = true;
      const fragment = document.createDocumentFragment();

      pageItems.forEach((txn) => {
        const tr = document.createElement('tr');
        const statusClass =
          txn.status === 'Completed'
            ? 'status-completed'
            : txn.status === 'Pending'
            ? 'status-pending'
            : 'status-cancelled';

        tr.innerHTML = `
          <td class="cell-id">${escapeHtml(txn.id)}</td>
          <td>
            <div class="cell-customer">${escapeHtml(txn.customer)}</div>
            <div class="cell-email">${escapeHtml(txn.email)}</div>
          </td>
          <td>${escapeHtml(txn.product)}</td>
          <td class="cell-amount tabular-nums">${formatCurrency(txn.amount)}</td>
          <td><span class="status-badge ${statusClass}">${escapeHtml(txn.status)}</span></td>
          <td class="tabular-nums">${escapeHtml(txn.date)}</td>
          <td>
            <button type="button" class="btn-view-detail" data-action="view-detail" data-id="${escapeHtml(txn.id)}">
              View Details
            </button>
          </td>
        `;
        fragment.appendChild(tr);
      });

      dom.transactionsBody.appendChild(fragment);
    }

    // Update Sort Indicators
    dom.tableHead.querySelectorAll('.sort-btn').forEach((btn) => {
      const field = btn.dataset.sort;
      const isCurrent = field === state.sortField;
      btn.classList.toggle('is-sorted', isCurrent);
      const arrow = btn.querySelector('.sort-arrow');
      if (arrow) {
        arrow.textContent = isCurrent ? (state.sortDirection === 'asc' ? '↑' : '↓') : '↕';
      }
    });

    // Pagination Info & Buttons
    const endIdx = Math.min(startIdx + pageItems.length, totalRecords);
    dom.paginationInfo.textContent = totalRecords
      ? `Showing ${startIdx + 1}–${endIdx} of ${totalRecords}`
      : 'Showing 0 of 0';

    dom.paginationControls.innerHTML = '';
    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'page-btn';
    prevBtn.textContent = 'Prev';
    prevBtn.disabled = state.currentPage === 1;
    prevBtn.dataset.page = String(state.currentPage - 1);
    dom.paginationControls.appendChild(prevBtn);

    for (let p = 1; p <= totalPages; p++) {
      const pBtn = document.createElement('button');
      pBtn.type = 'button';
      pBtn.className = `page-btn ${p === state.currentPage ? 'is-active' : ''}`;
      pBtn.textContent = String(p);
      pBtn.dataset.page = String(p);
      dom.paginationControls.appendChild(pBtn);
    }

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'page-btn';
    nextBtn.textContent = 'Next';
    nextBtn.disabled = state.currentPage === totalPages;
    nextBtn.dataset.page = String(state.currentPage + 1);
    dom.paginationControls.appendChild(nextBtn);
  }

  function renderConceptsShowcase() {
    dom.conceptsGrid.innerHTML = jsConcepts
      .map(
        (item, index) => `
        <article class="concept-card">
          <div class="concept-head">
            <h3 class="concept-title">${escapeHtml(item.title)}</h3>
            <button type="button" class="btn-copy-code" data-copy-index="${index}">Copy Code</button>
          </div>
          <p class="concept-desc">${escapeHtml(item.desc)}</p>
          <pre class="code-block"><code>${escapeHtml(item.code)}</code></pre>
        </article>
      `
      )
      .join('');
  }

  function renderDashboard() {
    const dateScoped = getDateFilteredTransactions();
    renderKPIs(dateScoped);
    renderSalesChart(dateScoped);
    renderInsights(dateScoped);
    renderTable();
  }

  // =========================================================================
  // 7. Modal & Theme Management
  // =========================================================================
  function openTransactionModal(txnId) {
    const txn = state.transactions.find((t) => t.id === txnId);
    if (!txn) return;
    activeModalTxnId = txnId;

    const statusClass =
      txn.status === 'Completed'
        ? 'status-completed'
        : txn.status === 'Pending'
        ? 'status-pending'
        : 'status-cancelled';

    dom.modalBody.innerHTML = `
      <div class="detail-field">
        <span class="detail-label">Transaction ID</span>
        <span class="detail-value tabular-nums">${escapeHtml(txn.id)}</span>
      </div>
      <div class="detail-field">
        <span class="detail-label">Status</span>
        <span class="detail-value"><span class="status-badge ${statusClass}">${escapeHtml(txn.status)}</span></span>
      </div>
      <div class="detail-field">
        <span class="detail-label">Customer</span>
        <span class="detail-value">${escapeHtml(txn.customer)}</span>
      </div>
      <div class="detail-field">
        <span class="detail-label">Email</span>
        <span class="detail-value">${escapeHtml(txn.email)}</span>
      </div>
      <div class="detail-field">
        <span class="detail-label">Product</span>
        <span class="detail-value">${escapeHtml(txn.product)}</span>
      </div>
      <div class="detail-field">
        <span class="detail-label">Amount</span>
        <span class="detail-value tabular-nums">${formatCurrency(txn.amount)}</span>
      </div>
      <div class="detail-field">
        <span class="detail-label">Date</span>
        <span class="detail-value tabular-nums">${escapeHtml(txn.date)}</span>
      </div>
      <div class="detail-field">
        <span class="detail-label">Payment &amp; Region</span>
        <span class="detail-value">${escapeHtml(txn.method)} · ${escapeHtml(txn.region)}</span>
      </div>
    `;

    dom.modalBackdrop.hidden = false;
  }

  function closeTransactionModal() {
    dom.modalBackdrop.hidden = true;
    activeModalTxnId = null;
  }

  function applyTheme(theme) {
    state.theme = theme;
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      dom.themeIconMoon.hidden = false;
      dom.themeIconSun.hidden = true;
    } else {
      document.documentElement.removeAttribute('data-theme');
      dom.themeIconMoon.hidden = true;
      dom.themeIconSun.hidden = false;
    }
    try {
      localStorage.setItem('pulseboard-theme', theme);
    } catch (_) {
      // Ignore storage errors in sandboxed iframes
    }
  }

  // =========================================================================
  // 8. Event Listeners & Delegation
  // =========================================================================
  function bindEvents() {
    // Sidebar Collapse (Desktop) & Mobile Drawer
    dom.sidebarCollapseBtn.addEventListener('click', () => {
      dom.sidebar.classList.toggle('is-collapsed');
    });

    dom.mobileMenuBtn.addEventListener('click', () => {
      dom.sidebar.classList.add('is-mobile-open');
      dom.sidebarBackdrop.hidden = false;
    });

    dom.sidebarBackdrop.addEventListener('click', () => {
      dom.sidebar.classList.remove('is-mobile-open');
      dom.sidebarBackdrop.hidden = true;
    });

    // Sidebar Navigation (Event Delegation)
    dom.navList.addEventListener('click', (e) => {
      const link = e.target.closest('.nav-link');
      if (!link) return;
      dom.navList.querySelectorAll('.nav-link').forEach((el) => el.classList.remove('is-active'));
      link.classList.add('is-active');

      const targetId = link.dataset.section;
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      dom.sidebar.classList.remove('is-mobile-open');
      dom.sidebarBackdrop.hidden = true;
    });

    // Global Real-Time Search
    dom.globalSearch.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      state.currentPage = 1;
      renderTable();
    });

    // Date Range Filters
    dom.dateFilterGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.segment-btn');
      if (!btn) return;
      dom.dateFilterGroup.querySelectorAll('.segment-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.dateRange = btn.dataset.range;
      state.currentPage = 1;
      renderDashboard();
    });

    // Category Status Filters
    dom.categoryFilterGroup.addEventListener('click', (e) => {
      const pill = e.target.closest('.filter-pill');
      if (!pill) return;
      dom.categoryFilterGroup.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      state.statusFilter = pill.dataset.status;
      state.currentPage = 1;
      renderTable();
    });

    // Reset Filters
    dom.resetFiltersBtn.addEventListener('click', () => {
      state.searchQuery = '';
      state.statusFilter = 'All';
      state.dateRange = 'all';
      state.sortField = 'date';
      state.sortDirection = 'desc';
      state.currentPage = 1;
      dom.globalSearch.value = '';

      dom.categoryFilterGroup.querySelectorAll('.filter-pill').forEach((p) => {
        p.classList.toggle('is-active', p.dataset.status === 'All');
      });
      dom.dateFilterGroup.querySelectorAll('.segment-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.range === 'all');
      });

      renderDashboard();
      showToast('All filters and sorting reset to default.', 'info');
    });

    // Table Sorting (Event Delegation)
    dom.tableHead.addEventListener('click', (e) => {
      const sortBtn = e.target.closest('.sort-btn');
      if (!sortBtn) return;
      const field = sortBtn.dataset.sort;
      if (state.sortField === field) {
        state.sortDirection = state.sortDirection === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortField = field;
        state.sortDirection = field === 'customer' ? 'asc' : 'desc';
      }
      renderTable();
    });

    // Table Row & Recent Transactions View Details (Event Delegation)
    dom.transactionsBody.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="view-detail"]');
      if (!btn) return;
      openTransactionModal(btn.dataset.id);
    });

    dom.recentTransactionsList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="view-detail"]');
      if (!btn) return;
      openTransactionModal(btn.dataset.id);
    });

    // Pagination (Event Delegation)
    dom.paginationControls.addEventListener('click', (e) => {
      const btn = e.target.closest('.page-btn');
      if (!btn || btn.disabled) return;
      state.currentPage = Number(btn.dataset.page);
      renderTable();
    });

    // Add Sample Transaction
    dom.addSampleBtn.addEventListener('click', () => {
      const template = samplePool[state.sampleIndex % samplePool.length];
      state.sampleIndex += 1;
      const nextNum = 9482 + state.sampleIndex;
      const newTxn = {
        id: `TXN-${nextNum}`,
        customer: template.customer,
        email: template.email,
        product: template.product,
        amount: template.amount,
        status: template.status,
        date: '2026-12-14',
        method: template.method,
        region: template.region
      };
      state.transactions.unshift(newTxn);
      state.currentPage = 1;
      renderDashboard();
      showToast(`Added ${newTxn.id} (${newTxn.customer}) for ${formatCurrency(newTxn.amount)}.`, 'success');
    });

    // Theme Toggle
    dom.themeToggleBtn.addEventListener('click', () => {
      const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      showToast(`Switched to ${nextTheme} theme.`, 'info');
    });

    // Modal Controls
    dom.modalCloseBtn.addEventListener('click', closeTransactionModal);
    dom.modalDismissBtn.addEventListener('click', closeTransactionModal);
    dom.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.modalBackdrop) closeTransactionModal();
    });

    dom.modalCycleStatusBtn.addEventListener('click', () => {
      if (!activeModalTxnId) return;
      const txn = state.transactions.find((t) => t.id === activeModalTxnId);
      if (!txn) return;
      const order = ['Completed', 'Pending', 'Cancelled'];
      txn.status = order[(order.indexOf(txn.status) + 1) % order.length];
      openTransactionModal(txn.id);
      renderDashboard();
      showToast(`Updated ${txn.id} status to ${txn.status}.`, 'success');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !dom.modalBackdrop.hidden) {
        closeTransactionModal();
      }
    });

    // Copy Code Buttons (Event Delegation)
    dom.conceptsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn-copy-code');
      if (!btn) return;
      const snippet = jsConcepts[Number(btn.dataset.copyIndex)]?.code;
      if (!snippet) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(snippet)
          .then(() => {
            const orig = btn.textContent;
            btn.textContent = 'Copied';
            setTimeout(() => {
              btn.textContent = orig;
            }, 1500);
            showToast('JavaScript snippet copied to clipboard.', 'success');
          })
          .catch(() => {
            showToast('Snippet ready to copy from code block.', 'info');
          });
      } else {
        showToast('Snippet ready to copy from code block.', 'info');
      }
    });
  }

  // =========================================================================
  // 9. Initialization
  // =========================================================================
  function init() {
    try {
      const savedTheme = localStorage.getItem('pulseboard-theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        applyTheme(savedTheme);
      }
    } catch (_) {
      applyTheme('dark');
    }

    renderConceptsShowcase();
    renderDashboard();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
