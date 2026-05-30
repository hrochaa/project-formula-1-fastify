import fastify from 'fastify';
import cors from '@fastify/cors';

const server = fastify({ logger: true });

server.register(cors, {
    origin: '*',
});

const teams = [
    { id: 1, name: 'Mercedes', base: 'Brackley, United Kingdom' },
    { id: 2, name: 'Red Bull Racing', base: 'Milton Keynes, United Kingdom' },
    { id: 3, name: 'Ferrari', base: 'Maranello, Italy' },
];

const drivers = [
    { id: 1, name: 'Lewis Hamilton', teamId: 1 },
    { id: 2, name: 'Max Verstappen', teamId: 2 },
    { id: 3, name: 'Charles Leclerc', teamId: 3 },
];

server.get('/teams', async (request, response) => {
    response.type('application/json').code(200);
    return { teams };
});

server.get('/drivers', async (request, response) => {
    response.type('application/json').code(200);
    return { drivers };
});

interface DriverParams {
    id: string;
}

server.get<{Params: DriverParams}>(
    '/drivers/:id', async (request, response) => {
    const id = request.params.id;
    const driver = drivers.find( d => d.id === parseInt(id));

    if (!driver) {
        response.type('application/json').code(404);
        return { message: 'Driver not found' };
    }
    else {
        response.type('application/json').code(200);
        return { driver }; 
    }
});

server.listen({ port: 3333 }, ()=> {
    console.log('Server running on port 3333');
});