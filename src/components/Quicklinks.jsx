import { FaBullhorn, FaGraduationCap, FaTrophy, FaBookOpen, FaMicrophone, FaMedal, FaArrowRight } from 'react-icons/fa'
function Quicklinks() {
return(
  <>
  <div className="flex flex-col md:flex-row gap-2  my-5 px-4">
 <div className="p-4 md:w-1/2 md:flex md:flex-col">
  <div className="flex gap-1">
  <span className="text-yellow-500"><FaBullhorn size={30} /> </span>
  <h1 className="font-bold text-2xl md:text-3xl mb-3 text-center"> Latest Announcements & Events</h1>
  </div>
  <h5 className="">From admissions and scholarships to 
    academic events and campus activities, 
    we keep our students, staff and parents 
    updated with everything happening across 
    our university community every single day.
  </h5>
    <button className="cursor-pointer bg-transparent text-yellow-500 text-start">View More</button>
 </div>
    <div className="p-4 ">
     <div className="flex items-center gap-2 mb-4">
        <span className="w-3 h-3 bg-red-500 rounded-full animate-ping"></span>
          <span className="text-red-500 font-bold text-lg">LIVE UPDATES</span>
          </div>
          <div className="w-1/2 border-b-2 border-black"></div>
          <div className="flex space-y-2 items-center gap-2">
  <span className="text-blue-500"><FaGraduationCap size={35} /> </span>
  <h3 className="font-bold text-2xl text-center"> Admission Open</h3> 
  </div>
  <p>Aug 30 2026</p>
  <div className="w-1/2 border-b-2 border-black"></div> 
   <div className="flex space-y-2 items-center gap-2">
  <span className="text-yellow-500"><FaTrophy size={35} /> </span>
  <h3 className="font-bold text-2xl text-center"> Awards Night</h3>
  </div>
  <p>Aug 30 2026</p>
  <div className="w-1/2 border-b-2 border-black"></div> 
   <div className="flex space-y-2 items-center gap-2">
  <span className="text-blue-500"><FaBookOpen size={35} /> </span>
  <h3 className="font-bold text-2xl text-center">New semester</h3>  
  </div>
    <p>oct 5 2026</p>

  <div className="w-1/2 border-b-2 border-black"></div> 
<div className="flex space-y-2 items-center gap-2">
  <span className="text-blue-500"><FaMicrophone size={35} /> </span>
  <h3 className="font-bold text-2xl text-center">VC Conference</h3>
  
  </div>
    <p>oct 20 2026</p>

  <div className="w-1/2 border-b-2 border-black"></div> 
  <div className="flex space-y-2 items-center gap-2">
  <span className="text-blue-500"><FaMedal size={35} /> </span>
  <h3 className="font-bold text-2xl text-center">Scholarship</h3>

  </div>
  <p>Nov 1 2026</p>
  <div className="w-1/2 border-b-2 border-black"></div> 
    </div>
  </div>
  </>
) 

}

export default Quicklinks