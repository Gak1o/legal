import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import CaseFiles from './pages/CaseFiles';
import CaseDetails from './pages/CaseDetails';
import BulkUpload from './pages/BulkUpload';
import Search from './pages/Search';
import AIAssistant from './pages/AIAssistant';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/cases" element={<CaseFiles />} />
          <Route path="/cases/:id" element={<CaseDetails />} />
          <Route path="/upload" element={<BulkUpload />} />
          <Route path="/search" element={<Search />} />
          <Route path="/ai-assistant" element={<AIAssistant />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;

