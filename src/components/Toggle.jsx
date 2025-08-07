import Switch from 'react-switch';
import { useState } from 'react'
export default function Toggle(){
    const [checked, setChecked] = useState(false);
    function handleChange(checked) {
      setChecked(checked);
    }

    return (
        <div className='card'> 
             <h2> Toggle Fun </h2>
            <Switch
            onChange={handleChange}
            checked={checked}
            offColor="F72642"
            onColor="7B4ED0"
            offHandleColor="D17B4D"
            onHandleColor="3BE33D"
          />
           <p style={{ color: checked ? 'lightgreen' : 'blue' }}>
          The switch is <span> {checked ? 'on' : 'off'} </span>
        </p>
        </div>
    );
}