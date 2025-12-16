function MenuModal({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✕</button>
        <img src={item.img} alt={item.title} />
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </div>
  );
}
export default MenuModal;