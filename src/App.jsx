import { TwitterFollowCard } from "./TwitterFollowCard";
import "./App.css";


const jag={
   userName:"jag",
   name:"Jorge Angel"
}

export function App() {
   return (
      <section className="App">
         <TwitterFollowCard isFollowing userName="midudev" >
            Miguel Angel Buena

         </TwitterFollowCard>
         <TwitterFollowCard isFollowing={false} userName="goncy">
            Pablo
         </TwitterFollowCard>
         <TwitterFollowCard isFollowing userName="vxnder">
            Alejandro
         </TwitterFollowCard>
        

      </section>
   );
}

