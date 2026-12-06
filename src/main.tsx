import ReactDOM from 'react-dom';
import { createRoot, type Root } from 'react-dom/client';
import { App } from './App';

const container = document.getElementById('root')!;
let root: Root | null = null;

export function mount() {
  root ??= createRoot(container);
  root.render(<App />);
}

export function unmount() {
  ReactDOM.unmountComponentAtNode(container);
}
