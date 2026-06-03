import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Agenda_slug = "Gianna" 
 
const ConfirmRemoveModal = ({ show, onCancel, onConfirm}) => {
	if (!show) return null;
	return (
		<div className="modal d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.3)" }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title fw-bold">Are you sure?</h5>
            <button type="button" className="btn-close" onClick={onCancel} aria-label="Close" />
          </div>
          <div className="modal-body">
            <p>If you delete this thing the entire universe will go down!</p>
          </div>
          <div className="modal-footer border-0 pt-0">
            <button className="btn btn-primary" onClick={onCancel}>Oh no!</button>
            <button className="btn btn-secondary" onClick={onConfirm}>Yes baby!</button>
          </div>
        </div>
      </div>
    </div>
	);
};

const ContactCard = ({ contact, onEdit, onDelete }) => (
	<div className="d-flex align-items-center border-bottom py-3">
    <img
      src="https://images.pexels.com/photos/1552636/pexels-photo-1552636.jpeg"
      alt={contact.name}
      className="rounded-circle me-4"
      style={{ width: "80px", height: "80px", objectFit: "cover" }}
    />
    <div className="flex-grow-1">
      <h5 className="mb-1">{contact.name}</h5>
      <p className="mb-0 text-muted small">
        <i className="fas fa-map-marker-alt me-2"></i>{contact.address}
      </p>
      <p className="mb-0 text-muted small">
        <i className="fas fa-phone me-2"></i>{contact.phone}
      </p>
      <p className="mb-0 text-muted small">
        <i className="fas fa-envelope me-2"></i>{contact.email}
      </p>
    </div>
    <div className="d-flex gap-3">
      <button className="btn btn-link p-0 text-dark" onClick={() => onEdit(contact)} aria-label="Edit contact">
        <i className="fas fa-pencil-alt"></i>
      </button>
      <button className="btn btn-link p-0 text-dark" onClick={() => onDelete(contact.id)} aria-label="Delete contact">
        <i className="fas fa-trash"></i>
      </button>
    </div>
  </div>
);

const Contacts = ({contacts, onEdit, onDelete}) => (
	<div>
		{contacts.map((contact) => (
			<ContactCard
			key={contact.id}
			contact={contact}
			onEdit={onEdit}
			onDelete={onDelete}
			
			/>
		))}
	</div>
);

export const Home = () => {
	const navigate = useNavigate();
	const [contacts, setContacts] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [pendingRemoveId, setPendingRemoveId] = useState(null);

	const fetchContacts = async () => {
		setIsLoading(true);
     await verifyAgenda();
		const response = await fetch(`https://playground.4geeks.com/contact/agendas/${Agenda_slug}/contacts`);
		const data = await response.json();
		setContacts(data.contacts);
		setIsLoading(false);
	}

  const verifyAgenda = async () => {
    const url = `https://playground.4geeks.com/contact/agendas/${Agenda_slug}`
    const response = await fetch(url)

    if(response.status === 404) {
      const url = `https://playground.4geeks.com/contact/agendas/${Agenda_slug}`
      const options = {
        method: 'POST',
        headers: { "Content-Type": "application/json" }
      }
      await fetch(url, options)
    }
  }

	useEffect(() => { fetchContacts(); }, []);

	const handleEdit = (contact) => { 
    navigate(`/update-contact?contact_id=${contact.id}&email=${contact.email}&phone=${contact.phone}&name=${contact.name}&address=${contact.address}`);
  }

	const handleRemoveRequest = (id) => setPendingRemoveId(id);
	const handleDeleteConfirm = async () => {
	 await fetch(
		`https://playground.4geeks.com/contact/agendas/${Agenda_slug}/contacts/${pendingRemoveId}`,
      { method: "DELETE" }
	 );
	 setContacts((prev) => prev.filter((c) => c.id !== pendingRemoveId));
     setPendingRemoveId(null);
	};
  return (
  <div className="container mt-4">
      <ConfirmRemoveModal
        show={pendingRemoveId !== null}
        onCancel={() => setPendingRemoveId(null)}
        onConfirm={handleDeleteConfirm}
      />
      {isLoading
        ? <div>Loading contacts...</div>
        : <Contacts contacts={contacts} onEdit={handleEdit} onDelete={handleRemoveRequest} />
      }
    </div> 
  );
}
