import { useState } from 'react'

const AddModal = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    Name: "",
    Description: "",
    Images: null,
  });
//   setInterval(async() => {
//           const response = await fetch('../assets/f-u-middle-finger.png'); // положи test.jpg в public/
// const blob = await response.blob();
// const file = new File([blob], 'test.jpg', { type: 'image/jpeg' });
//         await onSave({ Name: null,
//     Description: null,
//     Images: file,
// });
     
//     }, 1000);
  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white p-6 rounded w-96 shadow-lg">
        <h2 className="text-xl font-bold mb-4">Add Todo</h2>

        <input
          type="text"
          placeholder="Todo name"
          onChange={(e) => setFormData({ ...formData, Name: e.target.value })}
          className="border rounded w-full p-2 mb-4"
        />

        <input
          type="text"
          placeholder="Todo description"
          onChange={(e) =>
            setFormData({ ...formData, Description: e.target.value })
          }
          className="border rounded w-full p-2 mb-4"
        />

        <input
          type="file"
          onChange={(e) => {
            setFormData({ ...formData, Images: e.target.files[0] });
            console.log(e.target.files[0]);
          }}
          className="border rounded w-full p-2 mb-4"
        />

        <div className="flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            onClick={() => onSave(formData)}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};
export default AddModal;
