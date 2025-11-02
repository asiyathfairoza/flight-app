import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SearchBox.css";


export default function SearchBox() {
const navigate = useNavigate();


const [from, setFrom] = useState("");
const [to, setTo] = useState("");
const [date, setDate] = useState("");


const [fromSuggestions, setFromSuggestions] = useState([]);
const [toSuggestions, setToSuggestions] = useState([]);


const handleFromChange = async (value) => {
  setFrom(value);
  if (value.length > 0) {
    const response = await fetch(
      `https://autocomplete.travelpayouts.com/places2?term=${value}&types=airport&locale=en&max=7`
    );
    const data = await response.json();
    setFromSuggestions(data);
  } else {
    setFromSuggestions([]);
  }
};

const handleSelectFrom = (name) => {
  setFrom(name);
  setFromSuggestions([]);
};


const handleToChange = async (value) => {
  setTo(value);
  if (value.length > 0) {
    const response = await fetch(
      `https://autocomplete.travelpayouts.com/places2?term=${value}&types=airport&locale=en&max=7`
    );
    const data = await response.json();
    setToSuggestions(data);
  } else {
    setToSuggestions([]);
  }
};

const handleSelectTo = (name) => {
  setTo(name);
  setToSuggestions([]);
};


const handleSearch = () => {
    if (!from || !to || !date) {
      alert("Please fill all fields");
      return;
    }
    const fromCode = from.split(" - ")[0];
    const toCode = to.split(" - ")[0];
    navigate(`/results?from=${fromCode}&to=${toCode}&date=${date}`);
  
};
return (
<div className="search-bar">
  <div className="input-wrapper from">
    <i className="fas fa-plane-departure"></i>
    <input
      type="text"
      placeholder="Bengaluru (BLR)"
      value={from}
      onChange={(e) => handleFromChange(e.target.value)}
    />
    {fromSuggestions.length > 0 && (
  <ul className="suggestions">
    {fromSuggestions.map((place) => {
      const code = place.code || place.city_code || "";
      return (
        <li
          key={place.id || place.code}
          onClick={() => handleSelectFrom(`${code} - ${place.name}`)}
        >
          <span className="code-box">{code}</span> {place.name}
        </li>
      );
    })}
  </ul>
)}

  </div>

  <div className="input-wrapper to">
    <i className="fas fa-plane-arrival"></i>
    <input
      type="text"
      placeholder="Flying To?"
      value={to}
      onChange={(e) => handleToChange(e.target.value)}
    />
{toSuggestions.length > 0 && (
  <ul className="suggestions">
    {toSuggestions.map((place) => {
      const code = place.code || place.city_code || "";
      return (
        <li
          key={place.id || place.code}
          onClick={() => handleSelectTo(`${code} - ${place.name}`)}
        >
          <span className="code-box">{code}</span> {place.name}
        </li>
      );
    })}
  </ul>
)}
</div>

 <div className="input-wrapper date">
  <i className="fa-regular fa-calendar"></i>
  <input
    type="date"
    value={date}
    onChange={(e) => setDate(e.target.value)}
    onClick={(e) => e.target.showPicker?.()} 
  />
</div>


  <button className="search" onClick={handleSearch}>
    Search
  </button>
</div>
);
}
