/**
 * USDA Dashboard - Main JavaScript
 * 主脚本文件 - 包含所有业务逻辑
 */

// 模拟数据生成
const countries = [
    'CHINA, PEOPLES REPUBLIC OF', 'MEXICO', 'EGYPT', 'JAPAN', 'SPAIN',
    'INDONESIA', 'NETHERLANDS', 'GERMANY', 'TAIWAN', 'VIETNAM',
    'BANGLADESH', 'THAILAND', 'KOREA, REPUBLIC OF', 'PAKISTAN', 'TURKEY',
    'COLOMBIA', 'MALAYSIA', 'PORTUGAL', 'ITALY', 'TUNISIA'
];

let rawData = [];
let selectedCountries = [];
let selectedYear = 'all';

// 生成模拟数据
function generateMockData() {
    const data = [];
    const startDate = new Date('2020-09-01');
    const endDate = new Date('2025-06-01');
    let currentDate = new Date(startDate);

    while (currentDate <= endDate) {
        countries.forEach(country => {
            const baseExports = country === 'CHINA, PEOPLES REPUBLIC OF' ? 500000 :
                                country === 'MEXICO' ? 80000 :
                                Math.random() * 30000;

            data.push({
                date: currentDate.toISOString().split('T')[0],
                month: currentDate.toISOString().substring(0, 7),
                year: currentDate.getFullYear(),
                country,
                weeklyExports: Math.round(baseExports * (0.5 + Math.random())),
                accumExports: Math.round(baseExports * (20 + Math.random() * 10)),
                commitments: Math.round(baseExports * (30 + Math.random() * 15)),
            });
        });
        currentDate.setMonth(currentDate.getMonth() + 1);
    }
    return data;
}

// 初始化
function init() {
    rawData = generateMockData();
    setupYearFilter();
    setupCountryFilters();
    updateDashboard();
}

// 设置年份筛选
function setupYearFilter() {
    const years = [...new Set(rawData.map(d => d.year))].sort();
    const select = document.getElementById('yearFilter');
    years.forEach(year => {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year + '年';
        select.appendChild(option);
    });

    select.addEventListener('change', (e) => {
        selectedYear = e.target.value;
        updateDashboard();
    });
}

// 设置国家筛选
function setupCountryFilters() {
    const container = document.getElementById('countryFilters');
    countries.forEach(country => {
        const shortName = country.split(',')[0].trim();
        const tag = document.createElement('button');
        tag.className = 'country-tag px-2 py-1 text-xs rounded-full bg-slate-600 text-slate-300';
        tag.textContent = shortName;
        tag.dataset.country = country;

        tag.addEventListener('click', () => {
            if (selectedCountries.includes(country)) {
                selectedCountries = selectedCountries.filter(c => c !== country);
                tag.classList.remove('active');
            } else {
                selectedCountries.push(country);
                tag.classList.add('active');
            }
            document.getElementById('selectedCount').textContent = selectedCountries.length;
            updateDashboard();
        });

        container.appendChild(tag);
    });
}

// 过滤数据
function getFilteredData() {
    let filtered = rawData;

    if (selectedCountries.length > 0) {
        filtered = filtered.filter(d => selectedCountries.includes(d.country));
    }

    if (selectedYear !== 'all') {
        filtered = filtered.filter(d => d.year === parseInt(selectedYear));
    }

    return filtered;
}

// 更新仪表板
function updateDashboard() {
    const filtered = getFilteredData();

    // 更新统计卡片
    const totalExports = filtered.reduce((sum, d) => sum + d.weeklyExports, 0);
    const totalCommitments = filtered.reduce((sum, d) => sum + d.commitments, 0);
    const activeCountries = new Set(filtered.map(d => d.country)).size;
    const recordCount = filtered.length;

    document.getElementById('totalExports').textContent = formatNumber(totalExports);
    document.getElementById('totalCommitments').textContent = formatNumber(totalCommitments);
    document.getElementById('activeCountries').textContent = activeCountries;
    document.getElementById('recordCount').textContent = recordCount.toLocaleString();

    // 更新图表
    updateTrendChart(filtered);
    updateCountryChart(filtered);
    updatePieChart(filtered);
    updateDataTable(filtered);
}

// 格式化数字
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(2) + 'M MT';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(2) + 'K MT';
    }
    return num + ' MT';
}

// 月度趋势图
let trendChart;
function updateTrendChart(data) {
    const monthlyStats = {};
    data.forEach(d => {
        if (!monthlyStats[d.month]) {
            monthlyStats[d.month] = { exports: 0, commitments: 0 };
        }
        monthlyStats[d.month].exports += d.weeklyExports;
        monthlyStats[d.month].commitments += d.commitments;
    });

    const sortedMonths = Object.keys(monthlyStats).sort();
    const labels = sortedMonths.map(m => m.substring(5));
    const exportsData = sortedMonths.map(m => monthlyStats[m].exports / 1000000);
    const commitmentsData = sortedMonths.map(m => monthlyStats[m].commitments / 1000000);

    const ctx = document.getElementById('trendChart').getContext('2d');
    if (trendChart) trendChart.destroy();

    trendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: '周出口量 (M)',
                    data: exportsData,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    fill: true,
                    tension: 0.4
                },
                {
                    label: '承诺量 (M)',
                    data: commitmentsData,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#94a3b8' }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#94a3b8' },
                    grid: { color: '#334155' }
                },
                y: {
                    ticks: { color: '#94a3b8' },
                    grid: { color: '#334155' }
                }
            }
        }
    });
}

// 国家排名图
let countryChart;
function updateCountryChart(data) {
    const countryStats = {};
    data.forEach(d => {
        if (!countryStats[d.country]) {
            countryStats[d.country] = { exports: 0, commitments: 0 };
        }
        countryStats[d.country].exports += d.weeklyExports;
        countryStats[d.country].commitments += d.commitments;
    });

    const sorted = Object.entries(countryStats)
        .sort((a, b) => b[1].exports - a[1].exports)
        .slice(0, 10);

    const labels = sorted.map(([c]) => c.split(',')[0].trim());
    const values = sorted.map(([, s]) => s.exports / 1000000);

    const ctx = document.getElementById('countryChart').getContext('2d');
    if (countryChart) countryChart.destroy();

    countryChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: '出口量 (M)',
                data: values,
                backgroundColor: '#3b82f6',
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#94a3b8' }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#94a3b8' },
                    grid: { color: '#334155' }
                },
                y: {
                    ticks: { color: '#94a3b8' },
                    grid: { color: '#334155' }
                }
            }
        }
    });
}

// 饼图
let pieChart;
function updatePieChart(data) {
    const countryStats = {};
    data.forEach(d => {
        if (!countryStats[d.country]) {
            countryStats[d.country] = 0;
        }
        countryStats[d.country] += d.weeklyExports;
    });

    const sorted = Object.entries(countryStats)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8);

    const labels = sorted.map(([c]) => c.split(',')[0].trim());
    const values = sorted.map(([, v]) => v);
    const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];

    const ctx = document.getElementById('pieChart').getContext('2d');
    if (pieChart) pieChart.destroy();

    pieChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: values,
                backgroundColor: colors,
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: { color: '#94a3b8', font: { size: 10 } }
                }
            }
        }
    });
}

// 数据表格
function updateDataTable(data) {
    const countryStats = {};
    data.forEach(d => {
        if (!countryStats[d.country]) {
            countryStats[d.country] = { exports: 0, commitments: 0 };
        }
        countryStats[d.country].exports += d.weeklyExports;
        countryStats[d.country].commitments += d.commitments;
    });

    const total = Object.values(countryStats).reduce((sum, s) => sum + s.exports, 0);

    const sorted = Object.entries(countryStats)
        .sort((a, b) => b[1].exports - a[1].exports)
        .slice(0, 10);

    const tbody = document.getElementById('dataTable');
    tbody.innerHTML = '';

    sorted.forEach(([country, stats], index) => {
        const shortName = country.split(',')[0].trim();
        const percent = ((stats.exports / total) * 100).toFixed(2);

        const row = document.createElement('tr');
        row.className = 'border-b border-slate-700/50 hover:bg-slate-700/30';
        row.innerHTML = `
            <td class="py-2 px-3">${index + 1}</td>
            <td class="py-2 px-3 font-medium">${shortName}</td>
            <td class="py-2 px-3 text-right">${formatNumber(stats.exports)}</td>
            <td class="py-2 px-3 text-right">${formatNumber(stats.commitments)}</td>
            <td class="py-2 px-3 text-right text-blue-400">${percent}%</td>
        `;
        tbody.appendChild(row);
    });
}

// 启动
document.addEventListener('DOMContentLoaded', init);
