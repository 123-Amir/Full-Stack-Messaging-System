import { useEffect, useState } from 'react';
import { MessageSquare, RefreshCw } from 'lucide-react';
import { smsApi, SMS } from '../lib/api';

export default function SMSLogs() {
  const [smsMessages, setSmsMessages] = useState<SMS[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSMS = async () => {
    try {
      const data = await smsApi.list();
      setSmsMessages(data);
    } catch (error) {
      console.error('Error fetching SMS:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSMS();
    const interval = setInterval(fetchSMS, 2000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <div className="text-center py-8 text-gray-500">Loading SMS...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <MessageSquare className="text-green-600" />
          SMS Logs
        </h2>
        <button
          onClick={fetchSMS}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          title="Refresh"
        >
          <RefreshCw size={20} className="text-gray-600" />
        </button>
      </div>

      {smsMessages.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No SMS sent yet. Send your first SMS using the form below!
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-white rounded-lg shadow">
            <thead>
              <tr className="bg-green-50">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Serial #</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Mobile</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Message</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {smsMessages.map((sms) => (
                <tr key={sms.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm text-gray-600 border-b">{sms.id}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b">{sms.mobile}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 border-b max-w-md truncate">{sms.message}</td>
                  <td className="px-4 py-3 text-sm text-gray-500 border-b whitespace-nowrap">
                    {new Date(sms.created_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
