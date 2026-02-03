'use client';
import { useEffect, useState } from 'react';

interface InventoryItem {
    id: number;
    name: string;
    category: string;
    quantity: number;
    status: string;
}

export default function InventoryList() {
    const [inventory, setInventory] = useState<InventoryItem[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchInventory = () => {
        fetch('http://localhost:5000/api/inventory')
        .then(res => res.json())
        .then(data => {
            setInventory(data);
            setLoading(false);
        });
    };

    useEffect(() => {
        fetchInventory();
    }, []);

    const listItems = inventory.map(item => (
        <li key={item.id} className="mb-4">
            <div className="bg-zinc-900 border border-neutral-700 rounded-4xl p-7 min-w-40">
                <h3 className="text-lg font-medium text-white mb-2 tracking-tight leading-5">{item.name}</h3>
                <p className="text-gray-400 text-sm mb-2 tracking-normal leading-5">
                    quantity: {item.quantity} • {item.category}
                </p>
                <p className={`text-sm font-medium tracking-tight leading-5 ${
                    item.status === 'available' ? 'text-green-500' : 'text-red-500'
                }`}>
                    this item is {item.status}!
                </p>
            </div>
        </li>
    ));

    return (
        <div>
            <ul className="list-none">{listItems}</ul>
        </div>
    )
}
