// Week 9 Portfolio: React functional component that calls the
// count REST API (GET /api/persons/count) and displays the total employees.
// Student: Dinesh Gharti | ID: 3215166 | Lab Group 24
import { useState, useEffect } from "react";
import axios from "axios";

function EmployeeCount() {

    const [count, setCount] = useState(null);
    const [message, setMessage] = useState("Loading...");

    useEffect(() => {
        // axios returns the JSON already parsed in response.data
        axios.get("http://localhost:5000/api/persons/count")
            .then(response => {
                setCount(response.data.totalDocuments);
                setMessage("");
            })
            .catch(error => {
                console.error(error);
                setMessage("Unable to connect to server");
            });
    }, []);

    return (
        <div>
            <h2>Total Employees</h2>
            {message && <p>{message}</p>}
            {count !== null && (
                <p style={{ fontSize: "28px", fontWeight: "bold", color: "green" }}>
                    {count} employee record(s) in the database
                </p>
            )}
        </div>
    );
}

export default EmployeeCount;
