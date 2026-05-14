import React from 'react';
import UseState from './components/useState/UseState ';
import UseStateDos from './components/useState/UseStateDos';
import UseStateTres from './components/useState/UseStateTres';
import UseEffect from './components/useEffect/UseEffect';



export default function App() {
  return (
    <div>
      <UseState />
      <UseStateDos />
      <UseStateTres />
      <UseEffect />
    </div>
  );
}