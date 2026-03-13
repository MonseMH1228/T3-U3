import React from "react";
// import './nysl.css';

  const Home =() =>{
    return(
      <>
      <div className="container-fluid" id="header">
        <h1>Northside Youth Soccer League</h1>
      </div>
      <div id="title-bar"><h2>Upcoming Events</h2></div>
      {/* <img id="logo" src="img/nysl_logo.png" alt="Northside Youth Soccer League Logo" /> */}
      {/* <div id="nav-bar">
        <a className="active-link">Home</a>
        <a className="inactive-link" href="about.html">About <span class="about-variable">NYSL</span></a>
        <a class="inactive-link" href="contact.html">Contact</a>
        <a className="inactive-link" href="rules.html">Rules and Policies</a>
        <a className="inactive-link" href="game_info.html">Game Information</a>
        <a className="inactive-link" href="registration.html">Registration Form</a>
      </div> */}
      <div id="content">
        <p class="date">August 4</p>
        <p class="description">NYSL Fundraiser</p>
        <p class="date">August 16</p>
        <p class="description">Season Kick-off: Meet the Teams</p>
        <p class="date">September 1</p>
        <p class="description">First Game of the Season (Check Game Schedule for details)</p>
		</div>
      </>
    );
  }

export default Home;