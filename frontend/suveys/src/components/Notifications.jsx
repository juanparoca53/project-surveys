import React from "react";
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

const Alert = React.forwardRef(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const Notifications = (props) => {
  return (
    <Snackbar
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
      open={props.switcher}
      onClose={props.close}
      autoHideDuration={3000}
      action={
        <IconButton
          aria-label="Cerrar"
          color="inherit"
          onClick={props.close}
          size="small"
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      }
    >
      <Alert onClose={props.close} severity={props.nottype}>
        {props.message}
      </Alert>
    </Snackbar>
  );
};

export default Notifications;
