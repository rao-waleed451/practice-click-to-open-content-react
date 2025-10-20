import { useState } from "react";

const faqs = [
  {
    title: "Where are these chairs assembled?",
    text:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium, quaerat temporibus quas dolore provident nisi ut aliquid ratione beatae sequi aspernatur veniam repellendus."
  },
  {
    title: "How long do I have to return my chair?",
    text:
      "Pariatur recusandae dignissimos fuga voluptas unde optio nesciunt commodi beatae, explicabo natus."
  },
  {
    title: "Do you ship to countries outside the EU?",
    text:
      "Excepturi velit laborum, perspiciatis nemo perferendis reiciendis aliquam possimus dolor sed! Dolore laborum ducimus veritatis facere molestias!"
  }
];

function App() {
  return (
     <div>
      <Accordion data={faqs} />
     </div>
  );
}


// here i have done the click to open content for each of the content 


// function Accordion({data}){
//   return (
//     data.map((e,i)=> <AccordionItem title={e.title} text={e.text} key={i} id={i} />)
//   )
// }

// function AccordionItem({title,text,id}){
//   let [isOpen,setIsOpen]=useState(false)
//  function handleClick(){
//     setIsOpen((isOpen)=> !isOpen)
//   }
//   return (
//     <div className="item" onClick={()=>handleClick()}>
//       <p className="number">{id+1}</p>
//       <p className="title">{title}</p>
//       <p className="logo">{isOpen?"-":"+"}</p>
//       {isOpen && <div className="text">
//         {text}
//       </div>}
//     </div>
//   )
// }

  function Accordion({data}){
     let [isOpen,setIsOpen]=useState(false)
     let [openId,setopenId]=useState(null)
     function handleClick(id){
      setIsOpen((curr)=> !isOpen)
      setopenId(id===openId?null:id)

    }
    return (
      data.map((el,i)=> <AccordionItem num={i} title={el.title} text={el.text} id={i} isOpen={openId===i} key={i} handleClick={handleClick} />)
    )
  }

  

  function AccordionItem({id,title,text,isOpen,handleClick}){
   
   
    return (
      <div className={`item ${isOpen ?"open":""}`} onClick={()=> handleClick(id)}>
        <p className="number">{id+1}</p>
        <p className="title">{title}</p>
        <p className="logo">{isOpen?"-":"+"}</p>
        {isOpen && <div className="text">
         {text}
        </div>}
      </div>
    )
  }

export default App;
