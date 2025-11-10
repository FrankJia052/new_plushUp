import { TextField, Modal, Typography, Box } from "@mui/material";
import React, { useState,useEffect } from "react";

const AuthorizationModal = () => {
  const [open, setOpen] = useState(true);
  const [code, setCode] = useState("");
  const handleClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    // if (code === "InAPulse5650") {
      handleClose();
    // }
  }, [code]);
  return (
    <Modal
      open={open}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box component="div" sx={style}>
        <Typography id="modal-modal-title" variant="h6" component="h2">
          Please Enter Passcode Below
        </Typography>
        <TextField
        hidden
        sx={{width:"100%",my:"20px"}}
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
          }}
        />
      </Box>
    </Modal>
  );
};

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius:"5px",
  boxShadow: 24,
  p: 4,
};

export default AuthorizationModal;
