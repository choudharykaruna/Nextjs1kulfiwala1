"use client";

export default function AdminDashboard() {
    const stats = [
        { label: "Total Users", value: 1 },
        { label: "Total Vendors", value: 2 },
        { label: "Total Products", value: 3 },
        { label: "Total Orders", value: 6 },
        { label: "Total Revenue", value: "₹17.00" },
    ];

    return (
        <div className="container py-4">
            <h4 className="fw-bold mb-4">Welcome, Admin</h4>

            <div className="row g-3">
                {stats.map((item, index) => (
                    <div key={index} className="col-6 col-sm-4 col-md-3 col-lg-2">
                        <div className="bg-warning bg-opacity-25 rounded p-3 text-center shadow-sm">
                            <div className="fw-semibold text-dark mb-1">{item.label}</div>
                            <div className="fs-4 fw-bold text-dark">{item.value}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
