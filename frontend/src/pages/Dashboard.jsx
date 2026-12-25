import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../useAuth';
import { getDashboard } from '../api';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const formatBytes = (bytes) => {
  if (!bytes) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

const categoryColors = {
  Documents: '#4f46e5',
  Images: '#ec4899',
  Videos: '#14b8a6',
  Others: '#f59e0b',
  };

const StorageDoughnut = ({ categories }) => {
  const total = categories.reduce((sum, item) => sum + item.bytes, 0);

  if (!total) {
    return (
      <div className="flex h-44 items-center justify-center rounded-lg bg-gray-50 dark:bg-gray-900">
        <p className="text-sm text-gray-500 dark:text-gray-400">No files yet</p>
      </div>
    );
  }

  const segments = categories
    .filter((item) => item.bytes > 0)
    .reduce((result, item) => {
      const value = (item.bytes / total) * 100;
      const previousOffset = result.length ? result[result.length - 1].nextOffset : 25;
      return [
        ...result,
        {
          ...item,
          offset: previousOffset,
          nextOffset: previousOffset - value,
          dasharray: `${value} ${100 - value}`,
        },
      ];
    }, []);

  return (
    <div className="flex flex-col items-center gap-5 md:flex-row">
      <svg viewBox="0 0 42 42" className="h-40 w-40 -rotate-90">
        <circle cx="21" cy="21" r="15.915" fill="transparent" stroke="#e5e7eb" strokeWidth="6" />
        {segments.map((item) => (
          <circle
            key={item.category}
            cx="21"
            cy="21"
            r="15.915"
            fill="transparent"
            stroke={categoryColors[item.category]}
            strokeWidth="6"
            strokeDasharray={item.dasharray}
            strokeDashoffset={item.offset}
            strokeLinecap="round"
          />
        ))}
      </svg>
      <div className="grid flex-1 grid-cols-2 gap-3">
        {categories.map((item) => (
          <div key={item.category} className="rounded-lg border border-gray-100 p-3 dark:border-gray-700">
            <div className="mb-1 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: categoryColors[item.category] }} />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.category}</span>
            </div>
            <p className="text-sm font-semibold text-gray-950 dark:text-white">{formatBytes(item.bytes)}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.count} file{item.count === 1 ? '' : 's'}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const activityText = (activity) => {
  const name = activity.item_name;
  if (activity.action === 'uploaded') return `Uploaded ${name}`;
  if (activity.action === 'created') return `Created ${activity.item_type} ${name}`;
  if (activity.action === 'deleted') return `Deleted ${name}`;
  if (activity.action === 'restored') return `Restored ${name}`;
  if (activity.action === 'shared') return `Shared ${name}`;
  if (activity.action === 'permanently deleted') return `Deleted forever ${name}`;
  return `${activity.action} ${name}`;
};

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await getDashboard();
        setStats(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  const quotaBytes = stats?.quota_bytes || 50 * 1024 * 1024;
  const usedPercent = stats ? Math.min((stats.total_storage / quotaBytes) * 100, 100) : 0;
  const statCards = [
    { label: 'Total Files', value: stats?.total_files || 0, tag: 'Files', bg: 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300' },
    { label: 'Folders', value: stats?.total_folders || 0, tag: 'Folders', bg: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300' },
    { label: 'Storage Used', value: stats ? formatBytes(stats.total_storage) : '0 Bytes', tag: `${formatBytes(quotaBytes)} quota`, bg: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300' },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#0f172a]">
      <Navbar user={user} onLogout={() => { logout(); navigate('/login'); }} />
      <div className="flex">
        <Sidebar />
        <main className="max-w-6xl flex-1 p-6 lg:p-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome back{user?.username ? `, ${user.username}` : ''}</h1>
              <p className="mt-1 text-gray-500 dark:text-gray-400">Here's what's happening with your storage.</p>
            </div>
            <Link to="/files" className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/25">
              Upload Files
            </Link>
          </div>

          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {loading ? [1, 2, 3].map((item) => <div key={item} className="h-28 rounded-2xl skeleton" />) : statCards.map((card) => (
              <div key={card.label} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{card.label}</p>
                  <span className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${card.bg}`}>{card.tag}</span>
                </div>
                <p className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">{card.value}</p>
              </div>
            ))}
          </div>

          {!loading && stats && (
            <div className="mb-8 grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
              <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Storage Breakdown</h3>
                <span className="text-sm text-gray-500 dark:text-gray-400">{formatBytes(stats.total_storage)} of {formatBytes(quotaBytes)}</span>
                </div>
                <StorageDoughnut categories={stats.storage_by_type || []} />
                <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                  <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 transition-all duration-500" style={{ width: `${usedPercent}%` }} />
                </div>
                <p className="mt-3 text-xs text-gray-400 dark:text-gray-500">{formatBytes(Math.max(quotaBytes - stats.total_storage, 0))} remaining</p>
              </section>

              <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                <h3 className="mb-4 font-semibold text-gray-900 dark:text-white">Activity Feed</h3>
                {stats.activities?.length ? (
                  <div className="space-y-4">
                    {stats.activities.map((activity) => (
                      <div key={activity.id} className="flex gap-3">
                        <span className="mt-1 h-2.5 w-2.5 rounded-full bg-indigo-500" />
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{activityText(activity)}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(activity.created_at).toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 dark:text-gray-400">No activity yet.</p>
                )}
              </section>
            </div>
          )}

          {!loading && stats && (
            <section className="rounded-2xl border border-gray-100 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <div className="flex items-center justify-between border-b border-gray-100 p-6 dark:border-gray-700">
                <h3 className="font-semibold text-gray-900 dark:text-white">Recent Files</h3>
                <Link to="/files" className="text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400">View all</Link>
              </div>
              {stats.recent_files?.length ? (
                <div className="divide-y divide-gray-100 dark:divide-gray-700">
                  {stats.recent_files.map((file) => (
                    <div key={file.id} className="flex items-center justify-between p-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700/30">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{file.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{formatBytes(file.file_size)}</p>
                      </div>
                      <span className="text-xs text-gray-400">{new Date(file.created_at).toLocaleDateString()}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center">
                  <p className="font-medium text-gray-500 dark:text-gray-400">No files yet</p>
                  <Link to="/files" className="mt-1 inline-block text-sm font-medium text-indigo-600 dark:text-indigo-400">Upload your first file</Link>
                </div>
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
