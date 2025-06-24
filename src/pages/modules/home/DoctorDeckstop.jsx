import React from 'react';

const DoctorProfilePage = () => {
  return (
   <div className="max-w-5xl mx-auto bg-transparent justify-content backdrop-blur-sm p-6 rounded-xl gap-5 mt-25 mb-30 flex flex-col md:flex-row ">
  {/* Image - 50% on md+ screens */}
  <div className="w-full flex justify-center mb-10 items-center">
    <img
      src="/image5.png" // Replace with actual image path
      alt="Dr. Harshal Rewatkar"
      className="w-full h-auto max-h-[500px] object-cover   rounded-xl"
    />
  </div>

  {/* Text Content - 50% on md+ screens */}
  {/* <div className="w-full md:w-1/2 flex flex-col justify-center text-gray-800">
    <h2 className="text-2xl font-bold">Dr. Harshal Rewatkar</h2>
    <p className="text-sm font-semibold text-gray-700 mt-1">MBBS, DVD</p>
    <p className="text-md font-medium text-gray-600 mb-3">
      Specialties in Dermatology & Scalpology
    </p>

    <h3 className="text-md font-bold mb-1">Bio</h3>
    <p className="text-sm text-gray-700 leading-relaxed">
      Dr. Harshal Rewatkar is a renowned skin and hair specialist with over 15 years of experience in advanced dermatological care. He has successfully treated 20,000+ patients for various skin and hair concerns and has performed over 1,000 successful hair transplants. Known for his compassionate approach and clinical expertise, Dr. Rewatkar combines science with personalized care to deliver outstanding results.
    </p>
  </div> */}
</div>

  );
};

export default DoctorProfilePage;
