import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { useDispatch } from "react-redux";
import { deleteContact } from "../Redux/actions";
import EditContact from "./EditContact";

const ContactCard = ({ _id, fullName, email, phoneNumber, birthDate }) => {
  const dispatch = useDispatch();

  const deleteC = () => {
    const confirm = window.confirm("are you sure to delete this contact ?");
    if (confirm) {
      dispatch(deleteContact(_id));
    }
  };

  return (
    <Card style={{ width: "18rem" }}>
      <Card.Body>
        <Card.Title>{fullName}</Card.Title>
        <Card.Text>
          <p>{email}</p>
          <p>{phoneNumber}</p>
          <p>{birthDate}</p>
        </Card.Text>
        {/* <Button variant="warning">Edit</Button> */}
        <EditContact _id={_id} fullName={fullName} email={email} phoneNumber={phoneNumber} birthDate={birthDate}/>
        <Button variant="danger" onClick={deleteC}>Delete</Button>
      </Card.Body>
    </Card>
  );
};

export default ContactCard;
