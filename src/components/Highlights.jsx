import {FaTrophy,FaUserGraduate,FaChartLine,FaSchool} from 'react-icons/fa'
function Highlights() {
return(
  <>
  <div className=" py-16 px-4 bg-[#f5f5f5]">
    <div className="text-center font-bold mb-12 md:text-6xl text-4xl">Highlights</div>
     <div className="border-2 border-gray-500"></div>
    <div className="flex justify-between item  mt-6 gap-8 flex-wrap md:flex-nowrap lg:max-w-3/4 mx-auto">
    <div className="bg-white   border-2 bord text-center rounded-2xl border-[#ffc107] hover:translate-y-2 transition duration-300">
      <div className="w-20 h-20 font-extrabold rounded-full flex justify-center items-center flex-1 hover:translate-y-2 tansition duration-300 shadow-md mx-auto mb-6">
        <FaChartLine size={36} color='#1a237e'/>
      </div>
      <h1 className=" mb-4 font-extrabold text-4xl"><em className="">98%</em></h1>
      <h1 className="text-2xl font-extrabold ">Results</h1>
      <p className='p-4 text-gray-500'>Our students consistently achieve a 98% pass 
        rate in all major examinations. This is a 
        testament to the dedication of our teachers 
        and the hard work of our students who strive 
        for nothing but excellence in every subject 
        and every assessment they undertake.
      </p>
    </div>
    <div className="bg-white border-2 bord text-center rounded-2xl border-[#ffc107] hover:translate-y-2 transition duration-300">
      <div className="w-20 h-20 rounded-full flex justify-center items-center flex-1 hover:translate-y-2 tansition duration-300 shadow-md mx-auto mb-6">
        <FaTrophy size={36} color='#1a237e'/>
      </div>
      <h1 className=" mb-4 font-extrabold text-4xl"><em className="">20+</em></h1>
      <h1 className="text-2xl font-extrabold ">Achievements</h1>
      <p className='p-4 text-gray-500'>Our school is equipped with modern 
        laboratories, computer rooms, a well stocked 
        library, and excellent sports facilities. 
        Every space is carefully designed to give 
        students the best possible environment to 
        learn, grow and discover their full potential.
      </p>
    </div>
    <div className="bg-white  border-2 bord text-center rounded-2xl border-[#ffc107] hover:translate-y-2 transition duration-300">
      <div className="w-20 h-20 font-extrabold rounded-full flex justify-center items-center flex-1 hover:translate-y-2 tansition duration-300 shadow-md mx-auto mb-6">
        <FaSchool size={36} color='#1a237e'/>
      </div>
      <h1 className=" mb-4 font-extrabold text-4xl"><em className="">15+</em></h1>
      <h1 className="text-2xl font-extrabold ">Facilities</h1>
      <p className='p-4 text-gray-500'>Our students consistently achieve a 98% pass 
        rate in all major examinations. This is a 
        testament to the dedication of our teachers 
        and the hard work of our students who strive 
        for nothing but excellence in every subject 
        and every assessment they undertake.
      </p>
    </div>
   
    </div>
  </div>
  </>
)

}

export default Highlights