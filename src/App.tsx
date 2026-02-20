import { useState } from 'react';
import { Mail, MessageSquare, MessageCircle } from 'lucide-react';
import EmailLogs from './components/EmailLogs';
import SMSLogs from './components/SMSLogs';
import WhatsAppLogs from './components/WhatsAppLogs';
import EmailForm from './components/EmailForm';
import SMSForm from './components/SMSForm';
import WhatsAppForm from './components/WhatsAppForm';

type TabType = 'email' | 'sms' | 'whatsapp';

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('email');
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSuccess = () => {
    setRefreshKey((prev) => prev + 1);
  };

  const tabs = [
    { id: 'email' as TabType, label: 'Email', icon: Mail, color: 'blue' },
    { id: 'sms' as TabType, label: 'SMS', icon: MessageSquare, color: 'green' },
    { id: 'whatsapp' as TabType, label: 'WhatsApp', icon: MessageCircle, color: 'emerald' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Messaging Dashboard</h1>
          <p className="text-gray-600">Send and track Email, SMS, and WhatsApp messages</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-2/3">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex border-b mb-6 overflow-x-auto">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors whitespace-nowrap ${
                        isActive
                          ? `text-${tab.color}-600 border-b-2 border-${tab.color}-600`
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      <Icon size={20} />
                      {tab.label} Logs
                    </button>
                  );
                })}
              </div>

              <div key={refreshKey}>
                {activeTab === 'email' && <EmailLogs />}
                {activeTab === 'sms' && <SMSLogs />}
                {activeTab === 'whatsapp' && <WhatsAppLogs />}
              </div>
            </div>
          </div>

          <div className="lg:w-1/3">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                {activeTab === 'email' && 'Send Email'}
                {activeTab === 'sms' && 'Send SMS'}
                {activeTab === 'whatsapp' && 'Send WhatsApp'}
              </h2>

              {activeTab === 'email' && <EmailForm onSuccess={handleSuccess} />}
              {activeTab === 'sms' && <SMSForm onSuccess={handleSuccess} />}
              {activeTab === 'whatsapp' && <WhatsAppForm onSuccess={handleSuccess} />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
