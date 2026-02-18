// Sample data for the observability dashboard

const METHODS = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'];
const STATUSES = [200, 201, 204, 400, 401, 403, 404, 500];

export function generateEndpoints() {
  const basePaths = [
    '/api/users',
    '/api/users/{id}',
    '/api/auth/login',
    '/api/auth/logout',
    '/api/products',
    '/api/products/{id}',
    '/api/orders',
    '/api/orders/{id}',
    '/api/inventory',
    '/api/analytics',
    '/api/reports',
    '/api/settings',
    '/api/webhooks',
    '/api/cache/clear',
    '/api/health',
    '/api/version',
    '/api/config',
    '/api/uploads',
    '/api/search',
    '/api/notifications',
    '/api/session',
    '/api/permissions',
    '/api/audit',
    '/api/export',
    '/api/import',
    '/api/backup',
    '/api/restore',
    '/api/metrics',
    '/api/trace/{id}',
    '/api/logs'
  ];

  return basePaths.map((path, i) => ({
    id: `ep-${i + 1}`,
    endpoint: path,
    method: METHODS[i % METHODS.length],
    status: STATUSES[i % STATUSES.length],
    totalTime: Math.round(50 + Math.random() * 450),
    p99: Math.round(120 + Math.random() * 380),
    networkCalls: Math.floor(1 + Math.random() * 15)
  }));
}

export function generateActiveUsersData(resolution) {
  const now = new Date();
  let labels = [];
  let data = [];

  if (resolution === 'hr') {
    for (let i = 23; i >= 0; i--) {
      const d = new Date(now);
      d.setHours(d.getHours() - i);
      labels.push(`${d.getHours()}:00`);
      data.push(Math.floor(50 + Math.random() * 200));
    }
  } else if (resolution === '1day') {
    for (let i = 23; i >= 0; i -= 2) {
      const d = new Date(now);
      d.setHours(d.getHours() - i);
      labels.push(`${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')} ${d.getHours()}:00`);
      data.push(Math.floor(80 + Math.random() * 300));
    }
  } else if (resolution === '1week') {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      labels.push(days[d.getDay()] + ' ' + d.getDate());
      data.push(Math.floor(150 + Math.random() * 400));
    }
  } else {
    // 1month
    for (let i = 3; i >= 0; i--) {
      const d = new Date(now);
      d.setMonth(d.getMonth() - i);
      labels.push(d.toLocaleString('default', { month: 'short' }) + ' ' + d.getFullYear());
      data.push(Math.floor(300 + Math.random() * 500));
    }
  }

  return { labels, data };
}
