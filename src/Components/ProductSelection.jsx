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
    {id:11,name:"Projectors",price:200,image:"/images/Projector.jpg"},
    {id:12,name:"Speaker",price:35,image:"/images/Speaker.jpg"},
    {id:13,name:"Microphone",price:45,image:"/images/Microphone.jpg"},
    {id:14,name:"WhiteBoards",price:80,image:"/images/Whiteboard.jpg"}, 
    {id:15,name:"Signage",price:150,image:"/images/Signage.jpg"}, 
  ]
  const meals = [
    { id: "Breakfast", name: "Breakfast", price: 50 },
    { id: "HighTea", name: "High Tea", price: 25 },
     { id: "Lunch", name: "Lunch", price: 60 },
    { id: "Dinner", name: "Dinner", price: 70 }
  ];
  const [showModal, setShowModal] = useState(false);
  const [numPeople, setNumPeople] = useState(0);
  const [selectedMeals, setSelectedMeals] = useState({});

   const handleCheckbox = (mealId) => {
    setSelectedMeals({
      ...selectedMeals,
      [mealId]: !selectedMeals[mealId]
    });
  };
    const [roomQuantities, setRoomQuantities] = useState(
    rooms.reduce((acc, room) => {
      acc[room.id] = 0;
      return acc;
    },{})
  );
    const [addonQuantities, setAddonQuantities] = useState(
    addons.reduce((acc, addon) => {
      acc[addon.id] = 0;
      return acc;
    },{})
  );
    const addRoom = (id) => {
    setRoomQuantities({
      ...roomQuantities,
      [id]: roomQuantities[id] + 1
    });
  };

  const decRoom = (id) => {
    if (roomQuantities[id] > 0) {
      setRoomQuantities({
        ...roomQuantities,
        [id]: roomQuantities[id] - 1
      });
    }
  };
    const addAddon = (id) => {
    setAddonQuantities({
      ...addonQuantities,
      [id]: addonQuantities[id] + 1
    });
  };

const decAddon = (id) => {
  if (addonQuantities[id] > 0) {
    setAddonQuantities({
      ...addonQuantities,
      [id]: addonQuantities[id] - 1
    });
  }
};

  const totalrooms = rooms.reduce((acc,room) => acc + room.price * roomQuantities[room.id],0);
  const totalAddons = addons.reduce((acc,addon) => acc + addon.price * addonQuantities[addon.id],0);
   const totalMeals = meals.reduce((acc, meal) => {
      if (selectedMeals[meal.id]) {
        acc += meal.price;
      }
      return acc;
    }, 0) * numPeople;
    const grandTotal = totalrooms + totalAddons + totalMeals;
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
            <button className="navbar-button" onClick={() => setShowModal(true)}>
              Show Details (${grandTotal})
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
                <button className="btnSub" onClick={() => decRoom(room.id)}>-</button>
                <span>{roomQuantities[room.id]}</span>
                <button className="btnAdd" onClick={() => addRoom(room.id)}>+</button>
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
                <button className="btnSub" onClick={() => decAddon(addon.id)}>-</button>
                <span>{addonQuantities[addon.id]}</span>
                <button className="btnAdd" onClick={() => addAddon(addon.id)}>+</button>
              </div>
            </div>
            ))}
            </div>
            <div className="total-cost">
              <h3>Total Cost:${totalAddons}</h3>
              </div>  
        </section>
        <section id="meals">
                <h2>Meals Selection</h2>
                <div className="meal-container">

                  {/* Number of People */}
                  <div className="num-people">
                    <label htmlFor="NumPeople">Number of People:</label>
                    <input
                      type="number"
                      id="NumPeople"
                      min="0"
                      placeholder='1'
                      value={numPeople}
                      onChange={(e) => setNumPeople(Number(e.target.value))}
                    />
                  </div>

                  {/* Meal Options */}
                  <div className="meal-options">
                    {meals.map((meal) => (
                      <div key={meal.id} className="meal-item">
                        <input
                          type="checkbox"
                          id={meal.id}
                          checked={!!selectedMeals[meal.id]}
                          onChange={() => handleCheckbox(meal.id)}
                        />
                        <label htmlFor={meal.id}>{meal.name}</label>
                        <p>${meal.price}</p>
                      </div>
                    ))}
                  </div>

                  {/* Total Cost */}
                  <div className="meal-total-cost">
                    <h3>Total Cost: ${totalMeals}</h3>
                  </div>
                </div>
              </section>
      </div>
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>TOTAL COST FOR THE EVENT</h2>
            <h1>${grandTotal}</h1>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Unit Cost</th>
                  <th>Quantity</th>
                  <th>Total Cost</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => 
                roomQuantities[room.id] > 0 && (
                  <tr key={room.id}>
                    <td>{room.name}(Capacity:{room.capacity})</td>
                    <td>${room.price}</td>
                    <td>{roomQuantities[room.id]}</td>
                    <td>${room.price * roomQuantities[room.id]}</td>
                  </tr>
                ))}
                {addons.map((addon) => 
                addonQuantities[addon.id] > 0 && (
                  <tr key={addon.id}>
                    <td>{addon.name}</td>
                    <td>${addon.price}</td>
                    <td>{addonQuantities[addon.id]}</td>
                    <td>${addon.price * addonQuantities[addon.id]}</td>
                  </tr>
                ))}
                {meals.map((meal) =>
                  selectedMeals[meal.id] && numPeople > 0 ? (
                    <tr key={meal.id}>
                      <td>{meal.name}</td> 
                      <td>${meal.price}</td>
                      <td>For {numPeople} people</td>
                      <td>${meal.price * numPeople}</td>
                    </tr>
                  ) : null
                )}
              </tbody>
            </table>

            <button onClick={() => setShowModal(false)}>Close</button>
          </div>
        </div>

      )}
    </>
  )
}

export default ProductSelection