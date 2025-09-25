import { useState } from "react";
import Modal from "react-modal";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import { useDispatch } from "react-redux";
import { updateContact } from "../Redux/actions";
import { useNavigate } from "react-router";

Modal.setAppElement("#root");

const EditContact = ({ _id, fullName, email, phoneNumber, birthDate }) => {
  const [modalIsOpen, setIsOpen] = useState(false);
  const [fullNameS, setName] = useState(fullName);
  const [emailS, setEmail] = useState(email);
  const [phoneNumberS, setPhone] = useState(phoneNumber);
  const [birthDateS, setBirth] = useState(birthDate);

  const dispatch = useDispatch()
  const navigate = useNavigate()

  function toggleModal() {
    setIsOpen(!modalIsOpen);
  }

  const updateC = () => {
    const updatedContact = {
        fullName: fullNameS,
        email: emailS,
        phoneNumber: phoneNumberS,
        birthDate: birthDateS
    }
    dispatch(updateContact(_id, updatedContact))
    toggleModal()
    navigate('/')
  }

  return (
    <div>
      <button onClick={toggleModal}>Edit</button>
      <Modal isOpen={modalIsOpen} onRequestClose={toggleModal}>
        <h2>Edit contact</h2>
        <button onClick={toggleModal}>Cancel</button>
        <Form>
          <Row className="mb-3">
            <Form.Group as={Col} md="4">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                required
                type="text"
                placeholder="Full name"
                onChange={(e) => setName(e.target.value)}
                value={fullNameS}
              />
            </Form.Group>
            <Form.Group as={Col} md="4">
              <Form.Label>Email</Form.Label>
              <Form.Control
                required
                type="email"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
                value={emailS}
              />
            </Form.Group>
            <Form.Group as={Col} md="4">
              <Form.Label>Phone number</Form.Label>
              <Form.Control
                required
                type="number"
                placeholder="Phone number"
                onChange={(e) => setPhone(e.target.value)}
                value={phoneNumberS}
              />
            </Form.Group>
          </Row>
          <Row className="mb-3">
            <Form.Group as={Col} md="4">
              <Form.Label>Birth date</Form.Label>
              <Form.Control
                required
                type="number"
                placeholder="Birth date"
                onChange={(e) => setBirth(e.target.value)}
                value={birthDateS}
              />
            </Form.Group>
          </Row>
          <Button onClick={updateC}>Edit contact</Button>
        </Form>
      </Modal>
    </div>
  );
};

export default EditContact;
