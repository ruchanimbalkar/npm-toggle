import Confetti from 'react-confetti';
import React from 'react';
import { useWindowSize } from 'react-use';
export default function(){
    const { width, height } = useWindowSize()
    return(<>
        <div>
            <h2> React Confetti</h2>
            <Confetti
                width={width}
                height={height}
          />
        </div>
    </>);
}