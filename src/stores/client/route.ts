import { lastReq } from '../../lib/helpers';

export const GET = async (req: Request) => {
  const clientId = req.headers.get('x-client-id');

  if (!clientId) {
    return new Response(
      JSON.stringify({
        message: 'Missing client id',
      }),
      { status: 400 }
    );
  }

  const clientData = lastReq.get(clientId);
  console.log(lastReq);
  if (!clientData) {
    return new Response(
      JSON.stringify({
        message: 'You have not bought any corn yet',
        ammount: 0,
      }),
      { status: 200 }
    );
  }

  return new Response(
    JSON.stringify({
      message: `You have bought ${clientData.ammount} units of corn`,
      ammount: clientData.ammount,
      when: clientData.when,
    }),
    { status: 200 }
  );
};
