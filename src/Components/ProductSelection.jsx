import React, { useState } from 'react'
import './ProductSelection.css'

const ProductSelection = () => {
  const rooms = [
    {id:1,name:"Conference Room",capacity:15,price:3500,image:"/images/ConferenceRoom.jpg"},
    {id:2,name:"Auditorium Hall",capacity:200,price:5500,image:"/images/audituriumHall.jpg"},
    {id:3,name:"Presentation Room",capacity:50,price:3500,image:"/images/PresentationRoom.jpg"},
    {id:4,name:"Large Meeting Room ",capacity:10,price:1000,image:"/images/LargeMeetingRoom.jpg"},
    {id:5,name:"Small Meeting Room ",capacity:5,price:800,image:"/images/SmallMeetingRoom.jpg"},
  ];
  const addons = [
    {id:1,name:"Projectors",price:200,image:"/images/Projector.jpg"},
    {id:2,name:"Speaker",price:35,image:"/images/Speaker.jpg"},
    {id:3,name:"Microphone",price:45,image:"/images/Microphone.jpg"},
    {id:4,name:"WhiteBoards",price:80,image:"/images/Whiteboard.jpg"}, 
    {id:5,name:"Signage",price:150,image:"/images/Signage.jpg"}, 
  ]
  
  const [quantities, setQuantities] = useState(
    rooms.reduce((acc,room) =>{
      acc[room.id] = 0;
      return acc;
    },{})
  );
  const addQuantities = (id) =>{
    setQuantities({...quantities,[id]:quantities[id] + 1});
  };
  const decQuantities = (id) =>{
    if(quantities[id] > 0){
    setQuantities({...quantities,[id]:quantities[id] - 1});
    }
  };
  const totalrooms = rooms.reduce((acc,room) => acc + room.price * quantities[room.id],0);
  const totalAddons = addons.reduce((acc,addon) => acc + addon.price * quantities[addon.id],0);
  return (
    <>
      <div className="product-selection-page">
        <nav className="navbar">
          <div className="navbar-container">
            <p className="navbar-brand">Conference Expense Planner</p>
            <ul className="navbar-links">
              <li><a href="#rooms">Venue</a></li>
              <li><a href="#addons">Add-ons</a></li>
              <li><a href="#meals">Meals</a></li>
            </ul>
            <button className="navbar-button">
              Show Details
            </button>
          </div>
        </nav>
      </div>

      <div className="section-container">
        <section id='rooms'>
             <h2>Venue Room Selection</h2>
             <div className='item-list'>
            {rooms.map((room) => (
              <div key={room.id} className='item-card'>
                <img src={room.image} alt={room.name} className="item-image"/>
              <h3>{room.name}</h3>
              <p>Capacity:{room.capacity}</p>
              <p>Price:${room.price}</p>
              <div className="quantity-controls">
                <button className="btnSub" onClick={() => decQuantities(room.id)}>-</button>
                <span>{quantities[room.id]}</span>
                <button className="btnAdd" onClick={() => addQuantities(room.id)}>+</button>
              </div>
            </div>
            ))}
          </div>
          <div className="total-cost">
              <h3>Total Cost:${totalrooms}</h3>
              </div>
        </section>
        <section id='addons'>
            <h2>Add-ons Selection</h2>
            <div className='item-list'>
            {addons.map((addon) => (
              <div key={addon.id} className='item-card'>
                <img src={addon.image} alt={addon.name} className="item-image"/>
              <h3>{addon.name}</h3>
              <p>Price:${addon.price}</p>
              <div className="quantity-controls">
                <button className="btnSub" onClick={() => decQuantities(addon.id)}>-</button>
                <span>{quantities[addon.id]}</span>
                <button className="btnAdd" onClick={() => addQuantities(addon.id)}>+</button>
              </div>
            </div>
            ))}
            </div>
            <div className="total-cost">
              <h3>Total Cost:${totalAddons}</h3>
              </div>  
        </section>
        <section id='meals'>
            <h2>Meals Selection</h2>
        </section>
      </div>
    </>
  )
}

export default ProductSelection