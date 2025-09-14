import { MdOutlineDensitySmall } from "react-icons/md";
import pasta  from "./assets/pasta.jpeg"; 
import breakfast from './assets/breakfast.jpeg'
import soup  from "./assets/soup.jpeg"; 
import mainCourse  from "./assets/mainCourse.jpeg"; 
import burger  from "./assets/burger.jpeg"; 
import pizza  from "./assets/pizza.jpeg"; 
const Categories=[
    {
        id:1,
        name:"All",
        image:<MdOutlineDensitySmall className="w-[60px h-[60px] text-green-600" />
    },
     {
     id:2,
     name:"breakfast",
     image:<img src={breakfast} className="w-[60px h-[60px] text-green-600"  />
 },
  {
     id:3,
     name:"soups",
     image:<img src={soup} className="w-[60px h-[60px] text-green-600" />
 },
  {
     id:4,
     name:"pasta",
     image:<img src={pasta} className="w-[60px h-[60px] text-green-600" />
 }, 
  {
     id:5,
     name:"main_course",
     image:<img src={mainCourse} className="w-[60px h-[60px] text-green-600" />
 },
  {
     id:6,
     name:"pizza",
     image:<img src={pizza} className="w-[60px h-[60px] text-green-600" />
 },
  {
     id:7,
     name:"burger",
     image:<img src={burger} className="w-[60px h-[60px] text-green-600" />
 }
]
export default Categories