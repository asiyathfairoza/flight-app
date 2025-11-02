import React, { useState } from "react";
import "./Home.css";
import indiaFlag from './assets/india.png';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { useNavigate } from "react-router-dom";



                  // <----------BLUE PART------------>
 
function Home() {
const navigate = useNavigate();
const [from, setFrom] = useState("");
const [to, setTo] = useState("");
const [date, setDate] = useState("");

// For autocomplete suggestions
const [fromSuggestions, setFromSuggestions] = useState([]);
const [toSuggestions, setToSuggestions] = useState([]);

// Handle From input changes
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

// Handle To input changes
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
  navigate("/results", { state: { from, to, departureDate: date } });
};

  return (
    <div className="header">
      <div className="nav-bar">
        <a href="/"><img src="https://farefirst-web-clone.vercel.app/static/media/logo-image.eeba4fd7fd9a816a2158b19b00c79da4.svg" className="logo"/></a>
        <ul className="nav-menu">
          <li><a href="/"target="_blank">Flights</a></li>
          <li><a href="https://www.farefirst.com/hotels" target="_blank">Hotels</a></li>
          <li><a href="https://www.farefirst.com/cars"target="_blank">Cars</a></li>
          <li><a href="https://www.farefirst.com/nomad"target="_blank">Normad</a></li>
          <li><a href="https://www.farefirst.com/esim"target="_blank">eSIM <span className="badge">New</span></a></li>
          <li><a href="https://www.farefirst.com/visa"target="_blank">Visa</a></li>
          <li><a href="https://www.farefirst.com/experience"target="_blank">Experience</a></li>
        </ul>
        <ul className="nav-deals">
          <li><a href="https://www.farefirst.com/in/offers"target="_blank">Offers </a></li>

          <li><a href="https://www.farefirst.com/#"target="_blank">
          <img src={indiaFlag}
               alt="Indian Flag"
               className="flag">
          </img>
                INR
          </a></li>
          <li><a href="https://www.farefirst.com/login"target="_blank">Login</a></li>
        </ul>
          <hr></hr>
      </div>
    <div className="hero">
        <h1>Book a Flight</h1>
        <p>Search Hundreds Of Travel Site At Once</p>
{/* --------------------------------------------------------------------------------------- */}
<div className="search-bar">
  <div className="input-wrapper from">
    <i className="fas fa-plane-departure"></i>
    <input
      type="text"
      placeholder="Flying From?"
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
      <div className="txt-container">
        <div className="txt1">
          <i className="fa-solid fa-route feature-icon" ></i>
          <h2>Explore the World</h2>
          <p>Start to discover. We will help you to visit<br></br>
          any place you can imagine</p>
        </div>
        <div className="txt1">
          <i className="fa-solid fa-user-gear feature-icon" ></i>
          <h2>Personalized Offers</h2>
          <p>Save more with offers and coupons<br></br>
             personalized for your travel needs</p>
        </div>
        <div className="txt1">
          <i className="fa-solid fa-book-open-reader feature-icon" ></i>
          <h2>Book Smart</h2>
          <p>Find cheapest flight deals from several<br></br>
          websites across the world with ease</p>
          </div>
      </div>
    </div>


          {/* -------------White Section Below Blue Section --------------------- */}
      
    <div className="main-section">
      <p>Compare prices among leading airlines and travel agencies</p>
      <div className="brand">
          <a href="https://www.kiwi.com/en/"target="_blank"><img src="https://www.farefirst.com/_next/static/images/kiwi-6d6faae7923dd59d31fd079f3da9139c.png"className="kiwi"/></a>
          <a href="https://www.expedia.com/"target="_blank"><img src="https://www.farefirst.com/_next/static/images/expedia-cbf6310a605b1e467dd2caadd3c916e0.png" className="expedia"/></a>
          <a href="https://www.flightnetwork.com/"target="_blank"><img src="https://www.farefirst.com/_next/static/images/flightnetwork-916509500f263370e4f99757270bfc60.png" className="flightnetwork"/></a>
          <a href="https://www.goindigo.in/"target="_blank"><img src="https://www.farefirst.com/_next/static/images/indigo-ab7c5820db82f02041e122f29035c0f1.png" className="indigo"/></a>
          <a href="https://www.yatra.com/"target="_blank"><img src="https://www.farefirst.com/_next/static/images/yatra-305bb32277f5fe044fd87612799b7627.png" className="yatra"/></a>
      </div>
    </div>


           {/* -------------Off-White Section Below White Section --------------------- */}
    <div className="offers">
      <div className="offer-text">
        <h3>Best flight offers & hotel deals</h3>
        <a href="https://www.farefirst.com/in/offers"target="_blank" className="see-all">See all </a>
      </div>
        <img src="https://farefirst-web-clone.vercel.app/static/media/offerImage.1840467e16aeea431197.png" alt="offer" className="offer-image"/>
    

       <div className="offer-links">
        <div className="box">
        <a href="https://www.farefirst.com/in/offers/169/up-to-20-off-on-economy-class-tickets-qatar-airways-169"target="_blank">Up to 20% Off on Economy Class Tickets - Qatar Airways</a>
        </div> 
        </div>
      </div>

      

            {/* -------------White Section Below Off-White Section --------------------- */}
    <div className="Destinations">
      <h2>Top Destinations</h2>
      <p>The most searched countries in FareFirst</p>

    <div className="set1">
      <div className="img-box">
        <h3 className="text">Spain<br></br>#spainindetail</h3>
      <img src="https://zen.wego.com/cdn-cgi/image/format=auto,quality=75,width=768/web/cms/destinations/country/es/herodir/en/01_346515823.jpg"alt="spain"className="spain-img" />
      </div>

      <div className="img-box">
        <h3 className="text">Turkey<br></br>Be out guest</h3>
      <img src="https://media.worldnomads.com/Explore/middle-east/hagia-sophia-church-istanbul-turkey-gettyimages-skaman306.jpg"alt="turkey"className="turkey-img"/>
      </div>

      <div className="img-box">
        <h3 className="text">Morocco<br></br>Much More</h3>
      <img src="https://wander-lush.org/wp-content/uploads/2022/12/Most-beautiful-places-in-Morocco-DP-Ait-Benhaddou.jpg"alt="morocco"className="morocco-img"/>
      </div>
    </div>


    <div className="set2">
      <div className="img-box">
        <h3 className="text">France<br></br>Rendez vous en France</h3>
      <img src="https://www.royalcaribbean.com/media-assets/pmc/content/dam/shore-x/paris-le-havre-leh/lh17-paris-sightseeing-without-lunch/stock-photo-skyline-of-paris-with-eiffel-tower-at-sunset-in-paris-france-eiffel-tower-is-one-of-the-most-752725282.jpg?w=1920"alt="france"className="france-img"/>
      </div>

      <div className="img-box">
        <h3 className="text">Thailand<br></br>Amazing Thailand</h3>
      <img src="https://blog.bangkokair.com/wp-content/uploads/2024/10/Cover_bangkok-travel-guide-thailand-capital.jpg"alt="thailand"className="thailand-img"/>
      </div>

      <div className="img-box">
        <h3 className="text">Mexico<br></br>Live it Believe it</h3>
      <img src="https://www.datocms-assets.com/32623/1740433865-basilica_mexico_city-2.png"alt="mexico"className="mexico-img"/>
    </div>
    </div>
     </div>



             {/* -------------Blue Section Below White Section --------------------- */}
    <div className="dwnld-app">
        <h2>Download Our App</h2>
        <p>Unlock a world of travel possibilities with the FareFirst<br></br>app - the best travel app for your mobile device.</p>
          <div className="app-phone">
            <img 
              src="https://www.farefirst.com/_next/static/images/phone-mockup-white-424121b474f2ea2732aa32f2c197eda6.png"
              alt="download-app" 
              className="phone"/>
          </div>

      <div className="app-links">
        <div className="link1">
          <a href="https://play.google.com/store/apps/details?id=com.cheapflightsapp.flightbooking"target="_blank"><img src="https://www.farefirst.com/_next/static/images/google_play-85d3a2ef76c7c469446ac50038993189.svg"alt="google-play" className="google-play"/></a>
          <a href="https://itunes.apple.com/in/app/farefirst-flights-hotels/id1435065486?mt=8"target="_blank"><img src="https://www.farefirst.com/_next/static/images/app_store-4bc41aa41bd1959a0a6df9e24a10cb74.svg"alt="app-store" className="app-store"/></a>
          <a href="https://appgallery.huawei.com/app/C101289807"target="_blank"><img src="https://farefirst-web-clone.vercel.app/static/media/huawei.004c6826532838f6c04caae84f9d9a95.svg" alt="app-gallery" className="app-gallery"/></a>
        </div>
        <div className="link2">
          <a href="https://indusapp.store/1fqc7np3"target="_blank"><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAlgAAAC0CAMAAAB/oaI+AAACuFBMVEUAAAArKyv///+4NDJLfL6ZV6ItkEThaCXoliPtNUn19fWtra01NTUxMTGMjIzy8vLp6ena2trKysri4uL8/Py/v7/Pz898fHxVVVXw8PD5+fmHh4ciIiK1tbUoKCh3d3ckJCTr6+u8vLxEREQaGhr+/v6kpKSqqqqPj49vb28YGBg3NzfV1dVzc3NoaGibm5v09PRJSUn7+/tgYGDt7e3n5+cgICDl5eXDw8MvLy/v7+96enosLCyAgIBZWVlRUVHX19ewsLCfn5+VlZWSkpLf39/o6OjU1NTd3d3Nzc25ublNTU34+PjCwsK+vr45OTnHx8dsbGyioqKDg4M/Pz8eHh7R0dGJiYlCQkKoqKiYmJheXl6mpqY9PT07Ozv39/fFxcVlZWWenp6RkZFPT08zMzOysrIcHBzZ2dlcXFxXV1cmCgt0dHRxcXHk5OTc3NwqKipVFhjh4eGamppiYmI2DhAuDA0cEAQqiUCdLCuQJijJycm3NDIfZC+uMS8RHCuCJSMeCAgmFAaGTI4ogj2pMC5HdrRDb6rcZiR0ISBcGRkQNBiFPRZJFBQYBwZ+R4XmM0ayMjCkLiyWKCrllCLTYiJoGx1jQA+srKySU5ugJDGGHygVRCBxHSDJgh4aDxyvcRp9URMIGgwtHQdJers+Z540VoR2Q33qNEgbLETKLT6+Kjq0KDcjcjYVIjQhbDO0MzEqGC0NFyPfkCK9Vx+gShpEEhNAERJqMRFQJQ05JQk0IQgyFwiUlJSTk5NpPG9jOGlcNGEhN1RCJkY7Ij98ISPSiCCsTxyTRBhRFxZ0SxJDHwtCKwo7YZRyQXksSXAdMErWMEGqJjUaVCclFSfFWyG8eRwKERqVYBZ9ORUmPl9OLFJHKUvfMUQnfDsYTSXbjiHIXSGcZRhRNQxRLlU1HjgcWCk6GwoSXZRQAAAAAXRSTlMAQObYZgAAGVNJREFUeNrs0rENgDAAA7Dy/9MoMwwMZIhk3+Dz7oKPzoNU/EQrSrSiRCtKvKLDKzq8osMrOryiwys6vKLDK0IsRohFhVd0eEWHWFR4RYdYhFhsEIsQiw1e0SEWIRYbxCLEYoNYhFhsEIsQiw1iEWKxQSxCLDaIRYjFBrEIsdggFiEWG8QixGKDWIRYbBCLEIsNYhFisUEsbvbt9aetOgDjuM/DC0gF20LLpbRQLt242dEyyrUCknJnMEa5Ixe5Ttim0xCdMZHExBg08YIzMTEz+xPcdHPTl25ue6vRd15e+G94fr9zTk8PLaTofGHWzytOlz45y/muPTkLQjqstP+HY4e1c+fRo293cYi7t+7fu7d3ewfHki2s5pTALDq+FC59rgWaluxVaCorK6EKZedAcUkZgCB/btdWcVC0wh/eVhcNxlvVIcVqSzTxJA0lxkmvtrgRp2ZktqCgYcS8VwJdi3JUgyfCMcO6/uDab1lZX/38yyMkcXdvP1O6dwvHcN4m9ORNjFV7YfCXW6nom6uF5LH1dECq8ng8FZCWbZ3ixQFl4FVI7gHbMASb7QxUxqJFLl6OTzisvHUbkhwSGiPlk4UwGbQZno4d9zRGmk9NQVexZqOibO65+L1yaLy9ytESngjHC+vLrJhr13HQXqbhxkOkrIGsLysrszpIayk0lwbI+ouj+XkOugoglJLLEEIRklUQovnMDwHIFb1EIXhzWQeBzEe8lk6ydWN0Qlm0FiCmiOSiG5pcBk+XlZ0WAY7mIE6hOElNl3Hc6iIdL0I146AlcmU0skA+v67vka360CYV1XgiHCusa59kGX54BLOb72bG+ek2UtVAPtPe3r763NoQLSeg6iLt4+uAO2ylYxaK+QX2QahdWLBwAMJgE58H1OvnaANwRFh9pL22Bm532CUWNRXkMF2F0OSyM9De3lJ7zk42dcBQKE5SEzKOW8ZPuBgchzDnY+OrISDaYaXjsr7nCPrOQuWhy5EOK8HOz1kmP9xBvF8zzfZ3kaIG8llIU3n0nYdQ5eJAFFKti41TANYvkpVQtLF5mZ0tUISDrIAil68M07IKHB5WFWOLg0E2zkPVTWt2E5uhyWW+G0JNFWlfR0yhPMlkx6VkGIoGF3u8kGonaN3W9i6M6ucRCnKxKB1WggefZJldQ5y/9jMPuI8UGWEhbOFwFAo7GYDGQ56CYpScV49PrdBWCMUJuiDksr+aHAMODas9frGfLIBU0s9R5XAIKiMsuJsY9ENzVFhTxulNQrNFlmt7E8sMQloiL6fDSnBddGX2JQz3Mw/av4tUmMKqHObQFoB5chS62iI1n7B2g2LhEqwOeRE3uAhAhhXKZdE8ZFidEMxh+cnPoFsqYjOkBp+rAG3kLFRGWNh00QbNUWHNqzd8JWSeF7pX6ND3GsjzEM6w56w1HdZBD7ISfLED3e6NzAS/IhWmsFBFedNUQM5At24nswHU+uSLOWQtcumBwiVvnGVY6x1WruHQsL4jl6CrtdOeDWGMfS/A6+LzEExhlTTSF4LqqLDaRDjyhX7EeMgObS+niPIk3a+w258O66Cda1kJvroD3e39zAQ/IRXmsLbIAQBzdIQR069dpR42u4EGDgHLvABgkKc3AcjrF8UwOXJoWF10TEEX7WePXCzpZReATuatQmEKq3JD7kmym7HzqgrteAsKd0Eem6GoJssRs0y2aXuhp9nvBRBwuSrSYSW4/kNWoqvQ/ZqZBFJhDmuTXARQTusSdKKYBkDeaL8AzIj0/PX0AjPqwwb1+mHVwrUaeK8khqUursYvtsrFtiGKTKoc3IZkhCV7roCukDGj5mPrOQgF5GXEnCOr9L1Bh0/kf4L2ynRYCb5VbrGOuMnay0xiFykxwor9u/dwaBsxi+RzUKz4OAv3IquBF/roB0Z5EoLWQxVdm/COJoalLtbGL5bJxTN0PFNcXOwZ4lr8kFTTSb4AXSFZ1qd6GjCFtQShlJxGTBVZrO+58+S6lZ/BX58Oy+SfhbWDFJjDKlYvzylyErpoLxmAYOMk5osWRiDSOIlQhKUQtB5KmjhwWFjT5CB0Jb28IBeHqLPXGkMqpQeWQJX0HutUIDC4uTxEWw4UfrIZMXNkdWyvnC5ghOxIh5Xozm9HfhXeejczwbtIhTmsLgYLIK/SGHShiH6FJ7iGLUZCAMaYj2yLqwKC3sP3LPK7F7kBwRzWOXILuqkIe8XiWTqa7EITXW3GkGreQis0R9y8T2pfehXkhBc6JzkS2ztLTmGLZUiHlSDpzfsn30L38PfMBDeRClNYhTZOtACoGWKZGxq/gxchPc8J7yKHAdGE7dK29n8xRg8XePHScNKwBoeYF1vsdnBafduE9toQrxhDKid956A5IizUMQKhnpYAdC72xO3Vs9g7wOJ0WMl8eeTjBtxM/MC6jdQYYbmbHY5XIXh8DENV2UlLNaRCNs5aOAlFhSUYWOOLEIweii2OZ5qThhX1MLYYbaJlFkDOaY5BNcqFkDEkzLpo90JzRFg1XQxC6PZxQD/lMQYvw9g7w+HZsvrxdFjJ3MlK8AuEHyHcSgjrxgdIiRHWVDnZD2mliWVLEEIzZFclVEFXFzkFxaVePtOa8FzT28+iJtohmMPCCmOLa9rilvFsa9LB0vihUFsZfaXQHREWuskQhCYyHIUwY2VdNoy9sKt+jRs16bCS+uWTgx9YEF766CUI9w9+YD1EihrI/Onpk+VW0jWnJ+Q/TS5uza8Un6ZvYx2afjpohbTMIf0BptED/EEyFpa12akZARC2kB7/fKGy6FAXlQRboBqPsF8davVMT3dd8ZEXCmE4IqxqMgAh0ETmF0xNFdSRF1biTyzbTnIZ6bCS2v3iwOPRqxBezvgUwt19c1c3kaoG6lq73dBVF5G0iE6uzEN3grHPtDaSNqiMsEryjbDiDEIxqSz6LFR45GIFOQfdMG3qkMZVZ+rqiLAC5DnttQ3xxgWSTefNJ+YhuYJ0WMld/yJJV/gw452XINy9Ed/VHlIWcEqe7gqYFDR3Rvp6T27CcL7c6SyFNOIUP2pmnKcqIa0oL5+A4Iwzoi1e6Yxc7D0ZgBR2Ogeh8zudATkklHdtu2E27nQWHnLsdI6FoDo7UBeJ1J3ZhOnE5F/RA8Wgx9mBJ8JxwsLOH3Hfg39Cei8jI+Nz7Y/3Ys8c9m/jcagJRfEYycV1/LdCIaSJsI7lzz9+kJ9WP1/dgfT1WxmKl6HavXXzxu8/3dt7iLQn3FM4putXH3x5NfbbFC99nCG88z50u7u7O0h74j2Ff+Pt1zNUb76PtLTHFdY3b2To3vn0baSlPZaw3nsrw/Dmx68h7W927qSniTCO43h+/yZNakEoFglUccEi4kYRRRRURBQXRFlEEQXFvSpWbQOEGkjgAATCkhgjeOFEFIInPOnNg0f1rN58HfZ5Zsp0+kynLdKkDf0cO3Ty0Pnm6TOdyST9d1j9rglDkG6XE5IxJK1x0YY16nI7+z2jr3sGDRpedff0DX3tmRpG0hoXNqzZP4tdxq6FmVkw7DQwvG74fZp+P276/sPlRNLaEiasWW+XUTLgBefsNYTzygOJe37cxM19f4ekNUU/rJEBo+L3CJjhj4Yw/BFNz5kU88m1/ZqiGxbvSjHAyxrrCzdh9YObHjcFmPvQjxgpa2TqkBRHdMOSulL8BuM26OsDN2oKMoUYqbGTT1EekuKHXliLxmBeMIP6E9YoGOcHU5A5F2JiK0m2ICl+6IQ12yWE1QVmSP+U0APGZRLMIwaSYcUnnbBmjKIR+Lh1Twx7wL01idzQ5Giw+WTdx0rEOqzzNllFCmKnKcumkrXPgcSmE9aiUfQTPs5X4ZdYYx9MonfQlEbcF6xEjMO6vo78Og8hZlooWHF65nkkMJ2wuowiL3z6Jw06hsC435tEb6GJJPlYiRiHlU/LrHcQMztJy+ZNSFhRhrUIn7E1FFY7KZoRM9phWc1IWDphDWjPWOHC6gPj0QqrBxriOixHKSmqESPaYSX2A0t1wvIaRX/g0z8YweJda431GhriOqysHFJYyxAbocM6m4sEtZKzQs9Hg45uJ5gpk2DOCQ1xHVYlBTqK2FDC2nOJ60wjif0YEpROWBgI8TvWsEHPxDcwo+MRLrHiOqzTxKUTdxixoYQFv/o24jqQoPTC+iuENQNmKpJLOuIPWb/c0CKE1bjT7HMyD4DDVm9+U297CMHxhv1m886qWzuEsAremH0KmuCXeo29kH8cyw69tN3eafZrTUUo5XbistKIqW6CIjefv/kA29+WKt9gWiocCPDQzJx6BsDRXO/7y4LLuQhBDGvHYeLMCHTHtp+NW/Flk/R6vllUof68XrxRbe1QDSavoUW949up8obW5Q+v7Oh+ttNVCAsLRrUFcAZ9E+A8v4Sle0RhFZqJ2wyHhWTrKssQ4FDVEZKVrA8K6yZJ9sGvirgMyOrOFZNKJULZQtyJ3RZpGDehaCCuBoX1OSRLu7xjuUl58DY0Wkhmv9QYaVg4Sdx2LEu5nUOCJ2DaSRTwBMNn+WkksMEvt7mNBB3gNhNXivJ8YrY9Wo2wZoPubpgF4zKEMQRueFy4oBNJWDvk/+WiI5sU6Zex7MYD1Sn5DVVYeSTZFXyIzkDSso2CbEco5/wfci1xj6FYT9zBrZmksGaWQZK6gbiCvSWkyG7QD0vYfS38DpSQhiwwG0mkPMHw1kHS0AGZo9ROov3gtsuR7s4g7siBlYQl8nYFX4GGZzLSG/2WAs4Mx6cRZViWUgqUvRey1CIKVHwpsrD2gHtCFHFYTTXEFOf5p66zYljZtaRSU6gOK6NYfbSrIgyrOWhZl1VM0YZVJ3dFmk5BcjSNKGxYF9ppdcPCzAJPi92cDElfryGcHkic7MZk5vu8C9GGZSW1akgKW0nNGk1YZWeiCOvmOmJKc5FqJyZHDMsePM7P6rCCN2ffjWrGyoTEwRpf0YyVV6MbVlkJRRCW3braYaF85Kd30ftzBLJvBl29E5PdgxPvIPO87vnx4+3XJSDasET7wN1JI0HkYV0n0TkIVLPbRgAlxF0VjrxgQ54qLMHJyMKqV6//Wu16YZ0lDUUp8te5bljNFCYstSPXVyUskefrt08ez9JwX/eEQTDZtzQGxtkPUfRhZT+3WKqP2En1rXCPZCXV7OGhbdGF1UGStgfttbLQz3/JIO6FcniytMIqeuobyIbl3guCwrJuq7FYatJzSNJZF0lYuVfUK6EiklwotXDp1sABVWw8oyglydOt8NlEsmL/O1VhlT8gSU56p4UpDRGWPe0525wpjF4/rOg5Xd29QUurITdEKw+rePOBqykpjS8rSXKiEMxB4qwZD31bd58/ui2qsOpJUv+PvbvpaSKI4zju75/2UktbsCqtiqBUEbS2WhQFpFUBBRULiCAgPqPGR9SDDxETokYT483owXjxIV6MevHksx59OJiYqEd9H7Y7s8vOTtlSLAi6nxsstKX7ZWc6u033Ij0ebWcySJZ3hxxWYF087HQ658ZziZklhuWIrep2Orfnl/AUIp3DCKugYwP7K5fyAYuYopLGMmfSIY9Q+swCjbODmB1IChMTecF/M+7WhzV3AylCu2qalM0HhgirIt7OPgNUkOWwuGf6tB6fgeiPw1oDLkp8qqP/6fXaJ5OszyQstdK5SO8kD7wQwCrW75QcKaypxWByIvyOeFjGtfPd/BvVJmE5ipIiAeJixeIEPA6uLFcNy6iFB+xoQtICYlpgeLm6VrhhF7jS1GF1IUOT8CeuDHZ1A6YyD8thXDEqqkLCFmmdPphJWF3i8yyT93YUCcfqWRX5QlhCojPbiMUn7L96qFqX8H1oEpZA96lPlcTkpA2rlR+C/CVQTCcmnDqsRcTUpAmrHSayHxaOn+dz9mcwl3lYUag6SeHLQUKBNpNRdWcSVgsx/l2FSKN0oX62HeN3awzLC80OUhQJ+28+VDk+4UicNqzAwunFgDjFLk4XlnMhMc1gZpDCVyaFJXTXlCYsmMpSWP1Pobmtrolyd368evn6LSSZh1UB1apUYbmgOpZJWPleYno258BcVRFLcLZ+1zYYw4pAUyGFJWS0YmWGYbWdlA6PpenCWhPgM/d2MaxImrCc5mH5IctuWJ/vX7LZbHcvf3qkL+sGmLcDdub6O0gyXXkfbliFmYRV2kGqnq4ymOlk+6i2FUk17Ktcp3HlPU1YJRmEJelrzDCs6W4eZSOyGpYbgqyH1Z/Iirv86SsAdnHWRbbI8OXVLbvq1us74MZVWMjJDRAXiFZvwdB4ghXsZ3Jq2TMcHNWwHD5FyEvM0XBGYTnrSNFzAhMqrEeXbTr3oTj++NxVNgpet+s9gGpchYX2Cho0pxFDiggrSaX7SHFiVMNatFQRrJzaQ4qbGYW1UXsxOaHCenTXJrgHxYXTUAzYRS/Bja+wgJIi/VnjAqS2l5hu8YVZ/aiGBWMQta0ZhLWLmLpiTKiw7tk48Zh17T2SftgNbr0DM97CQlWDnzTLq2EgLB2FwIVJsWSMwur2sT966fDDqvTyh7wHEyqsNzajS/1IOqUMhAN2owEoxl9YQLhtA6kCh5HKNr7VzTmIOTg2YfFzLT0Lhh1Wk4eYbZhYYV22ST5B884u+4Wk8RgWED9CKnc7ZIV5lFrzKIclniz0Lxp2WAuJqcfECqvfJrsEzSu77CUU4zIsoFJLKwpZ2E+p1RcIYdWlCWv36ITVdNQY1hpiotv/KKziMQ/roS2Fr1B9tMsegBndsJxCWO3EHAZXGpPC4pr4mV4KFEAym4ZQtEoIy5EmrObRCSt8xBBW0McTaIR5WNvdqcIqg2rMw3pjS6Efqgd22XUw2QyrUJpI7BHCaiWmWhjThLCkFKgRkg4agtclhEW9xqts6oSw5kBV5hCOYenmWLn6OVYLMYXgdvrEsMr4QOhfDFEL/343uHzSh1VpPOM5938Nq5QMO6y4Qwgrx3g6fnZg6LCCxCyFUWEbKdx1GvWKqh1iWCfALaslRa4Qlr8A3EliWoYVVrtDf8Vm3PgfMIfEsNqImQyDRcTsBDdNCCtouGyiYNeYh/XZlsJTqF7aZR/BZDMseElRrsbQEhHCmklMLd8HTVNo6LBmENMJoz3l/MBYo8mvJ0VEDKs8rhbMw8sTwqLJOVCUTuOlHcpkHat8j3CY6eqF4oBDDOsQMeVhcMacZ/WClySEtYqYqVV8s2dcTN7vQvPdLvsOJqthnSXu7C6Xq2TfciIhLKwkJrDxhMvV3OYlMayy7Zrw2tCQQ+HWACU5WuVRhdp5WKp18xMPpCtK3GoxLPJXbHO51jT4iJkSNgmrc65iTzCPP+5py6BYQoxnX4mrJOYhEsKK+9Q+pldqDjnZOi/ni+12uWJTSAzL6VE3N6x1uTqmeGnMw8Ilm+Q+NE9u2SVgshvWdJIIYc0jkRhWZc8SDWkKoBGHms2FGNREjEsXliwUF8KSnC01CUvSIQx1Eh7WQkplv+7MlGyteqZK9BfC+pZygVTz2m70E0x2wyrMMw+rrM8srBJKYT0kbmEViuOt5JmGtQnmYdUgg7B8YTBxn0lYhZTSSjbN32AWFhr/flhPpRXSD9D5Ii283wGT3bCwgER+MSxsJYHXny4sbyeMcogJQq+LFH0zdWF5l5Ag0CiG5Zf6ziSsXeBK55DA79WFFTYLqzhm/E0hLKw3bB77sPDQMBje+wq9d+JgeOsJuCyHBfGt5kcOG8LCLC/pzGhOE1bABYka5wro5fN3F87Vr7x3riQdXzXEsLZViAfHpgzC8s6Cpkooy7tIv0C6yiwsFFcE9A/wwBQxrC3C3KHu8F8IC28uC109Aidc5sddf4vh4h2shjDqz4Fh5WXlCnDV67S0/AsPHiNmEbhluwfnoOUneheToi31ANaTVw3ZRsPloeKbO1v0YSHY5yVuSV4chrBK9jaHSBXp6EZKXSTzL9y6DIMKV9cG1KymHWrKJUWl9gTJisAUrOlbQoy3Pr6i1jDKl5ZEvcTlHp4prhM2CI0y2Q8LDwfLuvuhH0ZfHthVH59g2Oa4HQmRk2o2ypdFW6Ha2+dICO3ohWr79IaoJ+RwL6+Y4QTaQsnNnm5owi2bcosSNxltzgfiPuXmFyPppMcxyLd8fcfsmZD1bmLbn0PUEHIkuJ8LYaF9bdvyxIMpj8aql0EKC4jH1kUcIV/t2cUHMITgSocgVB6dVVkFUeuMWUc9bvfyza4qlO5TnqUpe5RyEncvc8+Dam51Q7QuFFq+fmsZeucrW/s6odk7I7a/zp3YvK0JyFNu2BOEYqvy5K3sQKYmITPf7rFLkz88RCpPXl0fGBi4/voJ/nlaWCI5rP/TJGTq6aPPD/ufYmh38F+wwjI1CZaRsMIyZYU1UlZYpqywRsoKy5QV1khZYZmywhopKyxTVlgjd7LOk1A3C6kti3mSaoP4P1lhjVhNfkINhlKQn/TffuyrFZYlyQrLMjFYYVmSrLAsE4MVliXJCssyMVhhWX63S8c0AAMxAMSOP+r2OSRDJBuDH7G4QSwesbhBLB6xuEEsHrG4QSwesbhBLB6xuEEsHrG4QSwesbhBLFZkFgsSi59Y3CAWj1jckFksSCw2ZBYLyizmJRY/sTihzGJBZrGgzGJemcW8Mot5ZRbzyizmlVnMq3KL+VVmMa1Si51WcrGe6gND7kvElJLqngAAAABJRU5ErkJggg==" alt="indus-app" className="indus-app"/></a>
          <a href="https://galaxystore.samsung.com/detail/com.cheapflightsapp.flightbooking"target="_blank"><img src="https://www.farefirst.com/_next/static/images/galaxy_store-c0e31ab09c645d96c6194a2d12baa80e.png"alt="galaxy-store" className="galaxy-store"/></a>
          <a href="https://www.samsung.com/us/apps/bixby/"target="_blank"><img src="data:image/png;base64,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"alt="bixby" className="bixby"/></a>
        </div>
      </div>
    </div>



           {/* -------------White Section Below Blue Section --------------------- */}
    <div className="bottom">
      <div className="envelope">
        <i className="fa-regular fa-envelope"></i>
      </div>
      <div className="icon-text">
        <h3>Subscribe to our newsletter</h3>
        <p>We will occasionally send exclusive deals, travel tips and news.</p>
      </div>
    </div>

    <div className="subscribe">
        <input type="text" placeholder="Enter your email address"/>
        <button>Subscribe</button>
    </div>



                       {/* -------------Off-White Section Below White Section --------------------- */}

    <div className="end-part">
      <div className="footer">
        <div className="footer-text">
          <a href=""target="_blank">
            <img 
            src="data:image/png;base64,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"
            alt="farefirst-logo"
            className="img1">
            </img>
          </a>
          <p>Helps you find the cheapest flight<br></br>deals to any destination with ease.</p>
          <p> Browse through the best hotels<br></br>and find exclusive deals.</p>
        </div>
          <div class="section">
            <h3>About</h3>
            <ul>
              <li><a href="https://www.farefirst.com/about"target="_blank">About Us</a></li>
              <li><a href="https://play.google.com/store/apps/details?id=com.cheapflightsapp.flightbooking"target="_blank">Android App</a></li>
              <li><a href="https://apps.apple.com/in/app/farefirst-flights-hotels/id1435065486"target="_blank">iOS App</a></li>
              <li><a href="https://www.farefirst.com/nomad-multi-destination-trip-planner"target="_blank">About Nomad</a></li>
              <li><a href="https://www.farefirst.com/blog/index.html"target="_blank">Blog</a></li>
            </ul>
          </div>
          <div class="section">
            <h3>Explore</h3>
            <ul>
              <li><a href="">Flights</a></li>
              <li><a href="https://www.farefirst.com/hotels"target="_blank">Hotels</a></li>
              <li><a href="https://www.farefirst.com/cars"target="_blank">Cars</a></li>
              <li><a href="https://www.farefirst.com/nomad"target="_blank">Nomad</a></li>
              <li><a href="https://www.farefirst.com/visa"target="_blank">Visa</a></li>
              <li><a href="https://www.farefirst.com/esim"target="_blank">eSIM</a></li>
              <li><a href="https://www.farefirst.com/experience"target="_blank">Experience</a></li>
              <li><a href="https://www.farefirst.com/in/offers"target="_blank">Offers</a></li>
              <li><a href="https://www.farefirst.com/cheap-flights-app"target="_blank">Mobile App</a></li>
            </ul>
          </div>
          <div class="section">
            <h3>More</h3>
            <ul>
              <li><a href="https://www.farefirst.com/contact-us"target="_blank">Customer Support</a></li>
              <li><a href="https://www.farefirst.com/hotels"target="_blank">Terms of Use</a></li>
              <li><a href="https://www.farefirst.com/cars"target="_blank">Privacy Policy</a></li>
              <li><a href="https://www.farefirst.com/nomad"target="_blank">Refund Policy</a></li>
              <li><a href="https://www.farefirst.com/visa"target="_blank">Shipping & Delivery Policy</a></li>
            </ul>
          </div>
      </div>
    </div>
                       {/* -------------Grey Section --------------------- */}

    <div className="end-sec">
      <h4>© 2018-2025 Amahop Technologies Pvt. Ltd. All rights reserved.</h4>
        <div className="icons">
          <a href="https://www.instagram.com/farefirst/"target="_blank">
          <i className="fa-brands fa-instagram"></i>
          </a>
          <a href="https://twitter.com/farefirst"target="_blank">
          <i className="fa-brands fa-twitter"></i>
          </a>
          <a href="https://www.youtube.com/channel/UC6Ayzt1JslezukCej32m4PA"target="_blank">
          <i className="fa-brands fa-youtube"></i>
          </a>
          <a href="https://www.facebook.com/FareFirst.Official"target="_blank">
          <i className="fa-brands fa-facebook"></i>
          </a>
        </div>
    </div>
    </div>   
  )
}

export default Home;
