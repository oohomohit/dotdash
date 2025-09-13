import { useEffect, useState } from "react";
import API from "../api/axios";
import "./Dashboard.css";

function Dashboard() {
  const [insights, setInsights] = useState({
    totalClients: 0,
    totalNetWorth: 0,
    categoryDistribution: [{ count: 0 }, { count: 0 }]
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const res = await API.get("/clients/insights");
        const data = res.data;
        
        const distribution = [
          data.categoryDistribution.find(c => c._id === "HNI") || { count: 0 },
          data.categoryDistribution.find(c => c._id === "UHNI") || { count: 0 }
        ];

        setInsights({
          totalClients: data.totalClients,
          totalNetWorth: data.totalNetWorth,
          categoryDistribution: distribution
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchInsights();
  }, []);

  // Calculate percentages for visual bars
  const totalCount = insights.categoryDistribution[0].count + insights.categoryDistribution[1].count;
  const hniPercentage = totalCount > 0 ? (insights.categoryDistribution[0].count / totalCount) * 100 : 0;
  const uhniPercentage = totalCount > 0 ? (insights.categoryDistribution[1].count / totalCount) * 100 : 0;

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-loading">Loading insights...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Insights Dashboard</h1>
          <p className="dashboard-subtitle">Overview of your client portfolio and financial metrics</p>
        </div>

        <div className="insights-grid">
          {/* Total Clients Card */}
          <div className="insight-card">
            <div className="card-header">
              <h3 className="card-title">Total Clients</h3>
            </div>
            <p className="card-value">{insights.totalClients}</p>
          </div>

          {/* Total Net Worth Card */}
          <div className="insight-card">
            <div className="card-header">
              <h3 className="card-title">Aggregate Net Worth</h3>
            </div>
            <p className="card-value">{formatCurrency(insights.totalNetWorth)}</p>
          </div>

          {/* Category Distribution Card */}
          <div className="insight-card category-distribution">
            <div className="card-header">
              <h3 className="card-title">Category Distribution</h3>
            </div>
            <div className="distribution-content">
              <div className="distribution-stats">
                <div className="category-item">
                  <span className="category-label">High Net Worth (HNI)</span>
                  <span className="category-count category-hni">
                    {insights.categoryDistribution[0].count}
                  </span>
                </div>
                <div className="category-item">
                  <span className="category-label">Ultra High Net Worth (UHNI)</span>
                  <span className="category-count category-uhni">
                    {insights.categoryDistribution[1].count}
                  </span>
                </div>
              </div>
              <div className="distribution-visual">
                <div>
                  <small style={{color: 'rgba(255, 255, 255, 0.6)'}}>HNI ({hniPercentage.toFixed(1)}%)</small>
                  <div className="distribution-bar">
                    <div 
                      className="distribution-fill hni" 
                      style={{width: `${hniPercentage}%`}}
                    ></div>
                  </div>
                </div>
                <div>
                  <small style={{color: 'rgba(255, 255, 255, 0.6)'}}>UHNI ({uhniPercentage.toFixed(1)}%)</small>
                  <div className="distribution-bar">
                    <div 
                      className="distribution-fill uhni" 
                      style={{width: `${uhniPercentage}%`}}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;