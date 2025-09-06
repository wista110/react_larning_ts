import React from 'react';
import ReactDOM from 'react-dom/client';

const root = document.getElementById('root');
const rootElement = ReactDOM.createRoot(root!);

const h1 = React.createElement('h1', {key:1},'TypeScript with React');
const p = React.createElement('p', {key:2},'This is TypeScript and React application');
const div = React.createElement('div', {},[h1,p])

rootElement.render(div);