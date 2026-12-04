import handler from '../dist-server/vercel-api.mjs';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default handler;
