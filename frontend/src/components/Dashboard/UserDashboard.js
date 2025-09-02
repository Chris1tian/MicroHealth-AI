import React, { useEffect, useState } from 'react';
import { getUserDashboardData } from '../../utils/api';

const UserDashboard = () => {
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const data = await getUserDashboardData();
                setDashboardData(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            <h1>User Dashboard</h1>
            {dashboardData ? (
                <div>
                    <h2>Nutrition Recommendations</h2>
                    <ul>
                        {dashboardData.nutritionRecommendations.map((item) => (
                            <li key={item.id}>{item.recommendation}</li>
                        ))}
                    </ul>
                    <h2>Payment History</h2>
                    <ul>
                        {dashboardData.paymentHistory.map((payment) => (
                            <li key={payment.id}>
                                {payment.amount} {payment.currency} - {payment.status}
                            </li>
                        ))}
                    </ul>
                </div>
            ) : (
                <div>No data available.</div>
            )}
        </div>
    );
};

export default UserDashboard;