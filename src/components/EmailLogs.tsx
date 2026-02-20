import { useEffect, useState } from 'react';
import { Mail, RefreshCw } from 'lucide-react';
import { emailApi, Email } from '../lib/api';

export default function EmailLogs() {
  const [emails, setEmails] = useState<Email[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEmails = async () => {
    try {
      const data = await emailApi.list();
      setEmails(data);
    } catch (error) {
      console.error('Error fetching emails:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmails();
    const interval = setInterval(fetchEmails, 2000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <div className="text-center py-8 text-gray-500">Loading emails...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Mail className="text-blue-600" />
          Email Logs
        </h2>
        <button
          onClick={fetchEmails}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          title="Refresh"
        >
          <RefreshCw size={20} className="text-gray-600" />
        </button>
      </div>

      {emails.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No emails sent yet. Send your first email using the form below!
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse bg-white rounded-lg shadow">
            <thead>
              <tr className="bg-blue-50">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Serial #</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Recipient</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Subject</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Message</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {emails.map((email) => (
                <tr key={email.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm text-gray-600 border-b">{email.id}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b">{email.recipient}</td>
                  <td className="px-4 py-3 text-sm text-gray-800 border-b">{email.subject}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 border-b max-w-md truncate">{email.body}</td>
                  <td className="px-4 py-3 text-sm text-gray-500 border-b whitespace-nowrap">
                    {new Date(email.created_at).toLocaleString()}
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
