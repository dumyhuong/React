import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";
import FilterDramaTwoToneIcon from "@mui/icons-material/FilterDramaTwoTone";
import GpsFixedIcon from "@mui/icons-material/GpsFixed";

const Navbar = ({ onSearch, onLocation }) => {
  const [searchCity, setSearchCity] = useState("");

  const handleSearchClick = () => {
    if (searchCity.trim()) {
      onSearch(searchCity);
      setSearchCity("");
    }
  };

  const handleKeyPress = (event) => { if (event.key === "Enter") handleSearchClick(); };
  const handleCurrentLocationClick = () => { if (onLocation) onLocation(); };

  return (
    <nav style={{ justifyContent: "space-between", display: "flex", alignItems: "center", marginTop: "10px", padding: "10px 30px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
        <FilterDramaTwoToneIcon />
        <p style={{ fontWeight: "bold", fontSize: "20px" }}>Weather</p>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
        <TextField
          variant="outlined"
          placeholder="Search city 'London'"
          size="small"
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
          onKeyPress={handleKeyPress}
          style={{ backgroundColor: "white", borderRadius: "2rem", width: "22rem" }}
          InputProps={{ startAdornment: (<InputAdornment position="start"><SearchIcon /></InputAdornment>) }}
        />
        <Button variant="contained" onClick={handleSearchClick} style={{ borderRadius: "6px", backgroundColor: "#4B5550" }}>Search</Button>
      </div>

      <div onClick={handleCurrentLocationClick} style={{ marginTop: "1rem", fontSize: "16px", fontWeight: "700", backgroundColor: "#4B5550", height: "35px", width: "150px", color: "white", gap: "2px", borderRadius: "6px", alignItems: "center", display: "flex", justifyContent: "center", cursor: "pointer" }}>
        <GpsFixedIcon />
        <p style={{ fontSize: "14px" }}>Current Location</p>
      </div>
    </nav>
  );
};

export default Navbar;
