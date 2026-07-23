// const App = () => {
//   return <section> hello </section>;
// };

// export default App;

// import Greet from './component/Greet';
// import Add from './component/Add';
// import Header from './component/Header';
// import MainContent from './component/MainContent';
// import Footer from './component/Footer';

// const App = () => {
//   return (
//     <div>
//       <Header />
//       <MainContent />
//       <Footer />
//     </div>
//   );
// };

// export default App;

// const App = () => {
//   return <section id="section">
//     <h1>My website</h1>
//     <article>
//       <h2>Welcome to React!</h2>
//       <p className="text ">Paragraph content.</p>
//     </article>
//   </section>;
// };

//  export default App;

// import WelcomeMessage from './component/welcomeMessage';


// const App = () => {
//   return (
//     <div>
//       <WelcomeMessage />
//     </div>
//   );
// };

// export default App;

// const App = () => {
//   return (
//     <section id = "section">
//       <form>
//         <label htmlFor='name'>Name</label>
//         <input type="text" placeholder = "Kehinde" />
//       </form>
      
//     </section>
//   );
// };

// export default App;

// import JSXRules from './component/JSXRules';

// const App = () => {
//   const myname = "Kehinde Anigioro";
//   const multiply = (a, b) => a * b;
//   const specialClass = "anything-I-want";
//   return (
//    <section>
//      <p> 2 + 2 = {2 + 2} </p>
//       <h1> {myname} </h1>
//         <p> My friends list: {["Alice", "Bob", "Charlie", "David"].join(", ")} </p>
//         <p> 5 * 10 = {multiply(5, 10)} </p>
//         <p className={specialClass}>This is a paragraph with a special class.</p>
//    </section>
//   )
// }

// export default App
// import Greeting from './component/Greeting';
// import ProductInfo from './component/productInfo';


// const App = () => {
//   return (
//     <div>
//       <Greeting />
//       <ProductInfo />
//     </div>
//   );
// };

// export default App;


// const App = () => {
//   const numbers = [1, 2, 3, 4, 5];   
//   return (
//     <main>
//       {numbers.map((number) => (
//         <ul key={number}>
//           <li>{number}</li>
//         </ul>
//       ))}
//     </main>
//   )
// }

// export default App

// const App = () => {
//   const userInfo = [
//     {username: "HuXn", email: "kennyemmanuel2@gmail.com", location: "USA",},
//     {username: "John", email: "jd@gmail.com", location: "Arab",},
//     {username: "Alex", email: "alexmersion@gmail.com", location: "India",},
//   ];   
//   return (
//     <main>
//       {userInfo.map(({username, email, location}) => (
//         <ul key={Math.random()}>
//           <li>Username: {username}</li>
//           <li>Email: {email}</li>
//           <li>Location: {location}</li>
//         </ul>
//       ))}
//     </main>
//   )
// }

// export default App


// const App = () => {
//   const userInfo = [
//     {username: "HuXn", email: "kennyemmanuel2@gmail.com", location: "USA",},
//     {username: "John", email: "jd@gmail.com", location: "Arab",},
//     {username: "Alex", email: "alexmersion@gmail.com", location: "India",},
//   ];   
//   return (
//     <main>
//       {userInfo.map(({username, email, location}) => (
//         <ul key={Math.random()}>
//           <li>Username: {username}</li>
//           <li>Email: {email}</li>
//           <li>Location: {location}</li>
//         </ul>
//       ))}
//     </main>
//   )
// }

// export default App



// const App = () => {
//   return <User img="https://avatars.githubusercontent.com/u/85052811?v=4" man="John Doe" age={30} isMarried={true} hobbies={["coding", "reading", "swimming"]} />
// };

// const User = ({ img, man, age, isMarried, hobbies }) => {
//   return <section>
//     <img src={img} alt={man} width={200} />
//     <h1>Name: {man}</h1>
//     <h2>Age: {age}</h2>
//     <h3>Married: {isMarried ? "Yes" : "No"}</h3>
//     <h4>Hobbies: {hobbies.join(", ")}</h4>
//   </section>;
// };

// export default App

// import Person from './component/Person';

// const App = () => {
//   return (
//     <section>
//       <Person Name="John Doe" Age={30} />
    
//     </section>
//   );
// };

// export default App

// import Product from './component/Product';
// import Person from './component/Person';

// const App = () => {
//   return (
//     <div>
//       <Product name="Laptop" price={999.99} description="High-performance laptop for gaming and productivity." />
//       <Person Name="John Doe" Age={30} />
//     </div>
//   )
// }

// export default App
// import Card from './components/Card';

// const App = () => {
//   return (
//     <div>
//       <Card>
//         <h1>My Card 1</h1>
//         <p>This is a content for Card 1</p>
//       </Card>
//       <Card>
//         <h1>My Card 2</h1>
//         <p>This is a content for Card 2</p>
//       </Card>
//       <Card>
//         <h1>My Card 3 </h1>
//         <p>This is a content for Card 3</p>
//       </Card>
//     </div>
//   );
// };

// export default App

// const App = ({}) => {
//   return ( <User 
//     img = "https://avatars.githubusercontent.com/u/85052811?v=4"
//     name = "John Doe" ismarried={false} age={30} hobbies={["coding", "reading", "swimming"]} /> );
// };

// const User = (img, name, age, isMaried, hobbies) => {
//   return (
//     <div>
//       <img src={img} alt={props.name} width={200} />
//       <h1> Name: {name} </h1>
//       <h2>Age: {age}</h2>
//       <p>Married: {ismarried ? "Yes" : "No"}</p>
//       <p>Hobbies: {hobbies.join(", ")}</p>  
//     </div>
//   );
// };

// export default App

// import Person from './components/Person';
// import Product from './components/Product';

// const App = () => {
//   return (
//     <div>
//     <Person name="John Kehinde" age={40}/>
//     <Product name="Iphone" price={45}/>
//     </div>
//   );
// };

// export default App
// import Card from './components/Card';

// const App = () => {
//   return (
//     <div>
//       <Card>
//         <h1>My Card 1</h1>
//         <p>This is a content for Card 1</p>
//       </Card>
//             <Card>
//         <h1>My Card 1</h1>
//         <p>This is a content for Card 1</p>
//       </Card>
//             <Card>
//         <h1>My Card 1</h1>
//         <p>This is a content for Card 1</p>
//       </Card>
//     </div>
//   );
// };

// export default App;

// const ValidPassword = () => <h1>Valid Password</h1>
// const InvalidPassword = () => <h1>Invalid Password</h1>

// const Password = ({ isvalid }) => 
//   isvalid ? <ValidPassword /> : <InvalidPassword />;


// const App = () => {
//   return <section>
//     <Password isvalid={true} />
//   </section>
// };

//   export default App

const Cart = () => {
  const items = ["wireless Earbuds", "Power Bank", "New SSD", "Smart Watch", "Bluetooth Speaker"];


  return <div> 
     <h1> cart </h1>
     </div>
};

const App = () => {
  return <Cart />;
};

export default App