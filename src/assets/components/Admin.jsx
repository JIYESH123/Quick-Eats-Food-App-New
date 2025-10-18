import React, { useState } from 'react';
import menuData from './menuData'; // Ensure the path is correct
import {
    PencilSquareIcon,
    TrashIcon,
    PlusIcon,
    XMarkIcon,
} from '@heroicons/react/24/solid';

const Admin = () => {
    const [data, setData] = useState(menuData);
    const [modalOpen, setModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        id: '',
        name: '',
        image: '',
        price: '',
        description: '',
        category: '',
        type: '',
    });
    const [isEdit, setIsEdit] = useState(false);

    const openAddModal = () => {
        setFormData({
            id: '',
            name: '',
            image: '',
            price: '',
            description: '',
            category: '',
            type: '',
        });
        setIsEdit(false);
        setModalOpen(true);
    };

    const openEditModal = (item) => {
        setFormData(item);
        setIsEdit(true);
        setModalOpen(true);
    };

    const handleDelete = (id) => {
        const updated = data.filter((item) => item.id !== id);
        setData(updated);
    };

    const handleSave = () => {
        if (isEdit) {
            setData((prev) =>
                prev.map((item) => (item.id === formData.id ? formData : item))
            );
        } else {
            const newId =
                data.length > 0 ? Math.max(...data.map((i) => i.id)) + 1 : 1;
            setData([...data, { ...formData, id: newId }]);
        }
        setModalOpen(false);
    };

    return (
        <div className="bg-black min-h-screen p-6 text-white">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-center mb-4">🍛 Admin Dashboard</h2>
                <button
                    onClick={openAddModal}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-4 py-2 rounded flex items-center gap-1"
                >
                    <PlusIcon className="w-5 h-5" /> Add Item
                </button>
            </div>

            {/* Table */}
            <table className="w-full text-left text-sm table-auto divide-y divide-gray-700">
                <thead className="text-gray-300 uppercase border-b border-gray-600 bg-gray-900">
                    <tr>
                        <th className="py-3 px-3">ID</th>
                        <th className="py-3 px-3">Image</th>
                        <th className="py-3 px-3">Name</th>

                        <th className="py-3 px-3">Price</th>
                        <th className="py-3 px-3">Category</th>
                        <th className="py-3 px-3">Type</th>
                        <th className="py-3 px-3">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item) => (
                        <tr
                            key={item.id}
                            className="custom-border bg-gray-800 hover:bg-gray-700 transition"
                        >
                            <td className="py-3 px-3">{item.id}</td>
                            <td className="px-2 ">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-16 h-16 object-cover rounded py-2"
                                />
                            </td>
                            <td className="px-2">{item.name}</td>

                            <td className="px-2">₹{item.price}</td>
                            <td className="px-2">{item.category}</td>
                            <td className="px-2">{item.type}</td>
                            <td className="px-2 ">
                                <button
                                    onClick={() => openEditModal(item)}
                                    title="Edit"
                                    className="text-[#85ad20] hover:text-[#85ad20]"
                                >
                                    <PencilSquareIcon className="h-5 w-5" />
                                </button>
                                <button
                                    onClick={() => handleDelete(item.id)}
                                    title="Delete"
                                    className="text-red-500 hover:text-red-400"
                                >
                                    <TrashIcon className="h-5 w-5" />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Modal */}
            {modalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
                    <div className="bg-gray-900 p-6 rounded-lg w-full max-w-xl relative">
                        <button
                            onClick={() => setModalOpen(false)}
                            className="absolute top-3 right-3 text-gray-400 hover:text-white"
                        >
                            <XMarkIcon className="h-6 w-6" />
                        </button>
                        <h2 className="text-xl font-bold mb-4">
                            {isEdit ? 'Edit Item' : 'Add New Item'}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-3">
                            {['name', 'image', 'price', 'description', 'category', 'type'].map(
                                (field) => (
                                    <input
                                        key={field}
                                        type="text"
                                        placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                                        value={formData[field]}
                                        onChange={(e) =>
                                            setFormData({ ...formData, [field]: e.target.value })
                                        }
                                        className="p-2 bg-gray-800 text-white rounded outline-none"
                                    />
                                )
                            )}
                        </div>
                        <button
                            onClick={handleSave}
                            className="mt-6 w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 rounded"
                        >
                            Save
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Admin;
