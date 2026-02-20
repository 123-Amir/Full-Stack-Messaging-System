import { useEffect, useState } from 'react';
import { MessageCircle, RefreshCw } from 'lucide-react';
import { whatsappApi, WhatsApp } from '../lib/api';

export default function WhatsAppLogs() {
  const [whatsappMessages, setWhatsappMessages] = useState<WhatsApp[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWhatsApp = async () => {
    try {
      const data = await whatsappApi.list();
      setWhatsappMessages(data);
    } catch (error) {
      console.error('Error fetching WhatsApp messages:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWhatsApp();
    const interval = setInterval(fetchWhatsApp, 2000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <div className="text-center py-8 text-gray-500">Loading WhatsApp messages...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <MessageCircle className="text-emerald-600" />
          WhatsApp Logs
        </h2>
        <button
          onClick={fetchWhatsApp}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          title="Refresh"
        >
          <RefreshCw size={20} className="text-gray-600" />
        </button>
      </div>

      {whatsappMessages.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No WhatsApp messages sent yet. Send your first message using the form below!
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-white rounded-lg shadow">
            <thead>
              <tr className="bg-emerald-50">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Serial #</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Number</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Message</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {whatsappMessages.map((whatsapp) => (
                <tr key={whatsapp.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm text-gray-600 border-b">{whatsapp.id}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b">{whatsapp.number}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 border-b max-w-md truncate">{whatsapp.message}</td>
                  <td className="px-4 py-3 text-sm text-gray-500 border-b whitespace-nowrap">
                    {new Date(whatsapp.created_at).toLocaleString()}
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
