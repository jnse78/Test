import React, { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { ReportForm } from './components/ReportForm';
import { ReportDetail } from './components/ReportDetail';
import { FaultReport, ViewState } from './types';
import { getReports } from './services/storageService';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('DASHBOARD');
  const [reports, setReports] = useState<FaultReport[]>([]);
  const [selectedReport, setSelectedReport] = useState<FaultReport | null>(null);

  useEffect(() => {
    // Initial load
    refreshReports();
  }, []);

  const refreshReports = () => {
    const data = getReports();
    setReports(data);
    // Also update selected report if it exists to reflect changes
    if (selectedReport) {
      const updated = data.find(r => r.id === selectedReport.id);
      if (updated) setSelectedReport(updated);
    }
  };

  const handleNewReport = () => {
    setView('NEW_REPORT');
  };

  const handleReportCreated = () => {
    refreshReports();
    setView('DASHBOARD');
  };

  const handleSelectReport = (report: FaultReport) => {
    setSelectedReport(report);
    setView('REPORT_DETAIL');
  };

  const handleBackToDashboard = () => {
    setSelectedReport(null);
    setView('DASHBOARD');
    refreshReports();
  };

  return (
    <div className="h-full w-full max-w-md mx-auto bg-white shadow-2xl overflow-hidden relative">
      {/* 
        Container constrained to mobile width on desktop for preview 
        On actual mobile device, max-w-md might be ignored via viewport meta if needed, 
        but usually keeping it constrained looks better on tablets too.
        However, the html body color matches the app background to blend in.
      */}
      
      {view === 'DASHBOARD' && (
        <Dashboard 
          reports={reports} 
          onNewReport={handleNewReport}
          onSelectReport={handleSelectReport}
        />
      )}

      {view === 'NEW_REPORT' && (
        <ReportForm 
          onCancel={() => setView('DASHBOARD')}
          onSuccess={handleReportCreated}
        />
      )}

      {view === 'REPORT_DETAIL' && selectedReport && (
        <ReportDetail 
          report={selectedReport}
          onBack={handleBackToDashboard}
          onUpdate={refreshReports}
        />
      )}
    </div>
  );
};

export default App;
