import React from 'react'

const MyButton = () => {
let click=0;

function handleClick() {
    alert("Button Clicked!");
    click++;
    console.log(`Button clicked ${click} times`);
  };


  return (
    <div>
        <p>Click the button below!</p>
        <h2>Button Clicks: {click}</h2>
        <button onClick={handleClick}>Click Me!</button>
    </div>
  )
}

export default MyButton
