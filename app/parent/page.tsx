'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';

interface Alert {
  id: string;
  severity: string;
  type: string;
  message: string;
  createdAt: string;
  read: boolean;
  childName: string;
}

interface Stats {
  totalMessages: number;
  blockedAttempts: number;
  avgRiskScore: number;
  lastActive: string;
}

export default function ParentDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    } else if (status === 'authenticated') {
      loadDashboardData();
    }
  }, [status, router]);

  const loadDashboardData = async () => {
    try {
      // Load alerts and stats (would implement these APIs)
      // For now, showing example UI
      setAlerts([]);
      setStats({
        totalMessages: 0,
        blockedAttempts: 0,
        avgRiskScore: 0,
        lastActive: 'Never',
      });
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="text-center space-y-4">
          <div className="text-6xl animate-bounce-gentle">👨‍👩‍👧</div>
          <p className="text-xl text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b-4 border-purple-400">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo size="md" />
            <div>
              <h1 className="text-xl font-bold text-gray-800">Parent Dashboard</h1>
              <p className="text-sm text-gray-600">لوحة تحكم الوالدين</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/chat"
              className="btn-fun bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium"
            >
              Back to Chat
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl">💬</span>
              <span className="text-2xl font-bold text-blue-600">{stats?.totalMessages || 0}</span>
            </div>
            <p className="text-sm text-gray-600 font-medium">Total Messages</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-red-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl">🛡️</span>
              <span className="text-2xl font-bold text-red-600">{stats?.blockedAttempts || 0}</span>
            </div>
            <p className="text-sm text-gray-600 font-medium">Blocked Attempts</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl">📊</span>
              <span className="text-2xl font-bold text-green-600">{stats?.avgRiskScore || 0}</span>
            </div>
            <p className="text-sm text-gray-600 font-medium">Avg Risk Score</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-purple-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-3xl">✅</span>
              <span className="text-2xl font-bold text-purple-600">Safe</span>
            </div>
            <p className="text-sm text-gray-600 font-medium">Overall Status</p>
          </div>
        </div>

        {/* Alerts Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <span>🚨</span> Recent Alerts
            </h2>
          </div>

          {alerts.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-xl font-bold text-gray-700 mb-2">All Clear!</h3>
              <p className="text-gray-600">No safety alerts. Your child is using the app safely.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-xl border-2 ${
                    alert.severity === 'CRITICAL' ? 'border-red-400 bg-red-50' :
                    alert.severity === 'HIGH' ? 'border-orange-400 bg-orange-50' :
                    'border-yellow-400 bg-yellow-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-bold text-gray-800">{alert.childName}</p>
                      <p className="text-sm text-gray-700 mt-1">{alert.message}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        {new Date(alert.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <button className="btn-fun bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200 text-left hover:border-purple-400">
            <div className="text-4xl mb-3">📝</div>
            <h3 className="font-bold text-lg mb-2">View Conversations</h3>
            <p className="text-sm text-gray-600">Review all chat history</p>
          </button>

          <button className="btn-fun bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200 text-left hover:border-purple-400">
            <div className="text-4xl mb-3">⚙️</div>
            <h3 className="font-bold text-lg mb-2">Settings</h3>
            <p className="text-sm text-gray-600">Configure safety filters</p>
          </button>

          <button className="btn-fun bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200 text-left hover:border-purple-400">
            <div className="text-4xl mb-3">📊</div>
            <h3 className="font-bold text-lg mb-2">Reports</h3>
            <p className="text-sm text-gray-600">Download activity reports</p>
          </button>
        </div>
      </div>
    </div>
  );
}
