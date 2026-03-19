import React from 'react'

function Footer() {

const content = [
  {
    section: "Garage Management",
    links: ["Complete solution for vehicle service, inventory management, and business analytics."],
    type : "span"
  },
  {
    section: "Quick Links",
    links: ["Get Started", "Features", "Pricing", "About Us"],
    type : "link"
  },
  {
    section: "Services",
    links: [
      "Vehicle Management",
      "Service Tracking",
      "Billing & Invoicing",
      "Inventory Control"
    ],
    type:"link"
  },
  {
    section: "Contact",
    links: ["support@venusgaragemanagement.com",
     "+91 84890 38780",
     "Mon-Fri: 9AM-6PM IST"],
     type: "span"
  },
  {
  section: "Follow US",
  links : ["instagram","x","facebook","youtube"],
  type : "img"
}
];

const renderContent = (item:any,value :any)=>{
  switch(item.type){
    case "span":
    return <p>{value}</p>;
    case "link":
    return <a href="#">{value}</a>;
    case "img":
    return <img src={`/png/${value}.png`} className='w-15 h-15 p-2' alt={value}/>;
    default:
    return null;
  }
}
  return (
    <>
    <div className='flex justify-between mx-2 py-6 border-b-2 border-gray-400'>
        {content && content.map((item:any,i:number)=>{
            return (
                <div key={i} className='flex-1 mx-2'>
                    <h1 className='text-lg font-bold my-2'>{item.section}</h1>
                     <ul className={`flex ${item.type == "img" ? '': 'flex-col'}`}>
                    {item.links.map((value:any,index:number)=>{
                        return(
                            <li key={index} className='text-gray-400 text-base cursor-pointer'>
                             {renderContent(item,value)}
                             </li>
                        )
                    })}
                    </ul>
                </div>
            )})}
    </div>
    
    <div className='flex justify-between items-center my-8 mx-2'>
      <div>
      <p>&copy; 2024 Venus Garage Management System. All rights resevered.</p>
      </div>
      <div className='flex'>
        <p className='p-2 cursor-pointer'>Privacy Policy</p>
        <p className='p-2 cursor-pointer'>Terms of Service</p>
        <p className='p-2 cursor-pointer'>Cookie Policy</p>
      </div>
    </div>
    </>
  )
}

export default Footer
