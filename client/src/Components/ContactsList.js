import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getContacts } from "../Redux/actions";
import ContactCard from "./ContactCard";
import { useNavigate } from "react-router-dom";

const ContactsList = () => {
  const dispatch = useDispatch();

  const contacts = useSelector((state) => state.contacts);

  const navigate = useNavigate()

  useEffect(() => {
    dispatch(getContacts());
  }, []);

  const handleNavig = () => {
    navigate('/add')
  }

  return (
    <>
    <button onClick={handleNavig}>Add new contact</button>
    <div
      style={{
        display: "flex",
        justifyContent: "space-around",
        flexWrap: "wrap",
      }}
    >
      {contacts && contacts.map((el) => <ContactCard {...el} key={el._id} />)}
    </div>
    </>
  );
};

export default ContactsList;
