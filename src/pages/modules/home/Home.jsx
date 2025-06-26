import React from 'react';
import BookAnAppoinment from '../customer/BookAnAppoinment';
import ContactUs from '../customer/ContactUs'
import MyAppoinment from '../customer/MyAppointment'
const Home = () => {
  return (
    <div className="">
    <MyAppoinment/>
    <BookAnAppoinment/>
    <ContactUs/>
    </div>
  );
};

export default Home;
