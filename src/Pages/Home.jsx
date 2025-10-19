import React, { Suspense } from 'react';
import Banar from '../Lower/Banar';
import Lowers from '../Lower/Lowers';

const Home = () => {
    const promice = fetch('lower.json').then(res => res.json())
    return (
        <div>
            <Banar></Banar>
            
            <Suspense fallback={ <h1>Loading</h1> } >
                <Lowers Promice={promice} ></Lowers>
            </Suspense>
        </div>
    );
};

export default Home;