import { TwitterFollowCard } from "./TwitterFollowCard";
import "./App.css";


export function App() {
   return (
      <section className="App">
         <TwitterFollowCard userName="midudev" >
            Miguel Angel Buena

         </TwitterFollowCard>
         <TwitterFollowCard  userName="goncy">
            Pablo
         </TwitterFollowCard>
         <TwitterFollowCard userName="vxnder">
            Alejandro
         </TwitterFollowCard>
        

      </section>
   );
}

