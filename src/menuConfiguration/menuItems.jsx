import { Briefcase,People,BarChart,Gear, HouseDoor} from "react-bootstrap-icons";
import Overview from "../components/Overview";
import Placements from "../components/Placements";
import Students from "../components/Students";
import Reports from "../components/Reports";
import Settings from "../components/Settings";  
const menuItems = [
  {
    id:1 ,
    label: "Overview",
    icon:<HouseDoor size={20} />,
    path:<Overview/>
  },
  {
    id:2,
    label: "Placements",
    icon: <Briefcase size={20} />,
    path:<Placements/>
  },
  {
    id: 3,
    label: "Students",
    icon:<People size={20} />,
    path:<Students/>
  },
  {
    id: 4,
    label: "Reports",
    icon: <BarChart size={20} />,
    path:<Reports/>
  },
  {
    id:5,
    label: "Settings",
    icon: <Gear size={20} />,
    path:<Settings/>
  },
];

export default menuItems;