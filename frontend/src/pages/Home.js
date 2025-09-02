import React from 'react';

const Home = () => {
    return (
        <div>
            <h1>Welcome to MicroHealth AI</h1>
            <p>Your health, our priority. Explore personalized nutrition recommendations and manage your health effectively.</p>
            <button onClick={() => window.location.href='/register'}>Get Started</button>
        </div>
    );
};

export default Home;