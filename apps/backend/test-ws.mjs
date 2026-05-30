// test-ws.mjs — запусти: node test-ws.mjs
import { io } from 'socket.io-client';

const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIyMjdjMGY3Zi0zMTA1LTRhMDUtOGI0ZS04NzIzNGE3Mjk1ZjYiLCJlbWFpbCI6InRlc3RAdGVzdC5jb20iLCJpYXQiOjE3ODAwODkxMDAsImV4cCI6MTc4MDA5MDAwMH0.ttJudp-s_fymGekEZTY6jueAL-7e_cAlcJGN3qC5xW8'; // получи через /auth/login

const socket = io('http://localhost:3000', {
    auth: { token: TOKEN },
});

socket.on('connect', () => {
    console.log('✅ Connected:', socket.id);
    console.log('Жду события... Создай/измени/удали событие через HTTP в другом терминале');
});

socket.on('event:created', (data) => console.log('📅 CREATED:', data.event.title));
socket.on('event:updated', (data) => console.log('✏️  UPDATED:', data.event.title));
socket.on('event:deleted', (data) => console.log('🗑️  DELETED:', data.id));

socket.on('connect_error', (err) => console.error('❌ Error:', err.message));
socket.on('disconnect', () => console.log('Disconnected'));
