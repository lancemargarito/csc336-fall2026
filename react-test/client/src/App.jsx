import { useState, useEffect} from 'react'
// import heroImg from './assets/hero.png' These are for images but dont need them anymore.
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  // food is a piece of state: data that, when it changes, should change the page.
  // setFood is the ONLY way to change it. Calling setFood tells React to redraw.
  const [count, setCount] = useState(0);
  const [food, setFood] = useState(""); 
  // Whatever is in use state is the default, then named food and SetFood can be used to change the value.

  useEffect(() => {
    consolelog("Used!") 
  }, [count]); // this is what will be watched (has to be things registered as state entities)

  // The same fetch code as Assignment 8. "/get/food" goes to the same server
  // that sent us this page, so we don't need "http://localhost:3000" in front.
  async function getFood() {
    let response = await fetch("/get/food");
    let data = await response.json();
    setFood(data.name);
  }

  function count_up(e) {

  }

  // onClick={getFood} is React's version of addEventListener("click", getFood).
  // {food} puts the current value of food into the page.
  return (

    // Use onclick instead of setEventListener within app.jsx / react.

    <> 
    <button onClick={count_up}> </button>

    <div>
      <h1>Hello from React!</h1>
      <button onClick={getFood}>Get a food</button>
      <p>The server says: {food}</p>

      <p> hello from the underground </p>
      <p> another test </p>

    </div>

    </>
  );
}

export default App;















// // A component is a function that returns what should be on the page.
// // Its name must start with a capital letter.
// function App() {
//   return (
//     <div>
//       <h1>Hello from React!</h1>
//       <p>This page was built by Vite.</p>
//     </div>
//   );
// }

// // main.jsx imports App, so we have to export it.
// export default App;



// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>This should look different now! </h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App
