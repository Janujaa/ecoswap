import "./CreateItem.css";

export default function CreateItem() {
  return (
    <div className="create-item">
      <h2>Add New Item</h2>
      <form>
        <input type="text" placeholder="Item Title" required />
        <input type="text" placeholder="Condition (e.g., Good, Like New)" required />
        <input type="text" placeholder="Location" required />
        <textarea placeholder="Description" required></textarea>
        <input type="file" accept="image/*" />
        <button type="submit">Add Item</button>
      </form>
    </div>
  );
}
