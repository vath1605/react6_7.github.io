import React from "react";
import Card from "./Card";
import prop from "./data";
const hiring = [];
const Group = () => {
  const click=(id)=>{
    let obj = prop.find(obj=>{
      return id === obj.id
    })
    hiring.push(obj);
    console.log(hiring);
  }
  return (
    <main className="w-full h-screen gap-10 flex justify-center items-center">
      {
        prop.map((val,index)=>(
          <Card key={index} {...val} hire={click} />
        ))
      }
    </main>
  );
};

export default Group;
