import React, { useState } from "react";
import axios from 'axios'
import {button} from '@mui/material'

const MongoData=()=>{
    const [name,setName]=useState({name:'',email:"",pass:''})
    const handleChange=(e)=>{
        setName({...name,[e.target.name]:e.target.value})
    }
    const addItem=()=>{
     axios.post('http://localhost:5000/add',name)
     console.log(name)
    } 
    return(
        <>
        name<input onChange={handleChange} name="name"/>
        <br/>
        email<input onChange={handleChange} name="email"/>
        pass<input onChange={handleChange} name="pass"/>
        
        
        <button variant={"outlined"} onClick={addItem}>POST</button>
        </>
    )
}
export default MongoData


/*import React, { useState } from "react";
import axios from "axios";
import {
  Button,
  TextField,
  MenuItem,
  Typography,
  Box,
  Paper
} from "@mui/material";
import "./MongoData.css";

const MongoData = () => {
  const [name, setName] = useState({
    name: "",
    regNo: "",
    email: "",
    phone: "",
    department: "",
    year: "",
    pass: ""
  });

  const [status, setStatus] = useState({ text: "", isError: false });

  const handleChange = (e) => {
    setName({ ...name, [e.target.name]: e.target.value });
  };

  const addItem = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/add", name);
      console.log("Saved:", response.data);
      setStatus({ text: "Registration Successful!", isError: false });

      // Reset form fields
      setName({
        name: "",
        regNo: "",
        email: "",
        phone: "",
        department: "",
        year: "",
        pass: ""
      });
    } catch (error) {
      console.error("Error:", error);
      const errorMsg =
        error.response?.data?.message || "Failed to connect to server.";
      setStatus({ text: errorMsg, isError: true });
    }
  };

  return (
    <div className="registration-wrapper">
      <Paper className="registration-card">
        <div className="college-header">
          <Typography variant="h5" className="college-title">
            Muthayammal Engineering College
          </Typography>
          <Typography variant="subtitle1" className="college-subtitle">
            Student Registration Portal
          </Typography>
        </div>

        <Box component="form" onSubmit={addItem}>
          <TextField
            fullWidth
            label="Full Name"
            name="name"
            variant="outlined"
            value={name.name}
            onChange={handleChange}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Register Number"
            name="regNo"
            variant="outlined"
            value={name.regNo}
            onChange={handleChange}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Email Address"
            name="email"
            type="email"
            variant="outlined"
            value={name.email}
            onChange={handleChange}
            margin="normal"
            required
          />

          <TextField
            fullWidth
            label="Phone Number"
            name="phone"
            type="tel"
            variant="outlined"
            value={name.phone}
            onChange={handleChange}
            margin="normal"
            required
          />

          <TextField
            select
            fullWidth
            label="Department"
            name="department"
            variant="outlined"
            value={name.department}
            onChange={handleChange}
            margin="normal"
            required
          >
            <MenuItem value="CSE">Computer Science & Engineering (CSE)</MenuItem>
            <MenuItem value="IT">Information Technology (IT)</MenuItem>
            <MenuItem value="ECE">Electronics & Communication (ECE)</MenuItem>
            <MenuItem value="EEE">Electrical & Electronics (EEE)</MenuItem>
            <MenuItem value="MECH">Mechanical Engineering (MECH)</MenuItem>
            <MenuItem value="AI&DS">Artificial Intelligence & Data Science (AI&DS)</MenuItem>
          </TextField>

          <TextField
            select
            fullWidth
            label="Year of Study"
            name="year"
            variant="outlined"
            value={name.year}
            onChange={handleChange}
            margin="normal"
            required
          >
            <MenuItem value="1st Year">1st Year</MenuItem>
            <MenuItem value="2nd Year">2nd Year</MenuItem>
            <MenuItem value="3rd Year">3rd Year</MenuItem>
            <MenuItem value="4th Year">4th Year</MenuItem>
          </TextField>

          <TextField
            fullWidth
            label="Password"
            name="pass"
            type="password"
            variant="outlined"
            value={name.pass}
            onChange={handleChange}
            margin="normal"
            required
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            className="submit-btn"
          >
            POST / Register
          </Button>
        </Box>

        {status.text && (
          <Typography
            variant="body1"
            className="status-message"
            style={{ color: status.isError ? "#d32f2f" : "#2e7d32" }}
          >
            {status.text}
          </Typography>
        )}
      </Paper>
    </div>
  );
};

export default MongoData;*/
