import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import Header from "./components/Header";
import SearchBox from "./components/SearchBox";
import "./Results.css";

export default function Results() {
  const location = useLocation();
  const { from, to, departureDate } = location.state || {};

  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openIndex, setOpenIndex] = useState(null);

  const navigate = useNavigate();


  const toggleDropdown = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    if (!from || !to || !departureDate) return;

    fetch(
      `https://funapiproxy-4mqabsrzhq-uc.a.run.app/flights?key=0&from=${from}&to=${to}&departureDate=${departureDate}&client=bixby&locale=IN`
    )
      .then((res) => res.json())
      .then((data) => {
        const completeFlights = data.results.filter(
          (flight) =>
            flight.from &&
            flight.to &&
            flight.gate &&
            flight.total_duration &&
            flight.price &&
            flight.price.amount
        );
        setFlights(completeFlights);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [from, to, departureDate]);

  return (
    <div className="blue-bg">
      <Header short={true} />

      <div className="searchbox-container">
        <SearchBox />
      </div>

      <div className="results-page">
        {loading && <p>Loading flights...</p>}
        {!loading && flights.length === 0 && <p>No flights found.</p>}

        {!loading &&
          flights.map((flight, index) => (
            <div
              key={index}
              className={`flight-card ${openIndex === index ? "expanded" : ""}`}
            >
              <div className="flight-row">
                
                <div className="logo-column">
                  {flight.from?.airlineLogoUrl && (
                    <img
                      src={flight.from.airlineLogoUrl}
                      alt="logo"
                      className="airline-logo"
                    />
                  )}
                </div>

                
                <div className="route-column">
                  <div className="iata">
                    {flight.from?.iata} - {flight.to?.iata}
                    <div className="gate">{flight.gate?.name}</div>
                  </div>
                  <div className="time-hour">
                  <div className="time">
                    {flight.from?.prettyTime} - {flight.to?.prettyTime}
                  </div>
                  <div className="hour">
                    {flight.total_duration?.h}h {flight.total_duration?.m}m
                  </div>
                </div>
                </div>

                {/* Stops */}
                <div className="direct-column">
                  <div className="direct-text">
                    {flight.totalStops === 0
                      ? "Direct"
                      : `${flight.totalStops} Stop(s)`}
                  </div>
                </div>

                {/* Price and Book button */}
                <div className="price-column">
                  <div className="flight-price">
                    {flight.price?.symbol}
                    {flight.price?.amount}
                  </div>
                  <button
                    className="book-btn"
                    onClick={() => navigate("/thankyou")}
                     
                  >
                    Book Now
                  </button>
                </div>

                {/* Dropdown toggle */}
                <div className="dropdown-toggle">
                  <button
                    onClick={() => toggleDropdown(index)}
                    className="dropdown-btn"
                  >
                    {openIndex === index ? (
                      <i className="fas fa-caret-up"></i>
                    ) : (
                      <i className="fas fa-caret-down"></i>
                    )}
                  </button>
                </div>
              </div>

              {/* Dropdown Details Section */}
              {openIndex === index && (
                <div className="dropdown-details">
                  <div className="dropdown-top-row">
                    <div className="dropdown-date">
                      {flight.from?.prettyDate || flight.to?.prettyDate}
                    </div>
                    <div className="logo">
                      {flight.from?.airlineLogoUrl && (
                        <img
                          src={flight.from.airlineLogoUrl}
                          alt="airline"
                          className="dropdown-logo"
                        />
                      )}
                    </div>
                    <div className="dropdown-middle-row">
                    <div className="dropdown-time">
                      {flight.from?.prettyTime} - {flight.to?.prettyTime}
                    </div>
                  </div>
                  <div className="dropdown-bottom-row">
                  <div className="dropdown-cities">
                    {flight.from?.info?.city} - {flight.to?.info?.city}
                  </div>
                  <div className="dropdown-airports">
                    {flight.from?.info?.name} - {flight.to?.info?.name}
                  </div>

                  <div className="dropdown-name">
                    <span>{flight.gate?.name}</span>
                  </div>
                  </div>
                  </div>
                  <div  className="dropdown-duration">
                  <div className="min">
                    {flight.total_duration?.h}h {flight.total_duration?.m}m
                  </div>

                  <div className="stops">Stops: {flight.totalStops}</div>
                </div>
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}

