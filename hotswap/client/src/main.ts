import { Game } from './game';
import { Net } from './net';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const params = new URLSearchParams(location.search);
const nameInput = $<HTMLInputElement>('name');
const roomInput = $<HTMLInputElement>('room');
nameInput.value = localStorage.getItem('hotswap.name') ?? '';
roomInput.value = params.get('room') ?? '';

function randomRoom() {
  const words = ['brass', 'gizmo', 'sprocket', 'widget', 'kettle', 'hamster', 'valve', 'dynamo', 'duck', 'organ'];
  const w = () => words[Math.floor(Math.random() * words.length)];
  return `${w()}-${w()}-${Math.floor(Math.random() * 90 + 10)}`;
}

function start() {
  const name = nameInput.value.trim() || 'Tinkerer';
  const room = roomInput.value.trim() || randomRoom();
  localStorage.setItem('hotswap.name', name);
  $('go').setAttribute('disabled', '');
  const net = new Net(room, name);
  net.onMessage = (m) => {
    if (m.t === 'welcome') {
      $('join').remove();
      history.replaceState(null, '', `?room=${encodeURIComponent(m.room)}`);
      new Game(net, m.you, m.room, m.defs, m.world, m.players, m.cables, m.sim);
    } else if (m.t === 'error') {
      alert(m.text);
      $('go').removeAttribute('disabled');
    }
  };
  net.onClose = () => $('go').removeAttribute('disabled');
}

$('go').onclick = start;
for (const i of [nameInput, roomInput]) i.addEventListener('keydown', (e) => e.key === 'Enter' && start());
