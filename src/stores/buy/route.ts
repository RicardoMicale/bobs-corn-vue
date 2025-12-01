import { DEFAULT_CORN_AMOUNT, DEFAULT_REQ_TIME } from '../../lib/constants';
import { lastReq } from '../../lib/helpers';

let cornLeft = DEFAULT_CORN_AMOUNT;

export const GET = async () => {
  return new Response(
    JSON.stringify({
      cornLeft: DEFAULT_CORN_AMOUNT - cornLeft,
    }),
    { status: 200 }
  );
};

export const POST = async (req: Request) => {
  const clientId = req.headers.get('x-client-id');
  const now = Date.now();
  //  checks that the ID exists
  if (!clientId) {
    return new Response(
      JSON.stringify({
        message: 'Missing client ID',
      }),
      { status: 400 }
    );
  }
  //  get last reqeust information
  const last = lastReq.get(clientId);
  //  checks for last petition time, so it prevents buying before a minute has passed
  if (last && now - last?.when < DEFAULT_REQ_TIME) {
    return new Response(
      JSON.stringify({
        message: `Corn requested too soon! You can ask again in ${(
          60 -
          (now - last.when) / 1000
        ).toFixed(1)} seconds`,
        ...last,
      }),
      { status: 400 }
    );
  }
  //  checks that there is corn left to be bought
  if (cornLeft <= 0) {
    return new Response(
      JSON.stringify({
        message: 'No corn left in stock!',
        ...last,
      }),
      { status: 400 }
    );
  }
  //  updates corn stock
  cornLeft -= 1;
  //  creates an updated object
  const updatedClient = {
    when: now,
    ammount: (last?.ammount ?? 0) + 1,
  };
  //  stores it on the map
  lastReq.set(clientId, updatedClient);
  console.log(lastReq);
  //  returns successful response with client information
  return new Response(
    JSON.stringify({
      message: 'Corn bought!',
      ...updatedClient,
    }),
    { status: 200 }
  );
};
