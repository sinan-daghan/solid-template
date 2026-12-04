import { Title } from '@solidjs/meta';
import { Loading } from 'solid-js';
import '@unocss/reset/tailwind.css';
import 'virtual:uno.css';
import { paths, Router } from './router';
import './App.css';

export default function App() {
  return (
    <Router>
      {props => (
        <>
          <Title>Solid App</Title>
          <nav class='bg-slate-800 p-4'>
            <a class='font-semibold text-sky-300' href={paths()}>
              Home
            </a>
          </nav>
          <Loading fallback={<main class='px-4 py-12'>Loading…</main>}>
            {props.children}
          </Loading>
        </>
      )}
    </Router>
  );
}
