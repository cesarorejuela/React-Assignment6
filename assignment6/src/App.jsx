import './App.css'
import {useState} from 'react';
import {useEffect} from 'react';
import React from 'react';


//Task 3 Assign6
/*function App() {

  const [persons, setPersons] = useState([]); // useState assigned the initial value to persons, and setPersons is able modify that initial value. The values are in an array mode.

  useEffect(() => {

    fetch("https://api.themoviedb.org/3/search/person?query=spielberg&api_key=219f1fc61d6cd508abad7d15ffce53c4")
      .then(res => res.json())// to inspect the JSON (professor hint)
      .then(data => {
        console.log("Full data:", data);
        console.log("Results:", data.results);         
        setPersons(data.results);    // results is the array of persons and this data is stored in persons
      });

  }, []);  // empty dependency array → run only once

  return (
    <div>
      <h1>TMDB Persons</h1>

      {persons.map(p => // Mapping the fetched array persons using p parameter to represent every element of the data there.
        <p>{p.name}</p> // then using p parameter (every element) to show in a paragraph <p> only the name p.name of every element
      )}

    </div>
  );
}*/



//Task 4 Assign6 ok
/*function Person({ person }) { //Receiving person prop for the component Person
  return (//rendering two fields from the data throught the person prop -> name and known_for_department
    <div>
      <p><b>Name:</b> {person.name}</p> 
      <p><b>Department:</b> {person.known_for_department}</p>
    </div>
  );
}

function App() {

  const [persons, setPersons] = useState([]);//array persons iwth a useState empty initially

  useEffect(() => {

    fetch("https://api.themoviedb.org/3/search/person?query=spielberg&api_key=219f1fc61d6cd508abad7d15ffce53c4")
      .then(res => res.json())
      .then(data => {
        console.log(data);          // for testing
        setPersons(data.results);   // store array of persons
      });

  }, []);

  return (// 
    <div>
      <h1>TMDB Persons</h1> 

      {persons.map(p =>//Mapping the fetched array persons using p parameter to represent every element of the data there.
        <Person person={p} />// then using p parameter (every element) to show in a paragraph <p> all the output () of the component Person through its prop person.
      )}
    </div>
  );
}*/




//Task 5 Assign6 ok
/*function Person({ person }) {
  return (
    <div>
      <p><b>Name:</b> {person.name}</p>
      <p><b>Department:</b> {person.known_for_department}</p>
    </div>
  );
}


function App() {

  const [persons, setPersons] = useState([]);
  const [index, setIndex] = useState(0);   // to traverse persons' array indexes

  useEffect(() => {//setPersons works after a while of fetching for data. During this while, the code if (persons.length === 0) with loading... written below, avoid the app to crash. Refer to  const current = persons[index] for continuing explanation.
    fetch("https://api.themoviedb.org/3/search/person?query=spielberg&api_key=219f1fc61d6cd508abad7d15ffce53c4")
      .then(res => res.json())
      .then(data => {
        setPersons(data.results);
        setIndex(0);    // always start on first person
      });
  }, []);


// This is extremetetly necessary If fetch hasn't returned anything yet, because it is like giving time to react to have data in persons array after a while of fetching, otherwise..
if (persons.length === 0) {
    return <p>Loading...</p>;
  }


  const current = persons[index]; // ..be aware that react reaches this line before the fetch method finishes, then what persons array has (persons[]) null, so if we write to react to calculate persons[index=0 initially] of a null value, the result is gonna be undifined, and at the end for showing the info <Person person={current} />, current is gonna be undefined 

  return (//The button implementation starts when initial index gets stored at current, which is the index at every button click starting from 0 index, and change the index of the array persons for every component of it.Additionally, we call the component Person to show in the web the name and department of every person in the array persons.
    <div>
      <h1>TMDB Persons</h1>

      <button
        onClick={() => setIndex(index - 1)}
        disabled={index === 0}
      >
        Prev
      </button>

      <div> {index} </div>

      <button
        onClick={() => setIndex(index + 1)}
        disabled={index === persons.length - 1}
      >
        Next
      </button>

      <Person person={current} />
    </div>
  );
}*/



// Task 6: KnownFor item  ok
// This component uses item as a prop to navigate through the sub-array known_for to get Title, date and overview of movies a person is known for 
/*function KnownFor({  item }) {
  return (
    <div>
      <p><b>Title:</b> {item.title || item.name}</p>
      <p><b>Date:</b> {item.release_date || item.first_air_date}</p>
      <p><b>Overview:</b> {item.overview}</p>
      <hr />
    </div>
  );
}

//This component navigates through the main person array to get the name and work department of actors with the same name query. Aditionally, a mapping to the sub-array known_for is made through the prop person of the main array component Person, and through the prop item and a key react prop for the sub-indexes of known_for
function Person({ person }) {
  return (
    <div>
      <p><b>Name:</b> {person.name}</p>
      <p><b>Department:</b> {person.known_for_department}</p>

      <h3>Known For</h3>

      {person.known_for.map((u, i) =>
        <KnownFor key={i} item={u} />
      )}
    </div>
  );
}


function App() {

  const [persons, setPersons] = useState([]);
  const [index, setIndex] = useState(0);  

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/search/person?query=spielberg&api_key=219f1fc61d6cd508abad7d15ffce53c4")
      .then(res => res.json())
      .then(data => {
        console.log(data);
        setPersons(data.results);
        setIndex(0);
      });
  }, []);

  if (persons.length === 0) {
    return <p>Loading…</p>;
  }

  const current = persons[index];//Here starts the button implementation to change the index of the array persons for every component of it. The index gets stored at current, which is the index at every button click starting from 0 index

  return ( //we call the component Person to show in the web what was already mapped with know_for 
    <div>
      <h1>TMDB Persons</h1>


      <button onClick={() => setIndex(index - 1)} disabled={index === 0}>
        Prev
      </button>

      <div> {index} </div>

      <button onClick={() => setIndex(index + 1)} disabled={index === persons.length - 1}>
        Next
      </button>

      <Person person={current} />
    </div>
  );
}*/




// Task 7: Images  ok
//This component fetch the data from the profiles data array, for that component needs an id prop that comes from Person component below through person prop traversing an array persons looking for the id person.id
function ImagesFor({ id }) {
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {

    fetch(`https://api.themoviedb.org/3/person/${id}/images?api_key=219f1fc61d6cd508abad7d15ffce53c4`)
      .then(res => res.json())
      .then(data => {
        setProfiles(data.profiles);
      });

  }, [id]);

  return (//once in the profiles array according to the key number of a person, it is necessary to traverse it through and index i and a parameter img for obtaining every image of that person 
    <div>
      {profiles.map((img, i) =>
        <img
          key={i}
          src={"https://image.tmdb.org/t/p/w200" + img.file_path}
          alt=""
        />
      )}
    </div>
  );
}

//This is a component that works together with ImagesFor component, looking first for a person and then for the defined id -> person.id
function Person({ person }) {

  return (
    <div>
      <p><b>Name:</b> {person.name}</p>
      <p><b>Department:</b> {person.known_for_department}</p>

      <h3>Images</h3>
      
      <ImagesFor id={person.id} />
    </div>
  );
}


function App() {
  const [persons, setPersons] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {//The query can be for obtaining an array with one specific person with name and lastname or many persons according to the query. Then, the id obtained can be one or many and the images can be only for one person or many.
    fetch(
      "https://api.themoviedb.org/3/search/person?query=Spielberg&api_key=219f1fc61d6cd508abad7d15ffce53c4"
    )
      .then(res => res.json())
      .then(data => {
        setPersons(data.results);
        setIndex(0);
      });
  }, []);

  if (persons.length === 0) {
    return <p>Loading…</p>;
  }

  const current = persons[index];

  return (
    <div>
      <h1>TMDB Persons</h1>

      <button onClick={() => setIndex(index - 1)} disabled={index === 0}>
        Prev
      </button>

      <div> {index} </div>

      <button
        onClick={() => setIndex(index + 1)}
        disabled={index === persons.length - 1}>
      
        Next
      </button>

      <Person person={current} />
    </div>
  );
}


export default App;

