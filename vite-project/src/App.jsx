import React from 'react'
import Semantic from './assets/components/Semantic'
import ImageBox from './assets/components/ImageBox'
import Card from './assets/components/Card';
import LoginStatus from './assets/components/LoginStatus';
import FruitList from './assets/components/FruitList';
import Counter from './assets/components/Counter';
import EventHandling from './assets/components/EventHandling';

const App=() => {
  return (
      <div>
      {/* <h1>Hello from app function!!</h1>
       <p>This is React Project</p>
       <img src="https://unsplash.com/s/photos/happy-new-year" alt="New year image" />
      <Semantic/> 
      <ImageBox/>
      <Card name = "Zen ^_^"/>
      onclick() =(())
      <Card address = "ABC"/>
      <Card age = "22"/>
      <Card Mobile ="Vivo"/>*/}
      <LoginStatus/>
      <FruitList/>
      <Counter/>
      <EventHandling/>
      </div>

  );
};

export default App
