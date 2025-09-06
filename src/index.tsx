import React from 'react';
import ReactDOM from 'react-dom/client';
import '../public/style.css';

const root = document.getElementById('root');
const rootElement = ReactDOM.createRoot(root!);

const elements = ( //chapter-3 p97 プロジェクトでJSXを使う
    <div className='container'>
        <h1>React & JSX</h1>
        <p>this is react and jsx sample App 2</p>
    </div>
);
// const h1 = React.createElement('h1', {key:1},'TypeScript with React');
// const p = React.createElement('p', {key:2},'This is TypeScript and React application');
// const div = React.createElement('div', {},[h1,p])

// rootElement.render(div);
rootElement.render(elements);