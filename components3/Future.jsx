import React from 'react'
import servicesData from "../products/Footerdata"

const Services = () => {
  return (
    <div>
      <div className="p-2 mt-5">
        <h3 className="text-center">Our Advantages</h3>
      </div>
       <div className="d-flex justify-content-around pt-1 ps-3 flex-wrap ">
      {servicesData.map((service) => {
        const Icon = service.icon; 
        return (
          <div key={service.id} className="service-item">
            <div className="d-flex w-25 ms-4">
              <div className="mt-1">
                <Icon size={40} />
              </div>
              <div className="ms-4">
                <h6 className="text-white">{service.title}</h6>
                <p className="text-white opacity-50">{service.info}</p>
              </div>
            </div>
            </div>
          
        );
      })}
      </div>
    </div>
    
  );
};

export default Services;


