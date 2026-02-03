'use client';

export default function ItemForm() {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      
      const form = e.currentTarget;
      const formData = new FormData(form);
      
      const newItem = {
        name: formData.get('name') as string,
        category: formData.get('category') as string,
        quantity: parseInt(formData.get('quantity') as string),
        status: formData.get('status') as string
      };

      try {
        const response = await fetch('http://localhost:5000/api/inventory', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newItem)
        });

        if (response.ok) {
          console.log('Item added successfully!');
          form.reset(); 
          window.location.reload();
        } else {
          alert('Failed to add item');
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Error adding item');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-zinc-900 border border-neutral-700 rounded-4xl p-7 max-w-md min-w-90">
      <h2 className="text-lg font-semibold text-white mb-4 tracking-tight">what would you like to add?</h2>

      <div className="mb-4">
        <label className="block text-sm text-gray-300 mb-2">name</label>
        <input
          type="text"
          name="name"
          required
          className="w-full p-2 bg-neutral-700 border border-neutral-600 rounded-lg text-white"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm text-gray-300 mb-2">category</label>
        <input
          type="text"
          name="category"
          required
          className="w-full p-2 bg-neutral-700 border border-neutral-600 rounded-lg text-white"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm text-gray-300 mb-2">quantity</label>
        <input
          type="number"
          name="quantity"
          defaultValue={0}
          required
          className="w-full p-2 bg-neutral-700 border border-neutral-600 rounded-lg text-white"
        />
      </div>

      <div className="mb-10">
        <label className="block text-sm text-gray-300 mb-2">status</label>
        <select
          name="status"
          defaultValue="available"
          className="w-full p-2 bg-neutral-700 border border-neutral-600 rounded-lg text-white"
        >
          <option value="available">available</option>
          <option value="unavailable">unavailable</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full bg-green-600 hover:bg-green-700 text-white font-medium tracking-tight py-2 px-4 rounded"
      >
        add new item! ($0.00)
      </button>
    </form>
  );
}