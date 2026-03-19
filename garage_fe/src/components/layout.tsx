import React from 'react';
import { useState,useEffect } from 'react';

function Layout() {
 const [kpi,setKpi]=useState<any>([]);
 const [service,setService]=useState<any>([]);

 useEffect(()=>{
    setKpi([{value:"1000+",text:"Companies Trust Us"},{value:"50K+",text:"Employees Managed"},{value:"99%",text:"Uptime Guarantee"}])
    setService([  {
    service: "Vehicle Management",
    text: "Track customer vehicles, service history, and maintenance schedules efficiently.",
    logo: "car",
  },
  {
    service: "Service Tracking",
    text: "Manage repair jobs, work orders, and track service progress in real-time.",
    logo: "serviceTool",
  },
  {
    service: "Billing & Invoicing",
    text: "Handle estimates, invoices, and payments with automated calculations and tracking.",
    logo: "rupee",
  },
  {
    service: "Analytics & Reports",
    text: "Get insights into business performance with detailed analytics and reporting tools.",
    logo: "analytics",
  },
  {
    service: "Inventory Management",
    text: "Track parts, supplies, and equipment with automated inventory management.",
    logo: "inventory",
  },
  {
    service: "Secure & Reliable",
    text: "Enterprise-grade security with reliable data protection and backup systems.",
    logo: "secure",
  },])
 },[]);

 const serviceDetails : any = ()=>{
    return service.map((item:any,i:number)=>{
      return (
        <div key={i} className='flex flex-col items-center border m-4 rounded-xl h-50 w-120 p-4'>
            <img src={`/png/${item.logo}.png`} alt={item.service} className='w-16 h-16 p2' />
            <h1 className='text-2xl font-bold p2'>{item.service}</h1>
            <p className='text-center text-gray-400 text-lg p2'>{item.text}</p>
        </div>
      )
    })
 }


  return (
<>
<div className='flex flex-col justify-center m-2 text-center mx-96'>
    <div>
    <p className='text-6xl font-bold pt-8'> Professional Garage <br></br>Management</p>
    <p className='text-gray-400 text-2xl m-8'> Complete solution for vehicle service, inventory management, billing, and analytics. Everything you need to run your garage business efficiently.</p>
    <button className="px-4 py-2 m-4 bg-[#086f99] text-white rounded-xl hover:text-black border border-blue-600 transition duration-300">Start Free Trail</button>
    <button className="px-6 py-2  bg-white text-black rounded-xl border border-gray-400 hover:bg-[#086f99]  hover:border border-black hover:text-white transition duration-300">Sign In</button>
    </div>

    <div className='flex justify-between my-4'>
        {kpi && kpi.map((item:any,i:number)=>{
            return(<div className='flex flex-col  justify-center items-center p-6 border m-2 rounded-xl h-30 ' key={i}>
                <p className='text-[#E55F06] font-bold text-3xl'>{item.value}</p>
                <p className='text-xl text-gray-400'>{item.text}</p>
            </div>)

        })}
    </div>
</div>

<div className='flex items-center my-6 mx-96 flex-col text-center'>
        <p className='text-4xl font-bold p-6'>Everything You Need in One Platform</p>
        <p className='text-gray-400 text-2xl'>Our comprehensive garage management system provides all the tools you need to run your auto service business effectively.</p>
</div>

<div className='flex flex-wrap justify-center mx-30'>
    {(serviceDetails())}  
</div> 

<div className='flex flex-col items-center bg-[#d9e4f0] my-8 p-8'>
        <h1 className='text-4xl font-bold p2 my-4'>Ready Ready to Transform Your Garage Business?</h1>
        <p className='text-2xl text-gray-400 p2'>Join thousands of garages that trust our platform to manage their auto service business efficiently.</p>
        <button className='px-6 py-2 bg-[#086f99] rounded-xl text-xl text-white mt-4 hover:bg-[#086f99] hover:text-black transition duration-300'>Get Started Today</button>

</div>
</>
)
}

export default Layout