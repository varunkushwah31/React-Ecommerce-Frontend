import React, { useState } from 'react'
import Nav from './Navigation/Nav'
import Product from './Products/Product'
import Recommended from './Recommended/Recommended'
import Sidebar from './Sidebar/Sidebar'
import data from './Db/data'
import Card from './Components/Card'

const App = () => {
  const [selectedCategory,setSelectedCategory] = useState(null);

  const [query,setQuery] = useState("");
  //-----Input Filter----
  const handleInputChange = e => {
    setQuery(e.target.value);
  }

 const filteredItems = data.filter(data => data.title.toLowerCase().indexOf(query.toLowerCase()) !== -1);


  //-----Radio Filter------
  const handleChange = e =>{
    setSelectedCategory(e.target.value);
  }

  //------Hanle Click------
  const handleClick = e =>{
    setSelectedCategory(e.target.value);
  }

  const filteredData = (data,selected,query) =>{
    let filteredProducts = data

    if(query){
      filteredProducts = filteredItems
    }
    
    if(selected){
      filteredProducts = filteredProducts.filter(({category,color,company,newPrice,title}) => 
        category === selected || 
        color === selected || 
        company === selected || 
        newPrice == selected || 
        title === selected
      );
    }

    return filteredProducts.map(({img,title,star,reviews,prevPrice,newPrice}) =>(
      <Card 
      key={Math.random()} 
      img={img}
      title={title}
      star={star}
      reviews={reviews}
      prevPrice={prevPrice}
      newPrice={newPrice}
      />
    ));
  }

  const result = filteredData(data,selectedCategory,query)
  
  return (
    <>
      <Sidebar handleChange={handleChange}></Sidebar>
      <Nav query={query} handleInputChange={handleInputChange}></Nav>
      <Recommended handleClick={handleClick}></Recommended>
      <Product result={result}></Product>
      
    </>
  )
}

export default App