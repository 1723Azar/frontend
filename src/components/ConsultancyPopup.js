import { useState } from "react";
import { Modal, Button } from "react-bootstrap";
import ConsultancyForm from "./ConsultancyForm";

function ConsultancyPopup() {

  const [show, setShow] = useState(false);

  return (

    <>
      {/* Floating Icon */}
      <div
        onClick={() => setShow(true)}
        style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",
          background: "#111",
          color: "white",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
          fontSize: "24px",
          boxShadow: "0 0 10px rgba(0,0,0,0.4)",
          zIndex: 1000
        }}
      >
        💬
      </div>


      {/* Popup Modal */}
      <Modal show={show} onHide={() => setShow(false)} centered>

        <Modal.Header closeButton>
          <Modal.Title>Free Consultancy</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <ConsultancyForm />
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Close
          </Button>
        </Modal.Footer>

      </Modal>
    </>
  );
}

export default ConsultancyPopup;
