import Navbar from "../components/Navbar" 
import about from '../assets/aboutpic.jpg'
import building from '../assets/building.jpg'
import Footer from "../components/footer"
import {FaEye, FaBullseye} from 'react-icons/fa'
import Principal_greetings from '../components/Principal _greetings'
import principal from '../assets/Principal.jpg'
function About() {
    return(
<>
<Navbar/>
<section className="relative overflow-hidden">

    <div className="hero h-64 bg-cover md:h-96 bg-no-repeat">
    </div>
    <div className="absolute h-64 md:h-96 inset-0 bg-black opacity-60"></div>
         <h1 className=" absolute inset-0 translate-y-15 text-center pt-15 font-bold text-2xl lg:text-4xl text-white">About Us</h1>
    <div className="absolute inset-0 translate-y-25  text-center pt-15 font-normal lg:text-2xl text-white">
        <span className="text-yellow-500">Home </span>
        <span className="">&gt;</span>
        <span className=""> About Us</span>
    </div>

    <div className="text-center font-bold text-yellow-500 mt-5  md:text-2xl">Welcome to Crestview University</div>
     <div className="flex flex-col md:flex-row px-15 gap-3 justify-evenly ">
        <p className="md:min-w-1/2 text-center md:text-start lg:tracking-widest text-sm ">
            Crestview University was established with a 
            bold vision  to create an institution that 
            would stand as a beacon of academic excellence, 
            innovation and character development in Africa 
            and beyond.

            For over five decades we have remained 
            committed to providing world class education 
            across multiple faculties and disciplines. 
            Our programmes are designed to equip students 
            with both theoretical knowledge and practical 
            skills needed to thrive in a rapidly changing 
            world.

            We believe that true education goes beyond 
            the classroom. At Crestview University every 
            student is nurtured holistically  
            intellectually, socially and morally  to 
            become a well rounded individual capable of 
            making meaningful contributions to society.

            Our faculty comprises some of the finest 
            academics and industry professionals who bring 
            a wealth of knowledge and real world experience 
            into every lecture hall and laboratory.
        </p>
        <div className="md:min-w-1/2">
            <img src={building} className="h-96 w-full"/>
        </div>
     </div>

     <div className="flex flex-col md:flex-row gap-8 max-w-5xl mx-auto px-10 mt-10">
        <div className="flex flex-col">
            <div className="flex gap-2 items-center text-center justify-center">
            <FaEye size={25}/>
            <h4 className="font-bold text-2xl md:text-4xl ">Vision</h4>
            </div>
            <div className="border-b-2 border-black"></div>
            <p className="tracking-widest flex justify-around ">
                To become a world class institution 
                recognized globally for academic excellence, 
                cutting edge research and innovation. We 
                aspire to produce graduates who are not only 
                professionally competent but are also morally 
                upright, socially responsible and ready to 
                lead their communities and nations into a 
                brighter and more prosperous future.
            </p>
           </div>
           <div className="flex flex-col">
          <div className="flex gap-2 items-center text-center justify-center">
            <FaBullseye size={25}/>
            <h4 className="font-bold text-2xl md:text-4xl ">Mission</h4>
            </div>
            <div className="border-b-2 border-black"></div>
            <p className="tracking-widest flex justify-around ">
              To provide an exceptional educational 
              experience that empowers every student with 
              the knowledge, skills and values needed to 
              thrive in a rapidly changing world. We are 
              committed to fostering a culture of 
              excellence, integrity and service in all 
              our academic programmes, research activities 
              and community engagements across all faculties.
              </p>
           </div>
           </div>
           <div className="flex flex-wrap-reverse m-2 w-full md:flex-nowrap">
           <div className="bg-white text-center md:p-2 md:max-w-1/2 p-5 tracking-widest m-1  mt-5 space-y-4">
               <h1 className="text-4xl flex flex-wrap font-serif justify-center text-center mb-5">A Word from the Vice Chancellor</h1>
               <p className="text-center tracking-widest font-light">
                  Welcome to Crestview Academy  a place where 
                  every child is seen, heard and given the tools 
                  to become the best version of themselves. We 
                  believe that education is not just about passing 
                  examinations but about building character, 
                  developing critical thinking and preparing our 
                  students for the challenges of tomorrow. We are 
                  proud of every student that walks through our 
                  doors and we remain committed to providing the 
                  highest standard of education in a safe and 
                  nurturing environment.
                  
               </p>
                <p className="text-center tracking-widest font-light">
                 Our vision at Crestview University has always 
                 been simple  to raise a generation of 
                 confident, compassionate and competent leaders 
                 who will make a positive impact in their 
                 communities and beyond. We do not just teach 
                 subjects, we build futures. Every teacher, 
                 every facility and every programme in this 
                 institution exists for one purpose  the total 
                 development of our students in every area of 
                 their lives.
                  <br/><br/>
                   Prof. Emmanuel Okafor
                     Vice Chancellor, Crestview Academy
               </p>
               </div>
           
           <div className=" mt-5">
            <img src={principal} className='sm:w-7/8 w-1/2 min-w-7/8 mx-auto mt-25 lg:mt-15 max-w-7/8  lg:max-w-1/4 md:max-h-3/4'/>
           </div></div>

           <div className="relative mt-5 max-w-4xl md:p-0 px-4 mx-auto">
           <div className="absolute left-1/2 w-1 h-full bg-[#ffc107] top-0"></div>
           <div className="flex justify-between mb-12">
            <div className="w-1/2 pr-8 flex flex-col text-right">
            <h2 className="font-bold text-lg">1970</h2 >
            <span className="font-bold text-lg">University Founded</span>
           <p >
        
            Crestview University was established in 1970 
            with just three faculties and a vision to 
            provide quality education to students across 
            the nation. It began with a small but 
            dedicated team of academics committed to 
            excellence from day one.
           </p>
            </div>
            <div className="rounded-full w-4 h-4 bg-[#ffc107] absolute -translate-1/2 left-1/2"></div>
 <div className="w-1/2 pl-8 flex flex-col text-left">
            <h2 className="font-bold text-lg">1985</h2 >
            <span className="font-bold text-lg"> First Graduation Ceremony</span>
           <p >
          
           In 1985 Crestview University proudly held 
           its first graduation ceremony producing its 
           pioneer set of graduates who went on to 
           become leaders in various sectors including 
           medicine, law, engineering and public service.
           </p>
            </div>   
           </div>
         <div className="absolute left-1/2 w-1 h-full bg-[#ffc107] top-0"></div>

           <div className="flex justify-between mb-12">
            
            <div className="rounded-full w-4 h-4 bg-[#ffc107] absolute -translate-1/2 left-1/2"></div>
           <div className="w-1/2 pr-8 flex flex-col text-right">
            <h2 className="font-bold text-lg">2000</h2 >
            <span className="font-bold text-lg">Major Expansion</span>
           <p >
          
          By the year 2000 the university had grown 
          significantly expanding to 15 faculties and 
          welcoming thousands of students from across 
          the country and beyond. New facilities and 
          laboratories were built to support this 
          incredible growth.
           </p>
           
            </div>
             <div className="w-1/2 pl-8 flex flex-col text-left">
            <h2 className="font-bold text-lg">2024</h2 >
            <span className="font-bold text-lg">University Founded</span>
           <p >
           Ranked Top University in Africa
           In 2024 Crestview University was officially 
           ranked among the top universities in Africa 
           for academic excellence, research output and 
           student satisfaction. This achievement stands 
           as a testament to the hard work of our staff 
           students and management over the decades.
           </p>
            </div>
           </div>

           
        
                                                                                                                        </div>
           
</section>

<Footer/>
</>
    )
}

export default About