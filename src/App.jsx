import React, { useState } from 'react'


export default function App() {

  const [phones , setPhones] =useState([
    { name: "iphone x", price: 550, qty: 1 },
    { name: "iphone 11", price: 600, qty: 1 },
    { name: "iphone 12", price: 550, qty: 1 },
    { name: "iphone 13", price: 600, qty: 1 },
  ])

  const addnewphone = ()=> {
    let newPhoneName =prompt("please enter new phone name")
    let newPhonePrice = +prompt("please enter new phone price")
    let newQty = +prompt("please enter new phone qty")
    let newObj = {
      name :newPhoneName,
      price:newPhonePrice,
      qty: newQty
    };
    let copy = [...phones];
    copy.push(newObj);
    setPhones(copy)
  }

  const removeExistingPhone = (indexToRemove)=>{
    let copy = [...phones]
      copy.splice(indexToRemove, 1)
      setPhones(copy)
  }

  const increaseQty = (indexToChange)=>{
    let copy = [...phones]
     copy[indexToChange].qty++
    setPhones(copy)
  }

    const decreaseQty = (indexToChange)=>{
      let copy = [...phones]
      if(copy[indexToChange].qty > 1){

        copy[indexToChange].qty--
        setPhones(copy)
      }else{
        removeExistingPhone()
      }
  }


  return (
    <>
    <div className='flex flex-col gap-5 justify-center items-center w-[100vw] h-[100vh] '>
      <button onClick={addnewphone} className='btn btn-primary'>Add new phone</button>
      <table className='table'>
  <thead>
    <tr>
      <th>#</th>
      <th>Item Name</th>
      <th>Item Price</th>
      <th>Item Qty</th>
      <th>Item Total</th>
      <th>Modify</th>
      <th>Remove</th>
    </tr>
  </thead>
  <tbody>
    {phones.map((el,index) => {
      return(
        <tr>
    <td>{index + 1}</td>
    <td>{el.name}</td>
    <td>{el.price}</td>
    <td>{el.qty}</td>
    <td>{el.price * el.qty}</td>
    <td>
      <button onClick={ ()=>increaseQty(index) } className='btn btn-ghost'>+</button>
      <button onClick={()=>decreaseQty(index)} className='btn btn-ghost'>-</button>
    </td>
    <td><button onClick={() => removeExistingPhone(index)} className='btn btn-error'>Remove device</button></td>
    </tr>
  );
    })}

  </tbody>
</table>
    </div>
    </>
  )
}
