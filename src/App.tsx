
import React from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';

const App: React.FC = () => {
  return (
    <Layout>
      <div className="space-y-10">
        <div className="text-center md:text-left max-w-3xl space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-black uppercase tracking-widest">
            Future Forecasting Series
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight sm:text-5xl">
            Strategic Water <span className="text-blue-600">Forecasting</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed font-medium">
            Projecting Bengaluru's hydrological future (2026–2030). Our ML-driven dashboard translates complex historical environmental data into clear strategic insights for urban development and water management.
          </p>
        </div>

        <Dashboard />
      </div>
    </Layout>
  );
};

export default App;
