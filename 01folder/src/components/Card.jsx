import React from 'react'
import './Card.css'
const Card = (props) => {
  return (
    <>
    <div className="card-container">
   <div className="profile-card">

    <div className="cover"></div>

    <div className="profile-image">
        <img src={props.image} alt="Profile"/>
    </div>

    <div className="profile-info">
        <h2>{props.name}</h2>
        <p>{props.designation}</p>
    </div>

    <div className="stats">

        <div className="stat">
            <h3>{props.followers}</h3>
            <span>Followers</span>
        </div>

        <div className="stat">
            <h3>{props.following}</h3>
            <span>Following</span>
        </div>

    </div>

    <div className="buttons">
        <button className="follow-btn">Follow</button>
        <button className="message-btn">Message</button>
    </div>

</div>
</div>
    </>
  )
}

export default Card