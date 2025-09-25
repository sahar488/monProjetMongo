import { useState } from "react";
import Button from "react-bootstrap/Button";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import { addContact } from "../Redux/actions";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const AddContact = () => {
  const [fullName, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhone] = useState(0);
  const [birthDate, setBirth] = useState(0);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleNavig = () => {
    navigate("/");
  };

  const addC = () => {
    const newContact = {
      fullName,
      email,
      phoneNumber,
      birthDate,
    };
    dispatch(addContact(newContact));
    navigate('/')
  };

  return (
    <>
      <button onClick={handleNavig}>Contact list</button>
      <Form>
        <Row className="mb-3">
          <Form.Group as={Col} md="4">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              required
              type="text"
              placeholder="Full name"
              onChange={(e) => setName(e.target.value)}
            />
          </Form.Group>
          <Form.Group as={Col} md="4">
            <Form.Label>Email</Form.Label>
            <Form.Control
              required
              type="email"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>
          <Form.Group as={Col} md="4">
            <Form.Label>Phone number</Form.Label>
            <Form.Control
              required
              type="number"
              placeholder="Phone number"
              onChange={(e) => setPhone(e.target.value)}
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
            />
          </Form.Group>
        </Row>
        <Button onClick={addC}>Add contact</Button>
      </Form>
    </>
  );
};

export default AddContact;
