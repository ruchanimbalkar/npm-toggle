import { useEffect, useState } from 'react';
import Clock from 'react-clock';
import 'react-clock/dist/Clock.css';
import './WallClock.css';
export default function WallClock(){
    const [value, setValue] = useState(new Date());

 // useEffect is a React Hook that lets us run side effects in a component.
// The empty dependency array `[]` means this effect runs ONLY once after the component mounts.

useEffect(() => {
  
    // This line creates a new interval timer.
    // The function inside `setInterval` will run every 1000 milliseconds (1 second).
    // It calls `setValue(new Date())`, which likely updates some state with the current time.
    const interval = setInterval(() => setValue(new Date()), 1000);
  
    // This is the cleanup function. React will run this when the component is about to unmount.
    // It stops the interval so it doesn’t keep running in the background and waste resources or cause memory leaks.
    return () => {
      clearInterval(interval);
    };
  
  // Empty array means this effect runs once (like componentDidMount in class components)
  }, []);
  

    return (
        <div className='clock-card'> 
             <h2> React Clock </h2>
             <Clock value={value}/>
        </div>
    );
}