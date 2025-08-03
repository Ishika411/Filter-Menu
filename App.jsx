import './App.css';
import { useState } from 'react';
import CardContainer from './components/CardsContainer/CardContainer'
import Header from './components/Header/Header'
function App() {

  const cardsData = [
    {
      name: "Pizza",
      type: "Breakfast",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Labore sit tempore culpa recusandae ullam corporis.",
      price: 25,
      photo: "./images/f1.jpg",
    },
    {
      name: "Noodles",
      type: "Breakfast",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Labore sit tempore culpa recusandae ullam corporis.",
      price: 25,
      photo: "./images/f2.jpg",
    },
    {
      name: "Paneer Tikka",
      type: "Breakfast",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Labore sit tempore culpa recusandae ullam corporis.",
      price: 22,
      photo: "./images/f3.jpg",
    },
    {
      name: "Chicken Leg Piece",
      type: "lunch",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Labore sit tempore culpa recusandae ullam corporis.",
      price: 25,
      photo: "./images/f4.jpg",
    },
    {
      name: "Pasta",
      type: "lunch",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Labore sit tempore culpa recusandae ullam corporis.",
      price: 23,
      photo: "./images/f5.jpg",
    },
    {
      name: "Chicken Tikka",
      type: "Dinner",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Labore sit tempore culpa recusandae ullam corporis.",
      price: 19,
      photo: "./images/f6.jpg",
    },
    {
      name: "Hyderabadi Biryani",
      type: "dinner",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Labore sit tempore culpa recusandae ullam corporis.",
      price: 34,
      photo: "./images/f7.jpg",
    },
    {
      name: "Kabab Roll",
      type: "lunch",
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Labore sit tempore culpa recusandae ullam corporis.",
      price: 15,
      photo: "./images/f8.jpg",
    },
  ];
  const [selectedBtn, setSelectedBtn] = useState("all");
  const [filteredData, setFilteredData] = useState(cardsData);
  const search = (e) => {
    let searchVal = e.target.value;
    searchVal = searchVal.trim().toLowerCase();
    if (searchVal === "") {
      setFilteredData(null);
    }
    const filter = cardsData?.filter((food) => food.name.toLowerCase().includes(searchVal));
    setFilteredData(filter);
  };
  const filterFood = (typ) => {
    typ=typ.toLowerCase();
    if (typ === "all") {
      setFilteredData(cardsData);
      setSelectedBtn("all");
      return;
    }
    const filter = cardsData?.filter((food) => food.type.toLowerCase().includes(typ));
    setFilteredData(filter);
    setSelectedBtn(typ);
  };
  return (
    <div className='mainContainer'>

      <Header data={filteredData}
        search={search} 
        filterFood={filterFood}
        selectedBtn={selectedBtn}/>
      <div className='menu'>
        <CardContainer Data={filteredData} />

      </div>
    </div>
  )
}

export default App
