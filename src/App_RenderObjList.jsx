import { TwitterFollowCard } from "./TwitterFollowCard";
import "./App.css";


//Lista objetos con propiedades

//Object list
const users = [
   {
      id: 1,
      userName: 'midudev',
      name: 'Miguel Angel Buena',
      isFollowing: false
   },
   {
      id: 2,
      userName: 'goncy',
      name: 'Pablo',
      isFollowing: false
   },
   {
      id: 3,
      userName: 'vxnder',
      name: 'Alejandro',
      isFollowing: false
   }
];


export function App_RenderObjList() {
   return (
      <section className="App">
         {
            users.map(user => {
               const { userName, name, isFollowing } = user;
               return (
                  <TwitterFollowCard
                     userName={userName}
                     initialIsFollowing={isFollowing}
                  >
                     {name}

                  </TwitterFollowCard>
               )
            })
         }
      </section>
   );
}

