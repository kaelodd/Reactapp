
const Person = ({ Name, Age }) => {
  return (
    <div>
      <h1>Name: {Name}</h1>
      <h2>Age: {Age}</h2>
    </div>
  );

};

// const user = (props) => {
//   return (
//     <div>
//       <h2>{props.name}</h2>
//       <p>Age: {props.age}</p>
//     </div>
//   );
// };


export default Person
