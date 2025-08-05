'use client';

import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function DealsPage() {
    const [deals, setDeals] = useState([
        { id: 1, title: 'Sales', text: 'sales%', status: 'Active', image: 'https://via.placeholder.com/50' },
        { id: 2, title: 'Newly', text: 'new arrivals', status: 'Active', image: 'https://via.placeholder.com/50' },
        { id: 3, title: 'Hello', text: 'welcome', status: 'Inactive', image: 'https://via.placeholder.com/50' },
    ]);

    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [newDeal, setNewDeal] = useState({ title: '', text: '', status: 'Active', image: '' });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewDeal((prev) => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        if (editMode) {
            setDeals(deals.map((deal) => (deal.id === selectedId ? { ...newDeal, id: selectedId } : deal)));
        } else {
            setDeals([...deals, { ...newDeal, id: Date.now(), image: newDeal.image || 'https://via.placeholder.com/50' }]);
        }
        setNewDeal({ title: '', text: '', status: 'Active', image: '' });
        setShowModal(false);
        setEditMode(false);
        setSelectedId(null);
    };

    const handleEdit = (deal) => {
        setNewDeal(deal);
        setEditMode(true);
        setSelectedId(deal.id);
        setShowModal(true);
    };

    const handleDelete = (id) => {
        setDeals(deals.filter((deal) => deal.id !== id));
    };

    return (
        <div className="container-fluid px-0" style={{ background: '#fcf8e3', minHeight: '100vh' }}>
            <div className="p-4">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-3">
                <h4 className="fw-bold mb-3 mb-md-0">Deals Management</h4>
                <button className="btn btn-success" onClick={() => setShowModal(true)}>Add Deals</button>
            </div>

            <input className="form-control mb-3 w-100 w-md-25" placeholder="Search deals..." />

            <div className="table-responsive">
                <table className="table table-bordered text-center bg-white">
                    <thead className="bg-warning text-dark">
                        <tr>
                            <th>Image</th>
                            <th>Title</th>
                            <th>Text</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {deals.map((deal) => (
                            <tr key={deal.id}>
                                <td><img src={deal.image} alt={deal.title} width="50" /></td>
                                <td>{deal.title}</td>
                                <td>{deal.text}</td>
                                <td className={deal.status === 'Active' ? 'text-success fw-bold' : 'text-danger fw-bold'}>{deal.status}</td>
                                <td>
                                    <button className="btn btn-danger btn-sm me-2 mb-1" onClick={() => handleDelete(deal.id)}>Delete</button>
                                    <button className="btn btn-primary btn-sm mb-1" onClick={() => handleEdit(deal)}>Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="modal fade show d-block" tabIndex="-1">
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">{editMode ? 'Edit Deal' : 'Add Deal'}</h5>
                                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label">Title</label>
                                    <input type="text" name="title" className="form-control" value={newDeal.title} onChange={handleInputChange} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Description</label>
                                    <input type="text" name="text" className="form-control" value={newDeal.text} onChange={handleInputChange} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Image URL</label>
                                    <input type="text" name="image" className="form-control" value={newDeal.image} onChange={handleInputChange} />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Status</label>
                                    <select name="status" className="form-select" value={newDeal.status} onChange={handleInputChange}>
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                <button className="btn btn-primary" onClick={handleSave}>Save</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
                {showModal && <div className="modal-backdrop fade show"></div>}
            </div>
        </div>
    );
}
