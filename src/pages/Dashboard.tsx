import { useEffect, useState } from "react";
import { getCustomers } from "../services/CustomerService";

function Dashboard() {
    const [cusomerCount, setcustomerCount] = useState(0);

    useEffect(()=> {
        getCustomers().then(res => setcustomerCount(res.data.length));
    }, []);

    return (
        <div>
            <h1>Dashboard</h1>

            <div>
                <div>
                    <h3>Total Customers</h3>
                    <h1>{cusomerCount}</h1>
                </div>
            </div>
        </div>
    );

}

export default Dashboard;